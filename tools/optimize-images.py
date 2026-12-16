"""Make compressed .webp copies of every image the site references, and point the data files at them.
Originals are left untouched.

Usage (from the website folder):   python tools/optimize-images.py
Needs Pillow:                       pip install pillow
"""
import os, re, sys, glob
from PIL import Image, ImageOps

root = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
data_files = glob.glob("assets/js/data/*.js")
all_imgs = [p.replace("\\", "/") for p in glob.glob("assets/img/**/*", recursive=True)
            if p.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".gif"))]

def resolve(ref):
    if os.path.isfile(ref):
        return ref
    d, base = os.path.split(ref)
    stem = os.path.splitext(base)[0].lower()
    same = [p for p in all_imgs if os.path.dirname(p) == d and os.path.splitext(os.path.basename(p))[0].lower() == stem]
    anyd = [p for p in all_imgs if os.path.splitext(os.path.basename(p))[0].lower() == stem]
    c = same or anyd
    return c[0] if c else None

def max_side(src):
    if "/logos/" in src: return 320
    if "profile" in src: return 900
    return 1600

before = after = 0
for f in data_files:
    s = open(f, encoding="utf-8").read()
    refs = sorted(set(re.findall(r'"(assets/img/[^"]+\.(?:png|jpe?g|gif))"', s)))
    for ref in refs:
        src = resolve(ref)
        if not src:
            print("MISSING", ref); continue
        out = os.path.splitext(src)[0] + ".webp"
        if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(src):
            im = ImageOps.exif_transpose(Image.open(src))
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
            m = max_side(src)
            if max(im.size) > m:
                im.thumbnail((m, m), Image.LANCZOS)
            im.save(out, "WEBP", quality=80, method=6)
        before += os.path.getsize(src); after += os.path.getsize(out)
        s = s.replace(f'"{ref}"', f'"{out}"')
        print(f"{ref} -> {out}  {os.path.getsize(src)//1024}KB -> {os.path.getsize(out)//1024}KB")
    open(f, "w", encoding="utf-8").write(s)
print(f"TOTAL {before/1e6:.1f}MB -> {after/1e6:.1f}MB")
