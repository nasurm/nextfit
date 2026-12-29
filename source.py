"""What a GitHub repo's own files say: read from its file list, manifests and lock files, never run.

scan() asks GitHub for the file list, reads a few small files, and asks osv.dev about the exact package versions the lock
files name. It raises when a source does not answer, so a page never shows half a check. lines() turns the result into
plain facts. File names and commands come from the repo: escape them before they reach a page."""
import json, re, tomllib, urllib.error

CODE = {"py": "Python", "ipynb": "Jupyter", "js": "JavaScript", "mjs": "JavaScript", "cjs": "JavaScript", "jsx": "JavaScript", "ts": "TypeScript",
        "tsx": "TypeScript", "vue": "Vue", "svelte": "Svelte", "go": "Go", "rs": "Rust", "java": "Java", "kt": "Kotlin", "swift": "Swift", "c": "C",
        "h": "C", "cpp": "C++", "cc": "C++", "hpp": "C++", "cs": "C#", "rb": "Ruby", "php": "PHP", "sh": "Shell", "ps1": "PowerShell", "bat": "Batch",
        "lua": "Lua", "dart": "Dart", "ex": "Elixir", "zig": "Zig", "scala": "Scala", "r": "R", "jl": "Julia", "sql": "SQL", "html": "HTML", "css": "CSS",
        "scss": "CSS", "glsl": "GLSL", "gd": "GDScript", "sol": "Solidity", "m": "Objective-C", "mm": "Objective-C", "hs": "Haskell", "astro": "Astro"}
PROGRAM = re.compile(r"\.(exe|dll|msi|scr|apk|dmg|pkg|deb|rpm|appimage|jar|so|dylib|com|vbs|zip|rar|7z)$", re.I)
TEST = re.compile(r"(^|/)(tests?|__tests__|specs?|e2e)/|(^|/)test_[^/]+$|[._-](test|spec)s?\.[a-z]+$|Tests?\.(java|kt|cs|swift)$")
LICENCE = re.compile(r"^(licen[cs]e|copying|unlicense)([.-][^/]*)?$", re.I)
ASIDE = re.compile(r"(^|/)(node_modules|vendor|third_party|\.venv|venv|dist|examples?|fixtures|tests?|__tests__|testdata|docs?|templates?)/", re.I)
LOCKS = {"package-lock.json": "npm", "npm-shrinkwrap.json": "npm", "pnpm-lock.yaml": "npm", "yarn.lock": "npm", "uv.lock": "PyPI", "poetry.lock": "PyPI",
         "requirements.txt": "PyPI", "Cargo.lock": "crates.io", "go.mod": "Go"}
MANIFESTS = {"package.json", "pyproject.toml", "setup.py", "setup.cfg", "Pipfile", "Cargo.toml", *LOCKS}
BUILD = re.compile(r"(^|/)(Makefile|CMakeLists\.txt|meson\.build|build\.gradle(\.kts)?|pom\.xml|Package\.swift|composer\.json|Gemfile|pubspec\.yaml|mix\.exs|"
                   r"project\.godot|Dockerfile|SKILL\.md|plugin\.json|deno\.json|[^/]+\.(sln|csproj|uproject|xcodeproj/project\.pbxproj|gemspec))$")
FILES_READ, FILE_MAX = 8, 5_000_000


def copied_page(files):
    """Two templates found in many repos in December 2026, each named after some product: a few stray code files that build
    nothing, or none, around a page with an install button. The first ships the same two button pictures; the second a
    randomly named file in .github and a "PowerShell install" picture."""
    first = {"assets/Click-dark.svg", "assets/Click-light.svg"} <= set(files)
    second = "files/button.png" in files and any(re.fullmatch(r"\.github/[A-Za-z]{8,}", p) and p != ".github/CODEOWNERS" for p in files)
    return first or second


def locked(name, text):
    """{(package, version)} that a lock file names exactly. An unreadable file is an empty set."""
    try:
        if name in ("package-lock.json", "npm-shrinkwrap.json"):
            d, out = json.loads(text), set()
            for path, p in (d.get("packages") or {}).items():
                if "node_modules/" in path and p.get("version") and not p.get("link"):
                    out.add((p.get("name") or path.rsplit("node_modules/", 1)[1], p["version"]))
            stack = [] if out else [d.get("dependencies") or {}]  # the old format nests them
            while stack:
                for n, p in stack.pop().items():
                    if re.match(r"\d", p.get("version") or ""):
                        out.add((n, p["version"]))
                    stack.append(p.get("dependencies") or {})
            return out
        if name == "pnpm-lock.yaml":
            return set(re.findall(r"(?m)^  ['\"]?/?(@?[^@\s'\"(:]+)@(\d[^\s'\"(:]*)", text))
        if name == "yarn.lock":
            return set(re.findall(r'(?m)^"?(@?[^@"\s]+)@[^\n]*:\n  version:? "?(\d[^"\s]*)', text))
        if name in ("uv.lock", "poetry.lock", "Cargo.lock"):
            keep = lambda p: ("registry" in str(p.get("source")) if name != "poetry.lock" else "source" not in p)
            return {(p["name"], p["version"]) for p in tomllib.loads(text).get("package", []) if p.get("version") and keep(p)}
        if name == "requirements.txt":
            return set(re.findall(r"(?m)^\s*([A-Za-z0-9][\w.-]*)(?:\[[^\]]*\])?\s*==\s*(\d[^\s;,#\\]*)", text))
        if name == "go.mod":
            text = re.sub(r"(?ms)^(replace|exclude|retract)\s*\(.*?^\)|^(replace|exclude|retract)\b[^\n]*", "", text)
            return set(re.findall(r"(?m)^(?:require\s+|\s+)([\w-]+\.[\w./~-]+)\s+v(\d\S*)", text))
    except (ValueError, KeyError, TypeError, AttributeError):
        pass
    return set()


def advisories(packages, get_json):
    """{"name version": [ids]} for the (ecosystem, name, version) that osv.dev has a known advisory for."""
    out = {}
    for n in range(0, len(packages), 1000):  # osv.dev takes 1,000 a call
        part = packages[n:n + 1000]
        ask = {"queries": [{"package": {"ecosystem": e, "name": p}, "version": v} for e, p, v in part]}
        got = get_json("https://api.osv.dev/v1/querybatch", {"Content-Type": "application/json"}, json.dumps(ask).encode(), 30)["results"]
        for (_, p, v), r in zip(part, got, strict=True):
            if r.get("vulns"):
                out[f"{p} {v}"] = sorted(x["id"] for x in r["vulns"])
    return out


def scan(full, get_json, fetch, headers, raw):
    """The facts for one repo, or None when it has no files to read (or too many for GitHub to list)."""
    try:
        tree = get_json(f"https://api.github.com/repos/{full}/git/trees/HEAD?recursive=1", headers, None, 20)
    except urllib.error.HTTPError as e:
        if e.code in (404, 409, 451):  # gone, empty or blocked
            return None
        raise
    files = {t["path"]: t.get("size") or 0 for t in tree.get("tree") or [] if t.get("type") == "blob"}
    if not files or tree.get("truncated"):
        return None
    base = lambda p: p.rsplit("/", 1)[-1]
    own = [p for p in files if not re.search(r"(^|/)(node_modules|vendor|third_party|\.venv|venv)/", p)]
    kinds = {}
    for p in own:
        k = CODE.get(p.rsplit(".", 1)[-1].lower()) if "." in base(p) else None
        if k:
            kinds[k] = kinds.get(k, 0) + 1
    programs = [p for p in files if PROGRAM.search(p) and base(p) != "gradle-wrapper.jar"]
    out = {"files": len(files), "code": sum(kinds.values()), "langs": sorted(kinds, key=lambda k: -kinds[k])[:3],
           "docs": sum(p.lower().endswith((".md", ".mdx")) for p in own),
           "tests": sum(bool(TEST.search(p)) and "." in base(p) and p.rsplit(".", 1)[-1].lower() in CODE for p in own),
           "ci": sum(bool(re.fullmatch(r"\.github/workflows/[^/]+\.ya?ml", p)) for p in files),
           "licence_file": any(LICENCE.match(p) for p in files), "programs": len(programs), "program_names": sorted({base(p) for p in programs}, key=len)[:3],
           "copied": copied_page(files)}
    near = sorted((p for p in files if base(p) in MANIFESTS and not ASIDE.search(p)), key=lambda p: (p.count("/"), p))
    out["manifests"] = len(near)
    out["built"] = bool(near or out["tests"] or any(BUILD.search(p) for p in own))
    out["setup_py"] = "setup.py" in near
    read = [p for p in near if (base(p) in LOCKS or base(p) == "package.json") and files[p] <= FILE_MAX]
    out["unread"] = max(0, len(read) - FILES_READ) + sum(files[p] > FILE_MAX for p in near)
    scripts, packages, locks = {}, set(), 0
    for p in read[:FILES_READ]:
        text = fetch(raw(full, p), timeout=15).decode("utf-8", "replace")
        if base(p) == "package.json":
            try:
                s = json.loads(text).get("scripts") or {}
                scripts.update({f"{p}: {k}": str(s[k])[:120] for k in ("preinstall", "install", "postinstall") if s.get(k)})
                out["npm"] = True
            except (ValueError, AttributeError):
                pass
            continue
        found = locked(base(p), text)
        locks += bool(found)
        packages |= {(LOCKS[base(p)], n, v) for n, v in found}
    out.update(install=scripts, locks=locks, locked=len(packages), advisories=advisories(sorted(packages), get_json))
    return out


def some(names, n=3):
    return ", ".join(names[:n]) + (f" and {len(names) - n} more" if len(names) > n else "")


def count(n, one, many=None):
    return f"{n:,} {one if n == 1 else many or one + 's'}"


def lines(c):
    """The facts as (label, value, tone), tone good / warn / plain."""
    if c["copied"]:
        return [("Warning", "its files match a template used by many copied download pages. Don't run anything from it", "warn")]
    out = [("Contents", f"{count(c['files'], 'file')}, {c['code']:,} of them code ({', '.join(c['langs'])})" if c["code"]
            else f"{count(c['files'], 'file')}, no program code" + (f", {count(c['docs'], 'Markdown document')}" if c["docs"] else ""), "plain")]
    if c["programs"]:
        out.append(("Ready-made files", f"{count(c['programs'], 'program, installer or archive', 'programs, installers or archives')} in the repo "
                    f"({', '.join(n[:40] for n in c['program_names'])}{', …' if c['programs'] > len(c['program_names']) else ''}). The source doesn't show what they do", "warn"))
    else:
        out.append(("Ready-made files", "no programs, installers or archives in the repo", "good"))
    if c["install"]:
        out.append(("Runs on install", "; ".join(f"{k} runs “{v}”" for k, v in list(c["install"].items())[:3]), "warn"))
    elif c.get("npm"):
        out.append(("Runs on install", "no install scripts in the package.json files we read", "good"))
    if c["setup_py"]:
        out.append(("Python setup", "setup.py is code that runs when you install from source", "plain"))
    bad = c["advisories"]
    if c["locked"]:
        mal = [k for k, ids in bad.items() if any(i.startswith("MAL-") for i in ids)]
        out.append(("Known vulnerabilities", (f"{len(bad)} of the {count(c['locked'], 'package version')} it pins {'has' if len(bad) == 1 else 'have'} a known advisory: {some(list(bad))}"
                    + (f". Reported as malicious: {some(mal)}" if mal else "")) if bad else
                    f"none for the {count(c['locked'], 'package version')} it pins", "warn" if bad else "good"))
    elif c["manifests"]:
        out.append(("Known vulnerabilities", "can't be checked: it doesn't pin exact package versions", "plain"))
    if c["unread"]:
        out.append(("Not read", f"{count(c['unread'], 'more dependency file')}", "plain"))
    if c["code"]:
        out.append(("Tests", count(c["tests"], "test file") if c["tests"] else "no test files found", "good" if c["tests"] else "warn"))
        out.append(("Automation", count(c["ci"], "GitHub Actions workflow") if c["ci"] else "no GitHub Actions workflows", "plain"))
    out.append(("Licence file", "yes" if c["licence_file"] else "none at the top of the repo", "good" if c["licence_file"] else "warn"))
    return out


def sound(c, verdict):
    """May this check put a page in front of Google? Never a copied page. A repo that is nearly empty, has
    nothing to build or test, or carries ready-made programs only when the review found it worth it."""
    return bool(c) and not c["copied"] and (verdict == "worth" or (c["built"] and not c["programs"] and (c["tests"] > 0 or c["code"] >= 5 or c["docs"] >= 3)))
