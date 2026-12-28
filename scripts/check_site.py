"""Kiểm tra trang tĩnh trong site/: file được tham chiếu, neo nội bộ và ảnh phần mềm."""

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
EXTERNAL = ("http:", "https:", "tel:", "mailto:", "data:")


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.refs = [], []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name == "id":
                self.ids.append(value)
            elif name in ("href", "src") and value:
                self.refs.append(value)


def check(site: Path = SITE) -> list[str]:
    errors = []
    page = PageParser()
    page.feed((site / "index.html").read_text(encoding="utf-8"))

    for dup in sorted({i for i in page.ids if page.ids.count(i) > 1}):
        errors.append(f"index.html: id trùng '{dup}'")

    for ref in page.refs:
        if ref.startswith("#"):
            if ref[1:] not in page.ids:
                errors.append(f"index.html: không có mục '{ref}'")
        elif not ref.startswith(EXTERNAL) and not (site / ref).is_file():
            errors.append(f"index.html: thiếu file '{ref}'")

    css = (site / "css/style.css").read_text(encoding="utf-8")
    for ref in re.findall(r"url\([\"']?([^\"')]+)", css):
        if not ref.startswith((*EXTERNAL, "#")) and not (site / "css" / ref).is_file():
            errors.append(f"style.css: thiếu file '{ref}'")

    products = (site / "js/products.js").read_text(encoding="utf-8")
    images = set(re.findall(r'image: "([^"]+)"', products))
    for ref in sorted(images):
        if not (site / ref).is_file():
            errors.append(f"products.js: thiếu ảnh '{ref}'")

    used = images | {r for r in page.refs if r.startswith("img/")}
    for path in sorted((site / "img").iterdir()):
        if f"img/{path.name}" not in used:
            errors.append(f"img/{path.name}: ảnh không được dùng")
    return errors


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    problems = check()
    print("\n".join(problems) if problems else "Trang hợp lệ.")
    sys.exit(bool(problems))
