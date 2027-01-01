"""Nextfit's own write-up for a project page, written in a batch by a model (Kaggle) from facts only Nextfit holds.

One file, used in three places so they never drift apart:
- the Kaggle notebook (kaggle/writeups.ipynb) downloads it, builds each project's facts from the public API, asks the
  model with prompt(), and keeps only answers that pass check();
- the server imports the answers (`tophub.py import-writeups`) and checks them again against the facts the model was
  given in the batch (kept in each line), so a star count that moved since the run doesn't turn a write-up away;
- project pages draw them with html_sections().

The model gets no README and no web: only the review Nextfit already wrote, the health numbers it measured, the
nearest projects in its catalog, and its own test run when there is one. check() turns away any answer that uses a
number the facts don't hold, carries a link, or runs too long.

Run it alone to export the facts:  python writeups.py export facts.jsonl [--limit 50] [--site https://nextfit.dev]
"""
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request

SITE = "https://nextfit.dev"
VERSION = 1  # bump when the prompt or the facts change, so old and new write-ups can be told apart
KEYS = ("summary", "pick_if", "skip_if", "compare", "health")
MAX_CHARS = {"summary": 420, "compare": 600, "health": 360, "item": 160}
MAX_TOTAL = 1700  # about 250 words: a page's own take, not an essay
VERDICT = {"worth": "Worth it", "maybe": "Maybe", "not": "Not worth it"}


# ---------- facts: only what Nextfit itself holds about a project ----------

def _alt(a):
    return {"name": a["name"], "verdict": VERDICT.get(a.get("verdict"), a.get("verdict")), "reason": a.get("reason", ""),
            "stars": a.get("stars") or 0, "licence": a.get("licence") or "none stated",
            "health": {h["label"]: h["value"] for h in a.get("health") or []}}


def facts(it, alts=()):
    """The facts for one project, from an item as /api/feed or /api/item return it, and its nearest projects
    (/api/similar). The owner's own project names ("ours", "projects") are left out on purpose."""
    f = {
        "name": it["name"], "kind": {"repo": "GitHub repository", "model": "AI model", "dataset": "dataset",
                                     "space": "Hugging Face Space"}.get(it.get("sort"), it.get("sort") or "project"),
        "what": it.get("what", ""), "who": it.get("who", ""), "business": it.get("business", ""),
        "technical": it.get("technical", ""), "setup_effort": it.get("effort", ""),
        "verdict": VERDICT.get(it.get("verdict"), it.get("verdict")), "reason": it.get("reason", ""),
        "licence": it.get("licence") or "none stated", "language": it.get("lang") or "",
        "stars": it.get("stars") or 0, "created": it.get("created") or "", "last_push": it.get("pushed") or "",
        "health": {h["label"]: h["value"] for h in it.get("health") or []},
    }
    if it.get("week") is not None:
        f["stars_gained_this_week"] = it["week"]
    if it.get("downloads"):
        f["downloads"] = it["downloads"]
    if it.get("params"):
        f["parameters"] = it["params"]
    t = it.get("tested")
    if t:  # Nextfit ran it for real: the one fact no one else has
        f["tested_by_nextfit"] = {k: v for k, v in t.items() if isinstance(v, (str, int, float, bool)) and k not in ("url", "proof", "ar", "version")}
    if alts:
        f["similar_in_catalog"] = [_alt(a) for a in alts[:3]]
    return {k: v for k, v in f.items() if v not in ("", None, {}, [])}


# ---------- the prompt ----------

SYSTEM = """You write the "Nextfit's take" section of one project's page on nextfit.dev, a catalog that reviews open-source
projects for small teams. You get FACTS as JSON. Use only those facts.

Rules:
- Never state a number, version, date, feature, benchmark or company that is not in FACTS. Copy numbers exactly.
- No links, no markdown, no emoji, no hype words ("revolutionary", "game-changer", "powerful", "seamless").
- Plain English for a busy developer or team lead. Short sentences.
- If a fact is missing, say nothing about it. Never guess.
- "compare": compare with the projects in similar_in_catalog only, using their verdicts, stars, licences and health
  values from FACTS; say when someone would pick each one. Empty string if similar_in_catalog is absent.
- "health": read the health values in plain words (is it alive, is it answered, how many people keep it going).
  Empty string if health is absent.
- If tested_by_nextfit is present, the summary says what that test showed.

Answer with JSON only:
{"summary": "2 sentences: what it is for and why it got its verdict",
 "pick_if": ["1 to 3 short situations where it is the right choice"],
 "skip_if": ["1 to 3 short situations where it is the wrong choice"],
 "compare": "2 to 4 sentences, or empty",
 "health": "1 or 2 sentences, or empty"}"""


def prompt(f):
    return [{"role": "system", "content": SYSTEM},
            {"role": "user", "content": "FACTS:\n" + json.dumps(f, ensure_ascii=False, indent=1)}]


# ---------- the check: an answer that strays from the facts is turned away ----------

_NUM = re.compile(r"\d[\d,]*(?:\.\d+)?")


def _numbers(text):
    out = set()
    for n in _NUM.findall(text):
        n = n.replace(",", "").rstrip(".")
        out.add(n)
        if "." in n:
            out.add(n.rstrip("0").rstrip("."))
    return out


def _texts(out):
    for k in KEYS:
        v = out.get(k)
        for s in (v if isinstance(v, list) else [v]):
            if isinstance(s, str):
                yield k, s


def check(f, out):
    """Problems with a model's answer for facts f: an empty list means it may be used."""
    if not isinstance(out, dict):
        return ["not a JSON object"]
    bad = [f"missing {k}" for k in KEYS if k not in out]
    if bad:
        return bad
    # types first: a model can answer {"summary": 5} or ["a", 7], and the page draws these as text
    for k in ("summary", "compare", "health"):
        if not isinstance(out[k], str):
            bad.append(f"{k} must be text")
    for k in ("pick_if", "skip_if"):
        if not isinstance(out[k], list) or not all(isinstance(x, str) and x.strip() for x in out[k]):
            bad.append(f"{k} must be a list of text")
    if bad:
        return bad
    if not (1 <= len(out["pick_if"]) <= 3 and 1 <= len(out["skip_if"]) <= 3):
        bad.append("pick_if and skip_if need 1 to 3 items each")
    if not out["summary"].strip():
        bad.append("empty summary")
    if out.get("compare") and not f.get("similar_in_catalog"):
        bad.append("compares with nothing it was given")
    allowed = _numbers(json.dumps(f, ensure_ascii=False)) | {str(n) for n in range(0, 11)}
    total = 0
    for k, s in _texts(out):
        total += len(s)
        if len(s) > MAX_CHARS["item" if k in ("pick_if", "skip_if") else k]:
            bad.append(f"{k} too long")
        if re.search(r"https?://|www\.|\]\(|`", s):
            bad.append(f"{k} has a link or markup")
        extra = {n for n in _numbers(s) if n not in allowed}
        if extra:
            bad.append(f"{k} uses numbers not in the facts: {', '.join(sorted(extra))}")
    if total > MAX_TOTAL:
        bad.append("too long overall")
    return bad


def parse(text):
    """The JSON object in a model's reply (it may wrap it in a code fence)."""
    m = re.search(r"\{.*\}", text or "", re.S)
    try:
        return json.loads(m.group(0)) if m else None
    except ValueError:
        return None


# ---------- drawing ----------

def html_sections(w, f):
    """Nextfit's take as plain sections in the project page's existing style (h2, p, ul)."""
    e = html.escape
    li = lambda xs: "".join(f"<li>{e(x)}</li>" for x in xs)
    out = [f"<h2>Nextfit's take</h2><p>{e(w['summary'])}</p>",
           f"<h2>Pick it if</h2><ul>{li(w['pick_if'])}</ul><h2>Skip it if</h2><ul>{li(w['skip_if'])}</ul>"]
    alts = f.get("similar_in_catalog") or []
    if w.get("compare") and alts:
        rows = "".join(f"<li><b>{e(a['name'])}</b>: {e(a['verdict'])}, {a['stars']:,} stars, {e(a['licence'])}</li>" for a in alts)
        out.append(f"<h2>Compared with similar projects</h2><p>{e(w['compare'])}</p><ul>{rows}</ul>")
    if w.get("health"):
        out.append(f"<h2>Is it alive?</h2><p>{e(w['health'])}</p>")
    return "\n".join(out)


def pilot_html(rows):
    """One page to read a pilot batch offline: each project's facts beside what the model wrote."""
    e = html.escape
    parts = []
    for r in rows:
        f, w = r["facts"], r["writeup"]
        parts.append(f"<article><h1>{e(f['name'])} <small>{e(f.get('verdict', ''))}</small></h1>"
                     f"<p class=meta>{e(f.get('what', ''))}</p>{html_sections(w, f)}"
                     f"<details><summary>Facts the model was given</summary><pre>{e(json.dumps(f, ensure_ascii=False, indent=1))}</pre></details></article>")
    return ("<!doctype html><meta charset=utf-8><title>Nextfit write-ups: pilot</title><style>body{font:15px/1.6 system-ui;"
            "max-width:760px;margin:0 auto;padding:20px}article{border-bottom:1px solid #ccc;padding:18px 0}h1{font-size:20px}"
            "small{color:#666;font-weight:400}.meta{color:#555}pre{white-space:pre-wrap;font-size:12px;background:#f5f5f5;padding:10px}</style>"
            f"<p>{len(rows)} write-ups. Read each against its facts.</p>" + "".join(parts))


# ---------- export: the facts for every project, from the public API (anyone may read it) ----------

def _get(url, tries=4):
    for n in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "nextfit-writeups"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except Exception:
            if n == tries - 1:
                raise
            time.sleep(2 * (n + 1))


def export(site=SITE, limit=None, spread=True, threads=6):
    """Every reviewed project's facts, with its 3 nearest projects. limit picks that many spread across the catalog
    (best to worst), so a pilot sees Worth it, Maybe and Not worth it, GitHub and Hugging Face alike."""
    from concurrent.futures import ThreadPoolExecutor
    items, seen, page = [], set(), 0
    while True:
        d = _get(f"{site}/api/feed?per=60&page={page}")
        new = [i for i in d.get("items", []) if i["id"] not in seen and i.get("worded")]
        seen.update(i["id"] for i in d.get("items", []))
        items += new
        if len(d.get("items", [])) < 60:
            break
        page += 1
    if limit and limit < len(items):
        step = len(items) / limit
        items = [items[int(n * step)] for n in range(limit)] if spread else items[:limit]

    def one(it):
        try:
            alts = _get(f"{site}/api/similar?id={urllib.parse.quote(it['id'], safe='')}").get("items", [])
        except Exception:
            alts = []
        return {"id": it["id"], "facts": facts(it, alts)}

    with ThreadPoolExecutor(threads) as pool:
        return list(pool.map(one, items))


def coverage(rows):
    """How many projects have each fact: what the write-ups can lean on."""
    count = {}
    for r in rows:
        f = r["facts"]
        for k in f:
            count[k] = count.get(k, 0) + 1
        for k in f.get("health", {}):
            count["health: " + k] = count.get("health: " + k, 0) + 1
    return dict(sorted(count.items(), key=lambda kv: -kv[1]))


if __name__ == "__main__" and sys.argv[1:2] == ["export"]:
    args = sys.argv[2:]
    path = args[0] if args and not args[0].startswith("--") else "facts.jsonl"
    opt = lambda name, d=None: args[args.index(name) + 1] if name in args else d
    rows = export(opt("--site", SITE), int(opt("--limit", 0)) or None)
    with open(path, "w", encoding="utf-8") as fh:
        for r in rows:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"{len(rows)} projects written to {path}")
    print(json.dumps(coverage(rows), indent=1))
