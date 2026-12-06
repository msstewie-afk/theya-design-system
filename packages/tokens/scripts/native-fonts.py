#!/usr/bin/env python3
"""
Static TTF fonts for native apps (React Native, iOS, Android).

The web gets variable woff2 files (fonts/<family>/*.woff2). Native apps need
one static .ttf per weight and style: React Native on Android picks a font by
file name and cannot set a variable axis. This script downloads each family
from google/fonts (OFL), pins every axis, subsets to Latin + Cyrillic (with
all OpenType features, so Bulgarian `locl` forms stay), names each file by
its role and writes fonts/native/manifest.json.

Naming rule, so one `fontFamily` works on both platforms: the file name is
the PostScript name (Android reads the file name, iOS the PostScript name).
usWeightClass is the role (Regular 400, Medium 500, ...), not the axis value:
Geologica's Regular is drawn at wght 275 but is still "Regular".

Not part of the build (needs network and fontTools). Run it when a family or
weight changes and commit the result:

    pip install fonttools brotli
    python3 scripts/native-fonts.py
"""
import io
import json
import shutil
import sys
import urllib.request
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "fonts" / "native"
GF = "https://raw.githubusercontent.com/google/fonts/main/ofl"

ROLES = {200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium",
         600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black"}

# family → GF folder, files, and weights: {role weight: axis value}.
# Only the families product themes use for UI text and headings; landing-only
# display faces stay web-only.
NOMINAL = {w: w for w in (400, 500, 600, 700)}
FAMILIES = [
    # Theya's default. Its weight tokens sit 125 under nominal (regular 275).
    {"family": "Geologica", "dir": "geologica", "normal": "Geologica[CRSV,SHRP,slnt,wght].ttf",
     "weights": {200: 100, 300: 175, 400: 275, 500: 375, 600: 475, 700: 575, 800: 675, 900: 775}},
    {"family": "Commissioner", "dir": "commissioner", "normal": "Commissioner[FLAR,VOLM,slnt,wght].ttf", "weights": NOMINAL},
    {"family": "Manrope", "dir": "manrope", "normal": "Manrope[wght].ttf", "weights": NOMINAL},
    {"family": "Onest", "dir": "onest", "normal": "Onest[wght].ttf", "weights": NOMINAL},
    {"family": "Schibsted Grotesk", "dir": "schibstedgrotesk", "normal": "SchibstedGrotesk[wght].ttf",
     "italic": "SchibstedGrotesk-Italic[wght].ttf", "weights": NOMINAL, "italicWeights": {400: 400, 700: 700},
     # No Cyrillic in this family: the web falls back to Manrope (Maria 06.12), so should apps.
     "cyrillicFallback": "Manrope"},
    {"family": "Playfair Display", "dir": "playfairdisplay", "normal": "PlayfairDisplay[wght].ttf",
     "italic": "PlayfairDisplay-Italic[wght].ttf", "weights": NOMINAL, "italicWeights": {400: 400}},
    # Static upstream: taken as is.
    {"family": "Bona Nova", "dir": "bonanova",
     "static": {(400, "normal"): "BonaNova-Regular.ttf", (400, "italic"): "BonaNova-Italic.ttf", (700, "normal"): "BonaNova-Bold.ttf"}},
]

# Latin, Latin Extended, Cyrillic, Cyrillic Extended, punctuation, currency, arrows, math.
RANGES = [(0x0000, 0x036F), (0x0400, 0x052F), (0x1C80, 0x1C8F), (0x1D00, 0x1DBF), (0x1E00, 0x1EFF),
          (0x2000, 0x206F), (0x20A0, 0x20CF), (0x2100, 0x214F), (0x2190, 0x21FF), (0x2200, 0x22FF),
          (0x2C60, 0x2C7F), (0x2DE0, 0x2DFF), (0xA640, 0xA69F), (0xA720, 0xA7FF), (0xFB00, 0xFB06),
          (0xFE2E, 0xFE2F), (0xFEFF, 0xFEFF), (0xFFFD, 0xFFFD)]


def fetch(url: str) -> bytes:
    with urllib.request.urlopen(url, timeout=60) as r:
        return r.read()


def set_names(font: TTFont, family: str, weight: int, italic: bool) -> str:
    role = ROLES[weight]
    style = (role if role != "Regular" else "") + ("Italic" if italic else "")
    style = style or "Regular"
    ps = f"{family.replace(' ', '')}-{style}"
    ribbi = weight in (400, 700)
    name = font["name"]
    # Drop every old name (variable-font instance names, STAT labels) except
    # copyright, version, trademark, manufacturer, designer, licence ones.
    keep = {0, 5, 7, 8, 9, 11, 12, 13, 14}
    name.names = [n for n in name.names if n.nameID in keep]
    typo_sub = (f"{role} Italic" if role != "Regular" else "Italic") if italic else role
    legacy_family = family if ribbi else f"{family} {role}"
    legacy_sub = ("Bold " if weight == 700 else "") + ("Italic" if italic else "")
    legacy_sub = legacy_sub.strip() or "Regular"
    full = f"{family} {style}" if style != "Regular" else f"{family} Regular"
    for nid, value in ((1, legacy_family), (2, legacy_sub), (3, f"{ps};theya-native"), (4, full),
                       (6, ps), (16, family), (17, typo_sub)):
        name.setName(value, nid, 3, 1, 0x409)
    os2 = font["OS/2"]
    os2.usWeightClass = weight
    # fsSelection: italic 0, bold 5, regular 6, use-typo-metrics 7 kept.
    sel = os2.fsSelection & ~0b1100001
    if italic:
        sel |= 1
    if weight == 700:
        sel |= 1 << 5
    if not italic and weight != 700:
        sel |= 1 << 6
    os2.fsSelection = sel
    head = font["head"]
    head.macStyle = (1 if weight == 700 else 0) | (2 if italic else 0)
    if "post" in font:
        font["post"].italicAngle = font["post"].italicAngle if italic else 0
    return ps


def subset_font(font: TTFont) -> None:
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.name_languages = ["*"]
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.hinting = False
    opts.drop_tables += ["STAT", "DSIG"]
    s = subset.Subsetter(opts)
    s.populate(unicodes=[u for a, b in RANGES for u in range(a, b + 1)])
    s.subset(font)


def main() -> int:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    manifest = {"$description": "Static TTF fonts for native apps. Use `postScriptName` as fontFamily in React Native (it is also the file name). `axisWeight` is the weight the web uses; `weight` is the role. Generated by scripts/native-fonts.py.", "families": {}}
    for spec in FAMILIES:
        family, folder = spec["family"], OUT / spec["dir"]
        folder.mkdir()
        (folder / "OFL.txt").write_bytes(fetch(f"{GF}/{spec['dir']}/OFL.txt"))
        faces = []
        jobs = []
        if "static" in spec:
            for (w, st), fn in spec["static"].items():
                jobs.append((w, st == "italic", fn, None))
        else:
            for w, axis in spec["weights"].items():
                jobs.append((w, False, spec["normal"], axis))
            for w, axis in spec.get("italicWeights", {}).items():
                jobs.append((w, True, spec["italic"], axis))
        cache = {}
        for w, italic, fn, axis in jobs:
            if fn not in cache:
                cache[fn] = fetch(f"{GF}/{spec['dir']}/{urllib.request.quote(fn)}")
            font = TTFont(io.BytesIO(cache[fn]))
            if "fvar" in font:
                limits = {a.axisTag: a.defaultValue for a in font["fvar"].axes}
                limits["wght"] = axis
                font = instancer.instantiateVariableFont(font, limits)
            subset_font(font)
            ps = set_names(font, family, w, italic)
            font.save(folder / f"{ps}.ttf")
            faces.append({"weight": w, "axisWeight": axis or w, "style": "italic" if italic else "normal",
                          "postScriptName": ps, "file": f"{spec['dir']}/{ps}.ttf"})
            print(f"  {spec['dir']}/{ps}.ttf  ({(folder / f'{ps}.ttf').stat().st_size // 1024} KB)")
        entry = {"faces": sorted(faces, key=lambda f: (f["style"], f["weight"]))}
        if "cyrillicFallback" in spec:
            entry["cyrillicFallback"] = spec["cyrillicFallback"]
        manifest["families"][family] = entry
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"native fonts → {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
