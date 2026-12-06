# Makes smaller copies (name-640.webp, name-960.webp, name-1280.webp) of the photos that
# display at part width, and records them in src/content/imageVariants.json for srcset.
# The hero and full-width banners are left out: they're cropped to fill tall phone
# screens, so phones need close to the full-size file anyway.
# Run from anywhere: python scripts/responsive-images.py
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public" / "images"
ORIGINALS = ROOT / "source-images" / "images"
MANIFEST = ROOT / "src" / "content" / "imageVariants.json"

PHOTOS = [
    "External",
    "Fireplace",
    "Wedding1",
    "Wedding2",
    "ChristmasinJuly1",
    "ChristmasinJuly2",
    "ChristmasinJuly4",
    "ValentinesFireplace",
]
WIDTHS = [640, 960, 1280]
QUALITY = 76
# Matches how hard the full-size file was compressed; at 76 its copies outweigh it.
QUALITY_FOR = {"External": 58}

manifest = {}
for name in PHOTOS:
    full = Image.open(PUBLIC / f"{name}.webp")
    source = next(ORIGINALS.glob(f"{name}.*"))
    im = Image.open(source)
    im.load()
    im = im.convert("RGB")
    made = []
    for width in WIDTHS:
        if width >= full.width:
            continue
        height = round(im.height * width / im.width)
        dest = PUBLIC / f"{name}-{width}.webp"
        im.resize((width, height), Image.LANCZOS).save(dest, "WEBP", quality=QUALITY_FOR.get(name, QUALITY), method=6)
        made.append(width)
        print(f"{dest.name}: {dest.stat().st_size // 1024} KB")
    manifest[f"/images/{name}.webp"] = {"width": full.width, "variants": made}

MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print("wrote", MANIFEST.relative_to(ROOT))
