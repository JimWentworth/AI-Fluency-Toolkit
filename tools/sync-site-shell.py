"""Synchronize the static site shell, or audit its consistency.
Run from any directory: python tools/sync-site-shell.py --check
Run with --write to regenerate headers and footers on standard HTML pages.
The static shell is intentional: navigation is available without JavaScript.
"""
import argparse
import html
import json
import posixpath
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = json.loads((ROOT / "data/site-shell.json").read_text(encoding="utf-8"))
EXCEPTIONS = {item["path"] for item in SPEC["exceptions"]}
HEADER = re.compile(r'<header class="site-head">[\s\S]*?</header>')
FOOTER = re.compile(r'<footer>[\s\S]*?</footer>')
STYLESHEET = re.compile(r'<link\s+rel="stylesheet"\s+href="([^"]+)">')

def href(page, dest):
    return html.escape(posixpath.relpath(dest, posixpath.dirname(page) or "."), quote=True)

def link(page, item):
    return f'<a href="{href(page, item["path"])}">{html.escape(item["label"])}</a>'

def active_destination(page):
    if page.startswith("starter-kit/"):
        return "starter-kit/index.html"
    if page.startswith(("tasks/", "canvas-cartridges/")):
        return "tasks/index.html"
    if page.startswith(("knowledge-library/", "evidence/")):
        return "knowledge-library/index.html"
    if page.startswith("prompt-library/"):
        return "prompt-library/index.html"
    if page.startswith("downloads/"):
        return "downloads/index.html"
    return "index.html"

def nav_link(page, item):
    current = ""
    if item["path"] == active_destination(page):
        current = ' aria-current="page"' if item["path"] == page else ' aria-current="location"'
    return f'<a href="{href(page, item["path"])}"{current}>{html.escape(item["label"])}</a>'

def render_header(page):
    home = href(page, SPEC["home"])
    brand = html.escape(SPEC["site_title"])
    nav = "".join(nav_link(page, item) for item in SPEC["navigation"])
    return f'<header class="site-head"><div class="shell mast"><a class="brand" href="{home}">{brand}</a><nav aria-label="Main navigation">{nav}</nav></div></header>'

def render_footer(page):
    notice = html.escape(SPEC["footer"].get("home_notice", SPEC["footer"]["notice"]) if page == SPEC["home"] else SPEC["footer"]["notice"])
    links = "".join(link(page, item) for item in SPEC["footer"]["links"])
    return f'<footer><div class="shell"><p>{notice}</p>{links}</div></footer>'

def main():
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--write", action="store_true")
    args = parser.parse_args()
    failures = []
    checked = 0
    for path in sorted(ROOT.rglob("*.html")):
        page = path.relative_to(ROOT).as_posix()
        if page in EXCEPTIONS or any(part.startswith(".") for part in path.relative_to(ROOT).parts):
            continue
        text = path.read_text(encoding="utf-8")
        checked += 1
        if len(HEADER.findall(text)) != 1 or len(FOOTER.findall(text)) != 1:
            failures.append(f"{page}: missing or ambiguous site shell; adapt manually")
            continue
        css = STYLESHEET.findall(text)
        if href(page, SPEC["stylesheet"]) not in css:
            failures.append(f"{page}: missing shared stylesheet; adapt manually")
            continue
        revised = HEADER.sub(lambda _: render_header(page), text, count=1)
        revised = FOOTER.sub(lambda _: render_footer(page), revised, count=1)
        if revised != text:
            if args.write:
                path.write_text(revised, encoding="utf-8")
            else:
                failures.append(f"{page}: navigation or footer differs from canonical shell")
    for failure in failures:
        print(failure)
    print(f"{checked} standard pages checked; {len(failures)} unresolved differences")
    return bool(failures)

if __name__ == "__main__":
    raise SystemExit(main())
