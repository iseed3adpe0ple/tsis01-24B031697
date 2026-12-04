#!/usr/bin/env python3
"""Check that src/i18n/{kk,ru,en}.json are valid UTF-8 JSON with identical keys,
no empty values, and that every data-i18n key used in the HTML exists."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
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

    if errors:
        print("\n".join(errors))
        return 1
    print(f"OK: {len(base)} keys in {', '.join(LANGS)}; {len(used)} keys used in HTML")
    return 0


if __name__ == "__main__":
    sys.exit(main())
