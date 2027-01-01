"""Checks the portfolio before it goes live. Needs only Python 3.

    python tools/check_site.py

Fails when:
  - a linked image, PDF, stylesheet or script does not exist (upper and lower case count,
    because GitHub Pages treats Ac.jpeg and ac.jpeg as different files)
  - a text exists in one language only
  - an id is used twice, or a link points to a section that does not exist
  - a project card has no entry in PROJECT_DETAILS, or the other way round
  - index.html and 404.html ask for different versions of style.css
"""
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
VOID = {"area", "br", "col", "hr", "img", "input", "link", "meta", "source", "wbr"}
errors = []


class Page(HTMLParser):
    def __init__(self, name):
        super().__init__()
        self.name = name
        self.refs, self.ids, self.anchors = [], [], []
        self.cards, self.opens = [], []
        self.stack = [Counter()]  # languages seen among the children of each open element
        self.feed((ROOT / name).read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag != "html" and a.get("lang") in ("en", "id"):
            self.stack[-1][a["lang"]] += 1
        if a.get("id"):
            self.ids.append(a["id"])
        for key in ("src", "href"):
            value = a.get(key)
            if not value:
                continue
            if value.startswith("#"):
                self.anchors.append(value[1:])
            elif not re.match(r"[a-z]+:|//", value):
                self.refs.append(value)
        if "data-key" in a:
            self.cards.append(a["data-key"])
        if "data-open" in a:
            self.opens.append(a["data-open"])
        if tag not in VOID and not self.get_starttag_text().endswith("/>"):
            self.stack.append(Counter())

    def handle_endtag(self, tag):
        if tag in VOID or len(self.stack) == 1:
            return
        seen = self.stack.pop()
        if seen["en"] != seen["id"]:
            line = self.getpos()[0]
            errors.append(f"{self.name}:{line}: text in one language only (en {seen['en']}, id {seen['id']})")


def exists(ref):
    """Like a web server on Linux: every part of the path must match exactly."""
    path = unquote(ref.split("?")[0].split("#")[0])
    path = path.removeprefix("/portfolio/")
    here = ROOT
    for part in filter(None, path.split("/")):
        if not here.is_dir() or part not in {p.name for p in here.iterdir()}:
            return False
        here = here / part
    return True


index, lost = Page("index.html"), Page("404.html")
script = (ROOT / "script.js").read_text(encoding="utf-8")

for page in (index, lost):
    for ref in page.refs:
        if not exists(ref):
            errors.append(f"{page.name}: file not found: {ref}")
    for name, n in Counter(page.ids).items():
        if n > 1:
            errors.append(f"{page.name}: id used {n} times: {name}")
    for anchor in set(page.anchors) - set(page.ids):
        errors.append(f"{page.name}: link to a missing section: #{anchor}")

for ref in re.findall(r'"([^"\s][^"]*\.(?:jpe?g|png|svg|pdf))"', script):
    if not exists(ref):
        errors.append(f"script.js: file not found: {ref}")

block = re.search(r"const PROJECT_DETAILS = \{(.*?)\n\};", script, re.S)
details = set(re.findall(r"^  (\w+):\s*\{", block.group(1), re.M)) if block else set()
for key in set(index.cards) ^ details:
    errors.append(f"project '{key}' is only in " + ("index.html" if key in index.cards else "script.js"))
for key in set(index.opens) - set(index.cards):
    errors.append(f"index.html: button opens an unknown project: {key}")

styles = {r for p in (index, lost) for r in (x.rsplit("/", 1)[-1] for x in p.refs) if r.startswith("style.css")}
if len(styles) > 1:
    errors.append("index.html and 404.html use different stylesheet versions: " + ", ".join(sorted(styles)))

if errors:
    print("\n".join(errors))
    sys.exit(f"\n{len(errors)} problem(s) found")
print(f"OK: {len(index.refs) + len(lost.refs)} files linked, {len(index.cards)} projects, both languages complete")
