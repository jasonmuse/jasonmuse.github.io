"""Fail if an HTML page points at a local file or page that doesn't exist.

Checks href/src/poster on every .html in the repo (external, mailto:, tel:,
data: and #fragment-only links are skipped). Root-absolute links ("/x") resolve
from the repo root, like the live site. Run from the repo root.
"""
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path.cwd()
ATTRS = {"href", "src", "poster"}
SKIP = ("http:", "https:", "//", "mailto:", "tel:", "data:", "javascript:", "sms:", "blob:")


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.found = []

    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ATTRS and v:
                self.found.append((self.getpos()[0], v.strip()))


def exists(target: Path) -> bool:
    return target.is_file() or (target.is_dir() and (target / "index.html").is_file())


bad = []
pages = sorted(p for p in ROOT.rglob("*.html") if ".git" not in p.parts and "node_modules" not in p.parts)
for page in pages:
    parser = Links()
    parser.feed(page.read_text(encoding="utf-8", errors="replace"))
    for line, link in parser.found:
        if link.startswith("#") or link.lower().startswith(SKIP) or "{{" in link or "${" in link:
            continue
        path = unquote(urlsplit(link).path)
        if not path:
            continue
        target = ROOT / path.lstrip("/") if path.startswith("/") else page.parent / path
        if not exists(target.resolve()):
            bad.append(f"{page.relative_to(ROOT)}:{line}: {link}")

print(f"checked {len(pages)} pages")
if bad:
    print("Broken local links:")
    print("\n".join(bad))
    sys.exit(1)
