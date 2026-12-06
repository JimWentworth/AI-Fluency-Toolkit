"""Keep the development dashboard page index complete and synchronized.

Update data/page-index.json with an accurate title, intended purpose and type
for every new or changed HTML page. Run --check for coverage and markup
consistency, or --write to regenerate the static table from the inventory.
No network access or third-party packages required.
"""
import argparse
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
START = "<!-- PAGE INDEX START -->"
END = "<!-- PAGE INDEX END -->"

def render(pages):
    esc = html.escape
    return "\n".join(
        f'<tr><th scope="row"><a href="{esc(p["path"])}">{esc(p["title"])}</a>'
        f'<span class="page-path">{esc(p["path"])}</span></th><td>{esc(p["purpose"])}</td>'
        f'<td class="meta">{esc(p["type"])}</td></tr>'
        for p in pages
    )

def main():
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--write", action="store_true")
    args = parser.parse_args()
    data = json.loads((ROOT / "data/page-index.json").read_text(encoding="utf-8"))
    pages = data["pages"]
    actual = {p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*.html")
              if not any(part.startswith(".") for part in p.relative_to(ROOT).parts)}
    listed = [p["path"] for p in pages]
    if len(listed) != len(set(listed)):
        raise SystemExit("Duplicate page paths")
    if set(listed) != actual:
        raise SystemExit(f"Missing: {sorted(actual-set(listed))}; stale: {sorted(set(listed)-actual)}")
    if any(not all(isinstance(p.get(k), str) and p[k].strip() for k in ("title", "purpose", "type")) for p in pages):
        raise SystemExit("Incomplete page metadata")
    path = ROOT / "development.html"
    before = path.read_text(encoding="utf-8")
    pattern = re.escape(START) + r"[\s\S]*?" + re.escape(END)
    if len(re.findall(pattern, before)) != 1:
        raise SystemExit("Page index markers missing or ambiguous")
    after = re.sub(pattern, lambda _: START+"\n"+render(pages)+"\n"+END, before)
    after = re.sub(r'\d+ pages · Inventory reviewed \d{4}-\d{2}-\d{2}', f'{len(pages)} pages · Inventory reviewed {data["updated"]}', after, count=1)
    if args.write:
        path.write_text(after, encoding="utf-8")
    elif before != after:
        raise SystemExit("Dashboard index out of sync; run --write")
    print(f"{len(pages)} HTML pages accounted for; index synchronized")

if __name__ == "__main__":
    main()
