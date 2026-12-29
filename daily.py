"""The daily five: up to five new repos a day, and a public scorecard of how every one of them turned out.

Once a day a rule picks from the new GitHub projects in the catalog. It goes by facts (age, growth, licence, the repo's own
files) and leaves out what the review found Not worth it. Tested on December 2026's history before it was built: growth
predicted later growth; the model's "Worth it" over "Maybe" did not. A weak day has fewer than five, or none.

Every pick is saved with that day's star count and never edited or removed. Its stars are read again each day for 90 days,
and one that disappears from GitHub counts as a miss. Five random new repos are saved each day too, never named: the picks
only mean something if they do better than those.
Pages: /daily, /daily/scorecard, /api/daily. No ads on them. Table (next to the catalog's): picks, pick_days.
"""
import html, json, random, urllib.error, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta

import tophub as hub
import source

PICKS = 5
FROM_HOUR = 12            # UTC: by then the day's star counts are in
AGE_DAYS, STARS, PACE = 30, 50, 10   # created within, stars at least, stars gained a day at least
LOOK = 25                 # how many of the fastest get their files read, to find five that pass
HIT = 1.5                 # a hit: this many times the stars it had when picked
MARKS = (7, 30, 90)       # days after the pick when its stars are written down for good
FOLLOW_PER_HOUR = 200
LIST_DAYS = 90            # how far back the scorecard lists picks one by one; its totals count them all

SCHEMA = """
CREATE TABLE IF NOT EXISTS pick_days (day TEXT PRIMARY KEY, at TEXT NOT NULL);   -- days already picked, also those with none
CREATE TABLE IF NOT EXISTS picks (
  id TEXT, role TEXT, day TEXT NOT NULL, place INTEGER,    -- role: pick | random (the yardstick, never shown by name)
  name TEXT, url TEXT, what TEXT, lang TEXT, created TEXT, verdict TEXT,   -- as they were that day
  stars INTEGER, pace INTEGER,                             -- that day's count, and stars gained a day
  now INTEGER, checked TEXT, gone TEXT,                    -- the latest count and its day ; the day GitHub no longer had it
  s7 INTEGER, s30 INTEGER, s90 INTEGER,                    -- the count at each mark, 0 when gone
  PRIMARY KEY (id, role)
);
"""


def db():
    return hub.db()


def setup():
    with hub.lock:
        db().executescript(SCHEMA)
        db().commit()


def today():
    return hub.iso(hub.now())[:10]


def back(day, n):
    return (date.fromisoformat(day) - timedelta(days=n)).isoformat()


# ---------- picking ----------

def pool(day):
    """Every reviewed new GitHub project counted today: (row, stars gained a day over the last three days)."""
    out = []
    for r in db().execute("""SELECT * FROM items WHERE source='github' AND worded_at IS NOT NULL AND stars >= ? AND substr(created, 1, 10) >= ?""",
                          (STARS, back(day, AGE_DAYS))):
        hist = json.loads(r["hist"] or "{}")
        before = [d for d in hist if back(day, 3) <= d < day]
        if day in hist and before:
            first = min(before)
            out.append((r, (hist[day] - hist[first]) / (date.fromisoformat(day) - date.fromisoformat(first)).days))
    return out


def owner(name):
    return name.split("/")[0].lower()


def clean(r, day):
    """Its files, read today: nothing copied, reported malicious, nearly empty, or made of programs nobody can read."""
    code = json.loads(r["health"] or "{}").get("code") or {}
    c = code.get("found")
    return (bool(c) and code.get("at") == day and source.sound(c, r["verdict"])
            and not any(i.startswith("MAL-") for ids in c["advisories"].values() for i in ids))


def choose(day):
    """(picks, random ones) for the day, each [(row, pace)]. An owner is picked at most once in 30 days, a project once ever."""
    every = pool(day)
    had = {r["id"] for r in db().execute("SELECT id FROM picks WHERE role='pick'")}
    owners = {owner(r["name"]) for r in db().execute("SELECT name FROM picks WHERE role='pick' AND day > ?", (back(day, 30),))}
    fast = sorted((x for x in every if x[1] >= PACE and x[0]["verdict"] != "not" and x[0]["licence_kind"] in ("open", "copyleft")
                   and x[0]["id"] not in had and owner(x[0]["name"]) not in owners), key=lambda x: -x[1] / x[0]["stars"] ** .5)[:LOOK]
    hub.check_sources(ids=[r["id"] for r, _ in fast])
    picks = []
    for r, pace in fast:
        r = db().execute("SELECT * FROM items WHERE id=?", (r["id"],)).fetchone()
        if r and owner(r["name"]) not in owners and clean(r, day):
            owners.add(owner(r["name"]))
            picks.append((r, pace))
            if len(picks) == PICKS:
                break
    drawn = {r["id"] for r in db().execute("SELECT id FROM picks WHERE role='random'")} | {r["id"] for r, _ in picks}
    rest = [x for x in every if x[0]["id"] not in drawn]
    return picks, random.sample(rest, min(PICKS, len(rest)))


def pick(force=False):
    """Today's picks, once a day. None when it is not time yet or they are already made."""
    day = today()
    if (hub.now().hour < FROM_HOUR and not force) or db().execute("SELECT 1 FROM pick_days WHERE day=?", (day,)).fetchone():
        return None
    if not pool(day):  # no star counts today (GitHub did not answer): try again next hour rather than call it a weak day
        return None
    picks, rand = choose(day)
    with hub.lock:
        try:  # one transaction: all of the day or none of it, and another process that got here first keeps its picks
            if not db().execute("INSERT OR IGNORE INTO pick_days (day, at) VALUES (?, ?)", (day, hub.iso(hub.now()))).rowcount:
                db().rollback()
                return None
            for role, rows in (("pick", picks), ("random", rand)):
                for n, (r, pace) in enumerate(rows, 1):
                    it = hub.out_item(r)
                    db().execute("""INSERT INTO picks (id, role, day, place, name, url, what, lang, created, verdict, stars, pace, now, checked)
                                    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                                 (r["id"], role, day, n, r["name"], r["url"], it["what"], r["lang"], r["created"], r["verdict"], r["stars"], round(pace), r["stars"], day))
            db().commit()
        except Exception:
            db().rollback()
            raise
    print(f"tophub: daily five {day}: {', '.join(r['name'] for r, _ in picks) or 'none good enough'}", flush=True)
    return [r["id"] for r, _ in picks]


# ---------- following up ----------

def follow():
    """Reads the stars of every pick (and random one) again: once a day for 90 days, and each hour while it is on /daily."""
    day = today()
    last = shown_day()
    rows = db().execute("""SELECT * FROM picks WHERE s90 IS NULL AND (checked < ? OR (day = ? AND role='pick'))
                           ORDER BY role='pick' AND day = ? DESC, checked LIMIT ?""", (day, last, last, FOLLOW_PER_HOUR)).fetchall()

    def count(r):
        try:
            return hub.get_json(f"https://api.github.com/repos/{r['name']}", hub.gh_headers(), timeout=10)["stargazers_count"]
        except urllib.error.HTTPError as e:
            return "gone" if e.code in (404, 410, 451) else None
        except Exception:  # no answer is not "gone": asked again next hour
            return None
    with ThreadPoolExecutor(4) as ex:
        got = list(ex.map(count, rows))
    with hub.lock:
        for r, n in zip(rows, got):
            if n is None:
                continue
            gone, n = (r["gone"] or day, 0) if n == "gone" else (None, n)
            age = (date.fromisoformat(day) - date.fromisoformat(r["day"])).days
            marks = [r[f"s{m}"] if r[f"s{m}"] is not None or age < m else n for m in MARKS]
            db().execute("UPDATE picks SET now=?, gone=?, checked=?, s7=?, s30=?, s90=? WHERE id=? AND role=?", (n, gone, day, *marks, r["id"], r["role"]))
        db().commit()
    return sum(n is not None for n in got)


def run():
    pick()
    follow()


# ---------- what readers see ----------

def shown_day():
    """The latest day picked, also when nothing was good enough."""
    r = db().execute("SELECT MAX(day) d FROM pick_days").fetchone()
    return r["d"]


def listed(where="1", args=()):
    """Picks as dicts, with what the catalog says about each today (None: no longer in it)."""
    return [dict(r) for r in db().execute(f"""SELECT p.*, i.verdict AS verdict_now, json_extract(i.health, '$.code.found.copied') AS copied
            FROM picks p LEFT JOIN items i ON i.id = p.id WHERE p.role='pick' AND {where} ORDER BY p.day DESC, p.place""", args)]


def score():
    """For each mark: how many picks reached it, how many were hits, and the same for the random ones."""
    out = {}
    for m in MARKS:
        out[m] = {role: tuple(db().execute(f"SELECT COUNT(*), COALESCE(SUM(s{m} >= stars * {HIT}), 0) FROM picks WHERE role=? AND s{m} IS NOT NULL", (role,)).fetchone())
                  for role in ("pick", "random")}
    return out


def nice(day, year=False):
    d = date.fromisoformat(day)
    return f"{d.day} {d:%b %Y}" if year else f"{d.day} {d:%b}"


STYLE = """*{box-sizing:border-box}body{font:14px/1.4 Manrope,system-ui,sans-serif;max-width:640px;margin:0 auto;padding:12px 16px 20px;color:#C3CAD6;background:#0F141D;overflow-wrap:anywhere}
h1,b{color:#F5F7FA}h1{font-size:22px;line-height:1.2;letter-spacing:-.02em;margin:0}p{margin:0}a{color:#9DBEFF}small{color:#98A2B3;font-size:12.5px}
header{display:flex;justify-content:space-between;align-items:center;gap:12px}header img{height:22px;display:block}
nav{display:flex;gap:6px}nav a{padding:12px 12px;border-radius:10px;text-decoration:none;font-weight:700;color:#C3CAD6}nav a[aria-current]{background:#1D2738;color:#F5F7FA}
.head{margin:10px 0 8px}ol{list-style:none;padding:0;margin:0 0 10px}li a.row,li div.row{display:block;padding:9px 0;border-top:1px solid #232B3A;text-decoration:none;color:inherit}
a.row:hover b,a.row:focus-visible b{text-decoration:underline}a:focus-visible{outline:2px solid #4F8CFF;outline-offset:2px}
.line{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.line b{font-size:15px}.up{color:#3FCF8E;font-weight:700;white-space:nowrap}.flat{color:#98A2B3;font-weight:700}.bad{color:#FF9A8B;font-weight:700}
.what{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
table{width:100%;border-collapse:collapse;margin:10px 0 8px}th,td{text-align:left;padding:8px 6px 8px 0;border-top:1px solid #232B3A;font-weight:400}thead th{border:0;color:#98A2B3;font-size:12.5px}td b{font-size:16px}
h2{font-size:15px;color:#F5F7FA;margin:14px 0 6px}"""


def _page(path, head, desc, body, index=True):
    """No ads: a rule chose these and nobody ran them."""
    e = html.escape
    tab = lambda p, label: f'<a href="{p}"{" aria-current=page" if p == path else ""}>{label}</a>'
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(head)} · Nextfit</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{hub.SITE}{path}">
<meta property="og:title" content="{e(head)}"><meta property="og:description" content="{e(desc)}">{hub.brand_tags(hub.SITE + path, ads=False)}{"" if index else '<meta name="robots" content="noindex, follow">'}
<style>{STYLE}</style></head><body>
<header><a href="{hub.SITE}/"><img src="/brand/logo-dark.png" alt="Nextfit"></a><nav aria-label="Daily five">{tab("/daily", "Today")}{tab("/daily/scorecard", "Scorecard")}</nav></header>
{body}</body></html>"""


def trouble(p):
    """Why not to use a pick any more, or ''."""
    if p["gone"]:
        return "No longer on GitHub"
    if p["copied"]:
        return "Now looks like a fake: don't run it"
    return "Now rated Not worth it" if p["verdict_now"] == "not" else ""


def row(p, right, under):
    e, bad = html.escape, trouble(p)
    inner = (f'<div class="line"><b>{e(p["name"].split("/", 1)[-1])}</b><span class="{"bad" if bad else "up" if right[0] == "+" else "flat"}">{e(bad or right)}</span></div>{under}')
    if p["gone"] or p["verdict_now"] is None:  # its page is gone too
        return f'<li><div class="row">{inner}</div></li>'
    return f'<li><a class="row" href="/p/{e(urllib.parse.quote(p["id"], safe=":/"))}">{inner}</a></li>'


def today_page():
    e, day = html.escape, shown_day()
    picks = listed("p.day=?", (day,)) if day else []
    def under(p):
        age = (date.fromisoformat(p["day"]) - date.fromisoformat(p["created"][:10])).days
        facts = [f'{p["stars"]:,} stars', f'{age} day{"" if age == 1 else "s"} old', *([p["lang"]] if p["lang"] else []), f'Review: {hub.VERDICT_EN[p["verdict"]]}']
        return f'<p class="what">{e(p["what"])}</p><small>{e(" · ".join(facts))}</small>'
    rows = "".join(row(p, f'+{p["pace"]:,} stars a day', under(p)) for p in picks)
    empty = "Nothing new was good enough. Weak days stay empty." if day else "The first picks appear here soon."
    desc = "Up to five open-source projects under a month old that are growing fast, picked every day, with a public record of how each one turned out."
    return _page("/daily", "Five new repos a day", desc,
                 f'<div class="head"><h1>Five new repos a day</h1><small>{(nice(day, True) + ". ") if day else ""}Under a month old and growing fast.</small></div>'
                 + (f"<ol>{rows}</ol>" if rows else f'<p style="margin:0 0 10px">{empty}</p>')
                 + "<p><small>Picked by a rule from growth, licence and a scan of each repo's files. Nobody ran them, and stars can be bought, so look before you install.</small></p>", index=bool(rows))


def scorecard_page():
    s = score()
    first = db().execute("SELECT MIN(day) d FROM picks WHERE role='pick'").fetchone()["d"]
    def cells(m):
        (n, hits), (rn, rhits) = s[m]["pick"], s[m]["random"]
        if not n:
            return f'<td colspan="2"><small>{("First results " + nice(back(first, -m), True)) if first else "No picks yet"}</small></td>'
        return f'<td><b>{round(100 * hits / n)}%</b> <small>{hits} of {n}</small></td><td>{f"{round(100 * rhits / rn)}% <small>{rhits} of {rn}</small>" if rn else "–"}</td>'
    table = ('<table><thead><tr><th>Grew by half or more</th><th>Our picks</th><th>Random new repos</th></tr></thead><tbody>'
             + "".join(f'<tr><th scope="row">After {m} days</th>{cells(m)}</tr>' for m in MARKS) + "</tbody></table>")
    picks = listed("p.day >= ?", (back(today(), LIST_DAYS),))
    def change(p):
        c = round(100 * (p["now"] / p["stars"] - 1))
        return f"{c:+,}%" if c else "0%"
    rows = "".join(row(p, change(p), f'<small>{nice(p["day"])} at {p["stars"]:,} stars' + ("" if p["gone"] else f', {p["now"]:,} now') + "</small>") for p in picks)
    gone = db().execute("SELECT COUNT(*) n FROM picks WHERE role='pick' AND gone IS NOT NULL").fetchone()["n"]
    desc = "How every daily pick turned out after 7, 30 and 90 days, misses included, next to random new repos from the same days."
    return _page("/daily/scorecard", "Daily five scorecard", desc,
                 f'<div class="head"><h1>How the picks turned out</h1><small>Every pick counts, and none is ever removed. Gone from GitHub is a miss ({gone} so far).</small></div>{table}'
                 f'<p><small>The random repos were drawn on the same days from other new projects. Stars measure attention, not quality.</small></p>'
                 + (f"<h2>Picks from the last {LIST_DAYS} days</h2><ol>{rows}</ol>" if rows else ""), index=bool(first))


def api():
    keep = ("day", "place", "id", "name", "url", "what", "lang", "created", "verdict", "stars", "pace", "now", "checked", "gone", "s7", "s30", "s90")
    return {"rule": {"hit": HIT, "marks": MARKS}, "score": {str(m): {role: {"measured": n, "hits": h} for role, (n, h) in v.items()} for m, v in score().items()},
            "picks": [{k: p[k] for k in keep} for p in listed("p.day >= ?", (back(today(), LIST_DAYS),))]}
