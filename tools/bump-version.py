"""Raise the ?v= cache number in every .html page by one, so visitors' browsers load the
newest CSS/JS instead of an old cached copy. Run it after changing anything in assets/js
or assets/css.

Usage (from the website folder):   python tools/bump-version.py
Set a specific number:             python tools/bump-version.py 100
"""
import glob
import os
import re
import sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pages = sorted(glob.glob(os.path.join(root, "*.html")))
pattern = re.compile(r"\?v=(\d+)")

current = 0
for p in pages:
    with open(p, encoding="utf-8") as f:
        current = max([current] + [int(n) for n in pattern.findall(f.read())])

new = int(sys.argv[1]) if len(sys.argv) > 1 else current + 1
changed = 0
for p in pages:
    with open(p, encoding="utf-8", newline="") as f:
        text = f.read()
    updated = pattern.sub(f"?v={new}", text)
    if updated != text:
        with open(p, "w", encoding="utf-8", newline="") as f:
            f.write(updated)
        changed += 1

print(f"?v={current} -> ?v={new} in {changed} page(s)")
