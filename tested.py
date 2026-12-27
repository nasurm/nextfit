"""Tested by Nextfit: models, datasets and tools that were downloaded and run, not only read about.

tested/*.jsonl holds what the checks measured (checks/, one JSON a line, newest last), tested/notes.json what was then
confirmed by hand: {id: {"state": ok | partly | failed, "en": ..., "ar": ...}}. A note's words win over the automatic
ones, and its "answers": {question: true | false} over the automatic marking. When a thing was run twice the later line
counts. "Tested" means it ran in our setup that day; it says nothing about safety."""
import html, json, os

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tested")
PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tested.html")
RAW = "https://github.com/nasurm/scout/blob/main/tested/"
COLOUR = {"ok": "#3FCF8E", "partly": "#F2B544", "failed": "#F26D6D"}
BADGE = {"ok": "works", "partly": "works, with a catch", "failed": "did not run"}


def mb(n):
    return f"{n:.0f} MB" if n >= 10 else f"{n:.1f} MB"


def words(r):
    """(state, English line, Arabic line) from the measurements alone."""
    if r["sort"] == "dataset":
        if not r.get("opens"):
            return "failed", "Did not open the usual way in our test.", "لم تفتح بالطريقة المعتادة في اختبارنا."
        rows = sum(s["rows"] for s in r["splits"].values())
        dup = sum(s["duplicates"] for s in r["splits"].values())
        cut = any(s["cut"] for s in r["splits"].values())
        n = f"{rows:,}"
        blank = 100 * sum(s["empty"] for s in r["splits"].values()) / max(1, sum(s["cells"] for s in r["splits"].values()))
        en = (f"Opens. We read the first {n} rows: " if cut else f"Opens. {n} rows: ") + (f"{dup:,} repeated" if dup else "none repeated")
        ar = (f"تفتح. قرأنا أول {n} صف: " if cut else f"تفتح. {n} صف: ") + (f"{dup:,} مكرر" if dup else "بلا تكرار")
        if blank >= 1:
            en, ar = en + f", {blank:.0f}% of cells empty", ar + f"، و{blank:.0f}% من الخانات فارغة"
        return "ok", en + ".", ar + "."
    if r["sort"] == "tool":
        if "size_mb" not in r:
            return "failed", "Did not install in our test.", "لم يُثبَّت في اختبارنا."
        jobs = r.get("jobs", [])
        good, n = sum(j["ok"] for j in jobs), len(jobs)
        did, did_ar = "; ".join(j["en"] for j in jobs if j["ok"]), "؛ ".join(j["ar"] for j in jobs if j["ok"])
        en = f"Did {f'all {n}' if good == n else f'{good} of our {n}'} jobs with no internet: {did}. {mb(r['size_mb'])} installed." if good else f"{mb(r['size_mb'])} installed, but none of our {n} jobs worked."
        ar = f"أنجز {good} من {n} مهام بلا إنترنت: {did_ar}. حجمه بعد التثبيت {mb(r['size_mb'])}." if good else f"حجمه بعد التثبيت {mb(r['size_mb'])}، لكن لم تنجح أي من المهام الـ{n}."
        if good == n:
            return "ok", en, ar
        en += " Did not: " + "; ".join(j["en"] for j in jobs if not j["ok"]) + "."
        ar += " لم ينجح: " + "؛ ".join(j["ar"] for j in jobs if not j["ok"]) + "."
        return ("partly" if good else "failed"), en, ar
    if not r.get("runs"):
        return "failed", "Did not run in our test.", "لم يعمل في اختبارنا."
    en = f"Runs on a free GPU at {r['tokens_per_s']:.0f} tokens a second, in {r['gpu_gb']:.1f} GB of its memory."
    ar = f"يعمل على معالج رسومي مجاني بسرعة {r['tokens_per_s']:.0f} توكن في الثانية، ويحتاج {r['gpu_gb']:.1f} جيجابايت من ذاكرته."
    if r.get("own_code"):
        en, ar = en + " Only with the model's own code switched on.", ar + " بشرط تشغيل الكود الخاص بالنموذج."
    return "ok", en, ar


def load(folder=DIR):
    out = {}
    try:
        with open(os.path.join(folder, "notes.json"), encoding="utf-8") as f:
            notes = json.load(f)
        files = sorted(f for f in os.listdir(folder) if f.endswith(".jsonl"))
    except OSError:
        return out
    for name in files:
        with open(os.path.join(folder, name), encoding="utf-8") as f:
            for n, line in enumerate(f, 1):
                if not line.strip():
                    continue
                r = json.loads(line)
                state, en, ar = words(r)
                note = notes.get(r["id"], {})
                t = {"state": note.get("state", state), "en": note.get("en", en), "ar": note.get("ar", ar), "date": r["tested_at"],
                     "by_hand": bool(note), "sort": r["sort"], "version": r.get("version") or (r.get("revision") or "")[:8], "proof": f"{RAW}{name}#L{n}"}
                if r["sort"] == "model" and r.get("runs"):
                    a = {k: note.get("answers", {}).get(k, x["ok"]) for k, x in r["answers"].items()}
                    t.update(speed=r["tokens_per_s"], gpu_gb=r["gpu_gb"], download_gb=r["download_gb"], load_s=r["load_s"], own_code=r["own_code"],
                             chat=r["chat"], right=sum(a.values()) if r["chat"] else None, asked=len(a),
                             answers=a if r["chat"] else {}, library=r["versions"]["transformers"])
                elif r["sort"] == "dataset" and r.get("opens"):
                    s = r["splits"].values()
                    t.update(rows=sum(x["rows"] for x in s), cut=any(x["cut"] for x in s), repeated=sum(x["duplicates"] for x in s),
                             empty=round(100 * sum(x["empty"] for x in s) / max(1, sum(x["cells"] for x in s)), 1))
                elif r["sort"] == "tool" and "size_mb" in r:
                    t.update(size_mb=r["size_mb"], packages=r["packages"], advisories=r["advisories"], installs=r["installs"],
                             image=r["image"], jobs=[{"en": j["en"], "ar": j["ar"], "ok": j["ok"], "out": j["out"]} for j in r.get("jobs", [])])
                out[r["id"]] = t
    return out


RESULTS = load()


def line(t, item_id):
    """One sentence for a project's own page (/p/...)."""
    return (f'<p><a href="/tested#{html.escape(item_id)}"><b style="color:{COLOUR[t["state"]]}">Tested by Nextfit, {t["date"]}</b></a><br>{html.escape(t["en"])}</p>'
            if t else "")


ASKED = {"sum": "a sum", "fact": "a fact", "json": "JSON", "exact": "an exact reply", "arabic": "an answer in Arabic"}


def tail(out, lines=6, width=110):
    """What a job printed, short enough for a phone."""
    return "\n".join(x[:width] + ("…" if len(x) > width else "") for x in out.splitlines()[-lines:]) or "(nothing)"


def measured(t):
    """What the run measured, as a section of the project's own page; "" when it did not get that far."""
    if not t:
        return ""
    rows = []
    if "speed" in t:
        rows = [("Speed", f"{t['speed']:g} tokens a second on one T4 GPU"), ("GPU memory", f"{t['gpu_gb']:.1f} GB"),
                ("Download", f"{t['download_gb']:.1f} GB"), ("Loading", f"{t['load_s']:.0f} seconds, transformers {t['library']}"
                 + (", with the model's own code switched on" if t["own_code"] else ""))]
        for ok, label in ((True, "Got right"), (False, "Got wrong")):
            got = [ASKED[k] for k, v in t["answers"].items() if bool(v) == ok]
            if got:
                rows.append((label, ", ".join(got)))
    elif "rows" in t:
        rows = [("Rows read", f"{t['rows']:,}" + (" (we stopped there)" if t["cut"] else "")), ("Repeated rows", f"{t['repeated']:,}"),
                ("Empty cells", f"{t['empty']:g}%")]
    elif "size_mb" in t:
        known = t["advisories"]
        n = sum(map(len, known.values())) if known else 0
        rows = [("Installed", ", ".join(t["installs"]) + f", version {t['version']}, in a clean {t['image']} container"),
                ("Size", f"{mb(t['size_mb'])}, {t['packages']} package{'s' if t['packages'] != 1 else ''} in all"),
                ("Known security advisories", "could not be checked" if known is None else f"{n} for these versions, in {', '.join(known)}" if n
                 else "none for these versions on osv.dev that day")]
    jobs = "".join(f"<li><b>{'Worked' if j['ok'] else 'Did not work'}:</b> {html.escape(j['en'])}<pre style='white-space:pre;overflow-x:auto'>{html.escape(tail(j['out']))}</pre></li>" for j in t.get("jobs", []))
    jobs = f"<h2>What we asked it to do</h2><p>With the network cut. What it printed is under each job.</p><ul>{jobs}</ul>" if jobs else ""
    return (jobs + "<h2>What we measured</h2><ul>" + "".join(f"<li><b>{a}:</b> {html.escape(str(b))}</li>" for a, b in rows)
            + f'<li><a href="{html.escape(t["proof"])}">The raw result</a></li></ul>') if rows else ""


def ads(t):
    """May a project's page carry ads? Not when it shows results from Kaggle's free machines (models and datasets), which
    are for non-commercial work. Tools are tested on our own computer."""
    return not t or t["sort"] == "tool"


def page(site, css, items):
    """/tested. items: {id: the catalog's item} for the results it still holds. No ads here: the runs use Kaggle's free
    machines, which are for non-commercial work."""
    rows = [{"id": i, "name": i.split(":", 1)[1], "stars": (items.get(i) or {}).get("stars") or 0, "what": (items.get(i) or {}).get("what") or "",
             "listed": i in items, **t} for i, t in RESULTS.items()]
    with open(PAGE, encoding="utf-8") as f:
        src = f.read()
    plain = "".join(f"<li><b>{html.escape(r['name'])}</b>: {html.escape(r['en'])}</li>" for r in rows)
    return (src.replace("%%CSS%%", css).replace("%%SITE%%", site).replace("%%PLAIN%%", plain)
            .replace("%%DATA%%", json.dumps(rows, ensure_ascii=False).replace("</", "<\\/")))
