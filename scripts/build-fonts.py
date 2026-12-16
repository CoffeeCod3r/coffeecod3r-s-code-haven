"""Scala podzbiory latin + latin-ext z paczek @fontsource w jeden mały woff2 (polskie znaki + typografia).
Uruchom: python scripts/build-fonts.py  (wymaga: pip install fonttools brotli)"""
from fontTools.merge import Merger
from fontTools.subset import Subsetter, Options
from fontTools.ttLib import TTFont
import os

FS = "node_modules/@fontsource"
OUT = "src/assets/fonts"
OG_FONTS = {"inter-400", "inter-600", "fraunces-600", "jetbrains-mono-400"}
FACES = {
    "inter-400": ("inter", "inter-{s}-400-normal"),
    "inter-600": ("inter", "inter-{s}-600-normal"),
    "fraunces-600": ("fraunces", "fraunces-{s}-600-normal"),
    "fraunces-400-italic": ("fraunces", "fraunces-{s}-400-italic"),
    "jetbrains-mono-400": ("jetbrains-mono", "jetbrains-mono-{s}-400-normal"),
    "jetbrains-mono-600": ("jetbrains-mono", "jetbrains-mono-{s}-600-normal"),
}
UNICODES = (
    list(range(0x20, 0x7F)) + list(range(0xA0, 0x100))
    + [0x104,0x105,0x106,0x107,0x118,0x119,0x141,0x142,0x143,0x144,0x15A,0x15B,0x179,0x17A,0x17B,0x17C,0x131,0x152,0x153]
    + [0x2013,0x2014,0x2018,0x2019,0x201A,0x201C,0x201D,0x201E,0x2022,0x2026,0x2192,0x2190,0x2191,0x2193,0x20AC,0x2212,0x2713,0x221E,0x2615,0xFEFF]
)
os.makedirs(OUT, exist_ok=True)
for name, (pkg, pat) in FACES.items():
    paths = [f"{FS}/{pkg}/files/{pat.format(s=s)}.woff2" for s in ("latin", "latin-ext")]
    fonts = [TTFont(p) for p in paths]
    merged = Merger().merge(paths) if len(paths) > 1 else fonts[0]
    opts = Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]; opts.notdef_outline = True
    sub = Subsetter(opts); sub.populate(unicodes=UNICODES); sub.subset(merged)
    merged.flavor = "woff2"
    out = f"{OUT}/{name}.woff2"; merged.save(out)
    print(name, os.path.getsize(out))
    if name in OG_FONTS:  # TTF dla generatora obrazów OG (satori nie czyta woff2)
        merged.flavor = None
        os.makedirs("src/assets/og-fonts", exist_ok=True)
        merged.save(f"src/assets/og-fonts/{name}.ttf")
