"""Build the Fairy Mischief journal and roll table JSON (src/packs) and a Markdown reading copy.

Usage: python3 tools/fairy-mischief/build.py <repo root> [markdown output path]
"""
import hashlib, html, json, os, re, sys

sys.path.insert(0, os.path.dirname(__file__))
from content import TITLE, TABLE_NAME, INTRO, ENCOUNTERS  # noqa: E402

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
MD_OUT = sys.argv[2] if len(sys.argv) > 2 else None
MODULE = "bramblewick-hooks"
JPACK, TPACK = "bramblewick-encounters", "bramblewick-tables"
ALNUM = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
STATS = {"coreVersion": "14.369", "systemId": "crucible", "systemVersion": "0.11.3",
         "createdTime": 1796083200000, "modifiedTime": 1796083200000, "lastModifiedBy": None,
         "compendiumSource": None, "duplicateSource": None, "exportSource": None}
ICON = "icons/svg/d20-grey.svg"
PAGE_ICON = "icons/svg/book.svg"


def fid(seed):
    """Stable 16-character Foundry id."""
    n = int(hashlib.sha256(("fairy-mischief:" + seed).encode()).hexdigest(), 16)
    out = ""
    for _ in range(16):
        n, r = divmod(n, len(ALNUM))
        out += ALNUM[r]
    return out


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)
    return s.replace("\n", "<br>")


def block_html(b):
    if isinstance(b, str):
        return f"<p>{inline(b)}</p>"
    kind, items = b
    if kind == "p":
        return f"<p>{inline(items)}</p>"
    if kind == "h":
        return f"<h2>{inline(items)}</h2>"
    tag = "ol" if kind == "ol" else "ul"
    return f"<{tag}>" + "".join(f"<li>{inline(i)}</li>" for i in items) + f"</{tag}>"


def block_md(b):
    if isinstance(b, str):
        return b
    kind, items = b
    if kind == "p":
        return items
    if kind == "h":
        return f"### {items}"
    return "\n".join((f"{n}. " if kind == "ol" else "- ") + i for n, i in enumerate(items, 1))


def encounter_html(e):
    parts = [f"<p><strong>Where:</strong> {inline(e['where'])}</p>", "<h2>Read aloud</h2>"]
    parts += [f"<blockquote><p>{inline(p)}</p></blockquote>" for p in e["read"]]
    parts.append("<h2>Dialogue</h2><ul>")
    parts += [f"<li><strong>{inline(who)}:</strong> “{inline(line)}”</li>" for who, line in e["dialogue"]]
    parts.append("</ul><h2>Running it</h2>")
    parts += [block_html(b) for b in e["running"]]
    if e.get("hooks"):
        parts.append("<h2>If these heroes are there</h2><ul>")
        parts += [f"<li>{inline(h)}</li>" for h in e["hooks"]]
        parts.append("</ul>")
    return "".join(parts)


def encounter_md(n, e):
    out = [f"## {n}. {e['title']}", f"**Where:** {e['where']}", "**Read aloud**"]
    out += ["> " + p.replace("\n", "  \n> ") for p in e["read"]]
    out.append("**Dialogue**")
    out.append("\n".join(f"- **{who}:** “{line}”" for who, line in e["dialogue"]))
    out.append("**Running it**")
    out += [block_md(b) for b in e["running"]]
    if e.get("hooks"):
        out.append("**If these heroes are there**")
        out.append("\n".join(f"- {h}" for h in e["hooks"]))
    return "\n\n".join(out)


def page(jid, pid, name, content, sort):
    return {"_id": pid, "_key": f"!journal.pages!{jid}.{pid}", "name": name, "type": "text",
            "title": {"show": True, "level": 1}, "text": {"format": 1, "content": content},
            "image": {}, "video": {"controls": True, "volume": 0.5}, "src": None, "system": {},
            "sort": sort, "ownership": {"default": -1}, "flags": {}, "_stats": STATS}


def main():
    jid, tid = fid("journal"), fid("table")
    intro_pid = fid("page:intro")
    pages = [page(jid, intro_pid, INTRO["name"], "".join(block_html(b) for b in INTRO["sections"]), 0)]
    results = []
    for n, e in enumerate(ENCOUNTERS, 1):
        pid = fid(f"page:{e['title']}")
        name = f"{n}. {e['title']}"
        pages.append(page(jid, pid, name, encounter_html(e), n * 100000))
        rid = fid(f"result:{e['title']}")
        results.append({"_id": rid, "_key": f"!tables.results!{tid}.{rid}", "type": "document",
                        "name": e["title"], "img": PAGE_ICON, "description": "",
                        "documentUuid": f"Compendium.{MODULE}.{JPACK}.JournalEntry.{jid}.JournalEntryPage.{pid}",
                        "weight": 1, "range": [n, n], "drawn": False, "flags": {}, "_stats": STATS})

    journal = {"_id": jid, "_key": f"!journal!{jid}", "name": TITLE, "pages": pages, "folder": None,
               "categories": [], "sort": 0, "ownership": {"default": 0}, "flags": {}, "_stats": STATS}
    table = {"_id": tid, "_key": f"!tables!{tid}", "name": TABLE_NAME, "img": ICON,
             "description": f"<p>Non-combat fairy encounters. Each result opens its page in the <em>{TITLE}</em> journal. Point one slot of a region's encounter table at this table.</p>",
             "results": results, "formula": "1d20", "replacement": True, "displayRoll": True,
             "folder": None, "sort": 0, "ownership": {"default": 0}, "flags": {}, "_stats": STATS}

    for pack, doc, slug in ((JPACK, journal, "fairy-mischief-random-encounters"), (TPACK, table, "fairy-mischief-d20")):
        d = os.path.join(ROOT, "src", "packs", pack)
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, f"{slug}_{doc['_id']}.json"), "w") as f:
            json.dump(doc, f, indent=2, ensure_ascii=False)
            f.write("\n")
        print("wrote", pack, doc["name"], len(doc.get("pages", doc.get("results", []))))

    if MD_OUT:
        md = [f"# {TITLE}", f"## {INTRO['name']}"]
        md += [block_md(b) for b in INTRO["sections"]]
        md.append("## The d20 table\n\n" + "\n".join(f"{n}. {e['title']}" for n, e in enumerate(ENCOUNTERS, 1)))
        md += [encounter_md(n, e) for n, e in enumerate(ENCOUNTERS, 1)]
        with open(MD_OUT, "w") as f:
            f.write("\n\n".join(md) + "\n")
        print("wrote", MD_OUT)


main()
