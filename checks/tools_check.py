"""Install popular tools and give each three small jobs (recipes.py), in throwaway Docker containers on this computer.

    python checks/tools_check.py                 every recipe that has no result yet
    python checks/tools_check.py rich duckdb     only these, again

Each tool gets a container of its own: no folder of this computer, no variables, no root, capped memory, processors and
processes, on a network of its own. The network is cut before the jobs run. Results are added to tested/tools.jsonl, one
JSON a line; a later line for the same tool counts. Python's standard library and Docker are all this needs."""
import json, pathlib, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from recipes import JS, RECIPES

OUT = HERE.parent / "tested" / "tools.jsonl"
NET = "nextfit-checks"
IMAGE = {"pypi": "python:3.13-slim", "npm": "node:24-slim"}
SIDE_BY_SIDE = 2


def docker(*args, stdin=None, limit=60):
    p = subprocess.run(["docker", *args], input=stdin, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=limit)
    return p.returncode, p.stdout, p.stderr


def near(out, want):
    """The lines around the proof (or the last ones, when it is not there), as shown on the project's page."""
    lines = [x.split("\r")[-1].rstrip()[:200] for x in out.strip().splitlines()]
    at = next((n for n, x in enumerate(lines) if want in x), len(lines) - 1)
    return "\n".join(lines[max(0, at - 3):at + 3])


def advisories(kind, packages):
    """{package: [ids]} of the known security advisories for exactly these versions, from osv.dev. None when it can't be asked."""
    eco = "npm" if kind == JS else "PyPI"
    ask = {"queries": [{"package": {"name": n, "ecosystem": eco}, "version": v} for n, v in packages]}
    try:
        req = urllib.request.Request("https://api.osv.dev/v1/querybatch", json.dumps(ask).encode(), {"Content-Type": "application/json"})
        got = json.load(urllib.request.urlopen(req, timeout=30))["results"]
    except (OSError, ValueError, KeyError):
        return None
    return {n: sorted(x["id"] for x in r["vulns"]) for (n, _), r in zip(packages, got) if r.get("vulns")}


def check(name):
    kind, wanted, files, jobs = RECIPES[name]
    box = "nextfit-check-" + name.split("/")[1].lower().replace(".", "-")
    r = {"id": "gh:" + name, "sort": "tool", "tested_at": time.strftime("%Y-%m-%d", time.gmtime()), "image": IMAGE[kind], "installs": wanted, "runs": False}

    def sh(cmd, limit=60, stdin=None):
        return docker("exec", *(["-i"] if stdin is not None else []), box, "sh", "-c", "cd /tmp/w && " + cmd, stdin=stdin, limit=limit)

    docker("rm", "-f", box)
    code, _, err = docker("run", "-d", "--name", box, "--network", NET, "--user", "1000:1000", "--cap-drop", "ALL", "--security-opt", "no-new-privileges",
                          "--memory", "2g", "--cpus", "2", "--pids-limit", "300", "--env", "HOME=/tmp", "--env", "PATH=/tmp/w/v/bin:/usr/local/bin:/usr/bin:/bin",
                          "--env", "PYTHONUTF8=1", "--env", "NO_COLOR=1", "--env", "CI=1", "--workdir", "/tmp", IMAGE[kind], "sleep", "900")
    if code:
        raise SystemExit(f"Docker would not start a container: {err.strip()}")
    try:
        sh_start = "mkdir -p /tmp/w && cd /tmp/w && " + ("python -m venv --without-pip v" if kind == "pypi" else "echo '{\"name\":\"t\",\"version\":\"1.0.0\"}' > package.json")
        docker("exec", box, "sh", "-c", sh_start)
        for path, text in files.items():
            sh(f"mkdir -p $(dirname {path}) && cat > {path}", stdin=text)
        folder = "v" if kind == "pypi" else "."
        before = int(sh(f"du -sk {folder} | cut -f1")[1] or 0)
        t = time.time()
        quoted = " ".join(f"'{w}'" for w in wanted)
        try:
            code, _, err = sh(f"pip --python v/bin/python install -q --disable-pip-version-check --no-cache-dir {quoted}" if kind == "pypi" else f"npm install --no-audit --no-fund --loglevel error {quoted}", limit=300)
        except subprocess.TimeoutExpired:
            code, err = 1, "not finished after 5 minutes"
        r["install_s"] = round(time.time() - t, 1)
        if code:
            return {**r, "error": err.strip()[-800:]}
        r["size_mb"] = round((int(sh(f"du -sk {folder} | cut -f1")[1]) - before) / 1024, 1)
        if kind == "pypi":
            packages = [(p["name"], p["version"]) for p in json.loads(sh("pip --python v/bin/python list --format json --disable-pip-version-check")[1])]
        else:
            lock = json.loads(sh("cat node_modules/.package-lock.json")[1])["packages"]
            packages = sorted({(p.split("node_modules/")[-1], x["version"]) for p, x in lock.items() if x.get("version")})
        main = wanted[0].split("[")[0]
        r.update(version=next((v for n, v in packages if n.lower() == main.lower()), ""), packages=len(packages), advisories=advisories(kind, packages))
        code, _, err = docker("network", "disconnect", NET, box)
        if code:  # never call a job "offline" when the network may still be there
            return {**r, "error": "the network could not be cut: " + err.strip()}
        r["jobs"] = []
        for en, ar, cmd, want in jobs:
            t = time.time()
            try:
                code, out, err = sh(cmd, limit=60)
            except subprocess.TimeoutExpired:
                code, out, err = -1, "", "not finished after a minute"
            r["jobs"].append({"en": en, "ar": ar, "ok": code == 0 and want in out, "s": round(time.time() - t, 1), "run": cmd, "want": want, "out": near(out, want),
                              **({"err": err.strip()[-600:]} if code or want not in out else {})})
        r["runs"] = any(j["ok"] for j in r["jobs"])
        return r
    finally:
        docker("rm", "-f", box)


def main(names):
    done = {json.loads(l)["id"][3:] for l in OUT.read_text(encoding="utf-8").splitlines() if l.strip()} if OUT.exists() else set()
    todo = [n for n in RECIPES if (n.split("/")[1].lower() in {x.lower() for x in names} if names else n not in done)]
    if docker("network", "inspect", NET)[0]:
        docker("network", "create", NET)
    try:
        with ThreadPoolExecutor(SIDE_BY_SIDE) as pool:
            for one in as_completed([pool.submit(check, n) for n in todo]):
                r = one.result()
                with open(OUT, "a", encoding="utf-8", newline="\n") as f:
                    f.write(json.dumps(r, ensure_ascii=False) + "\n")
                jobs = r.get("jobs", [])
                print(f"{r['id']} {r.get('version', '')}: installed in {r['install_s']} s, {r.get('size_mb')} MB, {r.get('packages')} packages, "
                      f"advisories {r.get('advisories')}, jobs {sum(j['ok'] for j in jobs)}/{len(jobs)}", flush=True)
                for j in jobs:
                    if not j["ok"]:
                        print("   NOT OK:", j["en"], "| wanted", repr(j["want"]), "| got", repr(j["out"][-250:]), "|", repr(j["err"][-300:]), flush=True)
                if r.get("error"):
                    print("   ERROR:", r["error"][-400:], flush=True)
    finally:
        docker("network", "rm", NET)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main(sys.argv[1:])
