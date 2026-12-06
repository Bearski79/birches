# Converts JPG/PNG files in public/images and public/logos to resized WebP, moves the
# originals to source-images/, and points src/ references at the .webp files.
# Run from anywhere: python scripts/optimize-images.py
import json
import re
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
ORIGINALS = ROOT / "source-images"

RULES = [
    ("images/sketches", 1300, 82),
    ("images/tracings", 520, 70),
    ("images", 1920, 76),
    ("logos", 720, 90),
]

# WebP keeps transparency lossless unless told otherwise; the faint tracings don't need it.
ALPHA_QUALITY = {"images/tracings": 60}

def rule_for(rel: str):
    for prefix, edge, quality in RULES:
        if rel.startswith(prefix + "/") and rel.count("/") == prefix.count("/") + 1:
            return edge, quality
    return None


sizes = {}
for src in sorted(PUBLIC.rglob("*")):
    if src.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        continue
    rel = src.relative_to(PUBLIC).as_posix()
    if rel.startswith("favicon"):
        continue
    rule = rule_for(rel)
    if not rule:
        continue
    edge, quality = rule
    im = Image.open(src)
    im.load()
    has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
    im = im.convert("RGBA" if has_alpha else "RGB")
    scale = min(1.0, edge / max(im.size))
    if scale < 1.0:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    dest = src.with_suffix(".webp")
    alpha_quality = ALPHA_QUALITY.get(rel.rsplit("/", 1)[0], 100)
    im.save(dest, "WEBP", quality=quality, alpha_quality=alpha_quality, method=6)
    sizes["/" + dest.relative_to(PUBLIC).as_posix()] = im.size
    before = src.stat().st_size // 1024
    after = dest.stat().st_size // 1024
    print(f"{rel}: {before} KB -> {after} KB {im.size}")

    target = ORIGINALS / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(src), str(target))

pattern = re.compile(r"(/(?:images|logos)/[^\"')]+?)\.(?:jpe?g|png)")
for path in list((ROOT / "src").rglob("*.tsx")) + [ROOT / "src" / "styles.css"]:
    text = path.read_text(encoding="utf-8")
    new = pattern.sub(lambda m: m.group(1) + ".webp", text)
    if new != text:
        path.write_text(new, encoding="utf-8")
        print("updated", path.relative_to(ROOT))

print(json.dumps(sizes, indent=1))
