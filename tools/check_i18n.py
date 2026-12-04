#!/usr/bin/env python3
"""Check that src/i18n/{kk,ru,en}.json are valid UTF-8 JSON with identical keys,
no empty values, and that every data-i18n key used in the HTML exists."""
import json
import re
import sys
from pathlib import Path

from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parent.parent


class FallbackText(HTMLParser):
    """Collects (key, text) for elements with data-i18n and (key, value) for data-i18n-attr."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []      # [key or None, collected text]
        self.found = []
        self.attrs = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for pair in (a.get("data-i18n-attr") or "").split(";"):
            if ":" in pair:
                attr, key = pair.split(":", 1)
                if a.get(attr) is not None:
                    self.attrs.append((key, a[attr]))
        if tag in ("meta", "link", "input", "br", "img"):
            return
        self.stack.append([a.get("data-i18n"), ""])

    def handle_endtag(self, tag):
        if self.stack:
            key, text = self.stack.pop()
            if key:
                self.found.append((key, text))
            if self.stack:
                self.stack[-1][1] += text

    def handle_data(self, data):
        if self.stack:
            self.stack[-1][1] += data
SRC = ROOT / "src"
LANGS = ["kk", "ru", "en"]


def main() -> int:
    errors = []
    dicts = {}
    for code in LANGS:
        path = SRC / "i18n" / f"{code}.json"
        try:
            dicts[code] = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError) as exc:
            errors.append(f"{path}: {exc}")
    if errors:
        print("\n".join(errors))
        return 1

    base = set(dicts["en"])
    for code, d in dicts.items():
        missing, extra = base - set(d), set(d) - base
        if missing:
            errors.append(f"{code}: missing keys {sorted(missing)}")
        if extra:
            errors.append(f"{code}: extra keys {sorted(extra)}")
        empty = [k for k, v in d.items() if not str(v).strip()]
        if empty:
            errors.append(f"{code}: empty values {empty}")

    used = set()
    for html in SRC.glob("*.html"):
        text = html.read_text(encoding="utf-8")
        used |= set(re.findall(r'data-i18n="([^"]+)"', text))
        for attr in re.findall(r'data-i18n-attr="([^"]+)"', text):
            used |= {pair.split(":")[1] for pair in attr.split(";") if ":" in pair}
    unknown = used - base
    if unknown:
        errors.append(f"HTML uses keys not in dictionaries: {sorted(unknown)}")

    # The English text built into the HTML (no-JS fallback) must match en.json.
    for html in SRC.glob("*.html"):
        collector = FallbackText()
        collector.feed(html.read_text(encoding="utf-8"))
        for key, text in collector.found:
            expected = dicts["en"].get(key)
            if expected is not None and " ".join(text.split()) != " ".join(expected.split()):
                errors.append(f"{html.name}: fallback for '{key}' differs from en.json")
        for key, attr_value in collector.attrs:
            expected = dicts["en"].get(key)
            if expected is not None and attr_value != expected:
                errors.append(f"{html.name}: attribute fallback for '{key}' differs from en.json")

    if errors:
        print("\n".join(errors))
        return 1
    print(f"OK: {len(base)} keys in {', '.join(LANGS)}; {len(used)} keys used in HTML")
    return 0


if __name__ == "__main__":
    sys.exit(main())
