#!/usr/bin/env node
/**
 * Product profiles (themes): `<html data-brand="<name>">` recolors Theya for
 * a product — primary, neutrals/secondary and surfaces, in light and dark —
 * without touching any component.
 *
 * A profile is src/profiles/<name>.json. Two shapes:
 *
 * 1. Simple: { "hue": 300, "chroma"?: 1 } re-hues the primary (blue) ramp.
 *
 * 2. Full theme:
 *    {
 *      "primary": "#743de4",            // brand fill, exact in both modes
 *      "onPrimary"?: "#ffffff",         // text/icons on the fill (auto: white or the darkest ramp step)
 *      "neutral"?: { "hue": 255, "chroma": 0.15 },  // re-hue slate/gray/graphite; chroma = multiplier
 *      "light"?: { "primary"?, "onPrimary"?, "status"?: { "warning": { "hue": 84 } }, "tokens": { "bg-surface-bg-surface-base": "#f9fbfc", … } },
 *      "dark"?:  { … same … },
 *      "accept"?: ["light: bg-primary-bg-primary on bg-surface-bg-surface-base", "primary hue vs success"],
 *      "font"?: "Manrope",              // replaces Theya's typeface (must be in fonts/fonts.css)
 *      "headingFont"?: "Playfair Display",   // headings, display and eyebrow (a stack in HEADING_STACKS)
 *      "headingStretch"?: "75%",              // font-stretch of the heading face (variable width axis)
 *      "headingStretchSmall"?: "100%",        // font-stretch of heading-l and smaller, eyebrows
 *      "bigHeadingScale"?: 0.85,              // heading-2xl and 3xl size and leading factor (lime)
 *      "longHeadingScale"?: 0.85,             // long big titles (heading-long) factor (lime)
 *      "bigHeadingCaps"?: true | "0.03em",     // big titles in capitals with this tracking (iris)
 *      "headingSmallBody"?: true,             // heading-xl and smaller in the body face (lime)
 *      "headingFontLandingOnly"?: true,       // headingFont on landing titles only (font-landing); elsewhere the body face
 *      "plainAccent"?: true,                  // no serif/italic accent: HeroAccent and serif titles use the heading face, upright
 *      "shadow"?: { "hue"?: 60, "chroma"?: 1 },  // re-hue the light shadow tint (hue default: neutral.hue)
 *      "typography"?: { "display-display-s-letter-spacing": "0.4px" },  // typography tokens, after the fonts
 *      "radius"?: { "scale": 1.5, "button": "max", "field": "3xl" },
 *      "componentText"?: { "drawer-description": "body-m" },
 *      "displayFont"?: { "family": "Archivo", "stretch": 75, "weight": 600 },
 *      "displayHeavyFont"?: "Bowlby One" | "Rammetto One" | "Paytone One" | "Fredoka Heavy",
 *      "serifFont"?: "Instrument Serif",   // the serif italic of HeroAccent's serif line (SERIF_FONTS)
 *      "componentVars"?: { "--theme-menu-item-h": "44px" },   // sizes and type a component lets a theme set, the same in both modes
 *      "focusRing"?: { "width": 2, "gap": 2 },   // solid focus ring with a gap instead of the soft 4px halo; checked at 3:1
 *      "displayTitleWeight"?: 800,          // weight of landing titles (heading-3xl/2xl in data-scale="display", display-xl/2xl)
 *      "gradient"?: { "base": "#625d8c", "spots": [{ "color": "#a94f44", "at": "15% 60%", "size": "60% 70%" }] }
 *    }
 *    `gradient`: the theme's gradient canvas (gr-01) — a base color with
 *    soft radial spots, like a mesh: one spot per mesh point, painted by
 *    `data-canvas="gradient"`. White text and glass sit on it, so the build
 *    checks white text 4.5:1 on the base and on every spot color (spots
 *    only blend between these colors, so the lightest one is the worst
 *    point), bare and under glass.
 *    `"ink": "#2a1306"` makes a bright canvas with dark ink (PlateCovery's
 *    persimmon ground, 21.11): text, icons and borders on the canvas take
 *    that color, glass is white 20% without dimming, and the filled button
 *    is an ink pill with white text. The build then checks the ink, not
 *    white, at 4.5:1. Without `ink` the canvas is dark with white ink.
 *    Spots with `"bloom": true` are light patches (Dusk's light gray bottom
 *    left corner): not checked, and drawn only with `data-canvas-blooms`
 *    (landing heroes), where nothing but cards lies on that corner.
 *    `componentText`: the type step a component part uses in this theme
 *    (body-xs … body-xl), as --theme-text-<part>; parts that read it:
 *    drawer-description (Drawer, sheet descriptions; default body-s).
 *    `font`: every typography token that names Geologica switches to this
 *    family, and the weight tokens go back to nominal values (Theya's are
 *    shifted −125 because Geologica reads heavy: regular 275 → 400 …).
 *    `radius.steps` ({ "sm": 3, …, "5xl": 24 }) sets steps to px values
 *    outright, after any scale (T16: Ember picked by eye, not a factor).
 *    `radius.scale` multiplies the radius ramp (sm…5xl, rounded to whole px;
 *    max stays a pill); `button` / `field` set one radius for every Button /
 *    TextField + Select trigger — a ramp step name ("xl", "max") or a px
 *    value — through --theme-radius-button / --theme-radius-field.
 *    Token keys are semantic token names without the `--color-` prefix;
 *    `tokens` are applied last, so they win over everything generated.
 *
 * How the colors are made (OKLCH):
 * - Ramps keep Theya's lightness (L) per step and change only hue and
 *   chroma, so every step stays in its place on the scale and contrast stays
 *   close to Theya's. The primary ramp takes the anchor's hue, its chroma is
 *   scaled so step 500 matches the anchor's chroma; neutrals take
 *   `neutral.hue` with their chroma multiplied by `neutral.chroma`. Colors
 *   outside sRGB are pulled back by lowering chroma only.
 * - The primary fill tokens (bg-primary, -on-dark) get the anchor exactly;
 *   hover / pressed are the anchor 0.05 / 0.10 darker in L. Links, icons,
 *   borders and tonal fills come from the re-hued ramp.
 * - Every semantic token that points at an overridden ramp (light, dark and
 *   code sources) is re-pointed to the new step; the primitive variables are
 *   overridden too, for components that use them directly.
 *
 * Checks (the build fails):
 * - contrast: text on surfaces 4.5:1, on-primary text on the fill 4.5:1,
 *   icons / borders / the fill against the page 3:1 — only where Theya itself
 *   passes, so a theme can't make things worse. A known, deliberate drop can
 *   be listed in `accept` (it is then printed, not failed);
 * - the primary hue within 20° of a status color (success, warning, danger,
 *   info) — a primary button would read as a status. Also acceptable via
 *   `accept` ("primary hue vs success") when the brand really is that color.
 *
 * Output: build/css/profiles.css (generated). Run as part of `pnpm build`.
 */
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mobileValues } from './lib/mobile.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

/*
 * Outside use (`npx theya-theme`): a product builds its own theme from a
 * JSON file in its repo, against the Theya tokens it has installed, with the
 * same checks, without adding the theme to Theya.
 *
 *   theya-theme <theme.json> [--out theme.css] [--json theme.json] [--dtcg dir] [--name brand]
 *
 * --name defaults to the file name; the CSS goes to --out (stdout without
 * it); --json writes the same overrides as data (CSS var → value, light and
 * dark), e.g. for a React Native bridge; --dtcg writes the theme's sets as
 * W3C Design Tokens (dir/dtcg) and for Tokens Studio (dir/tokens-studio), for
 * Figma and Style Dictionary, on top of Theya's own. A font or heading font that
 * Theya does not ship is allowed here: the app loads its @font-face itself.
 */
const ARGS = process.argv.slice(2);
const argValue = (flag) => {
  const i = ARGS.indexOf(flag);
  return i >= 0 ? ARGS[i + 1] : undefined;
};
const EXTERNAL_IN = ARGS.find((a, i) => !a.startsWith('--') && !['--out', '--json', '--dtcg', '--name'].includes(ARGS[i - 1]));
const EXTERNAL = Boolean(EXTERNAL_IN);
if (ARGS.includes('--help') || ARGS.includes('-h')) {
  console.log('theya-theme <theme.json> [--out theme.css] [--json theme.json] [--dtcg dir] [--name brand]\nTheme format: PROFILES.md in the Theya repository (same as src/profiles/*.json).');
  process.exit(0);
}

/* ---------------------------- color math ---------------------------- */

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function rgbToOklch([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map(toLinear);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), (((Math.atan2(B, A) * 180) / Math.PI) + 360) % 360];
}
const hexToOklch = (hex) => rgbToOklch(hexToRgb(hex));

function oklchToLinear([L, C, H]) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** OKLCH → sRGB hex, lowering chroma (never lightness or hue) until it fits. */
function oklchToHex([L, C, H]) {
  let c = C;
  let lin = oklchToLinear([L, c, H]);
  while (lin.some((v) => v < -1e-4 || v > 1 + 1e-4) && c > 0) {
    c -= 0.002;
    lin = oklchToLinear([L, Math.max(c, 0), H]);
  }
  return '#' + lin.map((v) => Math.round(Math.min(1, Math.max(0, fromLinear(Math.min(1, Math.max(0, v))))) * 255).toString(16).padStart(2, '0')).join('');
}

const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
/** `fg` at `alpha` over `bg`, as an opaque hex (sRGB, like the browser composites). */
const over = (fg, bg, alpha) =>
  '#' + hexToRgb(fg).map((c, i) => Math.round((c * alpha + hexToRgb(bg)[i] * (1 - alpha)) * 255).toString(16).padStart(2, '0')).join('');

/** `rgb(r g b / a)` or `rgba(r, g, b, a)` over an opaque `bg`, as a hex; anything else unchanged. */
function flatten(v, bg) {
  const m = typeof v === 'string' && v.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*[/,]\s*([\d.]+)\s*\)$/);
  if (!m || !isHex(bg)) return v;
  const hex = '#' + m.slice(1, 4).map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  return over(hex, bg, Number(m[4]));
}

/** Halfway between two colors in OKLab (straight line, so no hue swing). */
function mixOklab(x, y) {
  const lab = (hex) => {
    const [L, C, H] = hexToOklch(hex);
    return [L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)];
  };
  const [L, a, b] = lab(x).map((v, i) => (v + lab(y)[i]) / 2);
  return oklchToHex([L, Math.hypot(a, b), (((Math.atan2(b, a) * 180) / Math.PI) + 360) % 360]);
}

/* ----------------------------- tokens ------------------------------- */

const primitive = read('src/primitive/color.json').color;
const rampOf = (family) => Object.fromEntries(Object.entries(primitive[family]).map(([k, v]) => [k, v.value.toLowerCase()]));

const PRIMARY = ['blue'];
const PRIMARY_ALPHA = ['blue-a'];
const NEUTRAL = ['slate', 'gray', 'graphite'];
const NEUTRAL_ALPHA = ['slate-a', 'gray-a'];

/** css var → { family, step } for every token that references a color step. */
function refsOf(file) {
  const out = new Map();
  const walk = (node, trail) => {
    if (node && typeof node === 'object' && 'value' in node && typeof node.value === 'string') {
      const m = node.value.match(/^\{color\.([a-z-]+)\.([a-z0-9-]+)\}$/);
      if (m) out.set(`--${trail.join('-')}`, { family: m[1], step: m[2] });
      return;
    }
    if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) walk(v, [...trail, k]);
  };
  walk(read(file), []);
  return out;
}
// src/code/color.json is in both the light and the dark source set.
const codeRefs = refsOf('src/code/color.json');
const lightRefs = new Map([...refsOf('src/semantic/color.default.json'), ...codeRefs]);
const darkRefs = new Map([...refsOf('src/semantic/color.dark.json'), ...codeRefs]);

/** Built values (for contrast): light = variables.css, dark = light + variables-dark.css. */
function builtValues(file, { raw = false } = {}) {
  const css = fs.readFileSync(path.join(ROOT, file), 'utf8');
  return new Map([...css.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/gi)].map((m) => [m[1], raw ? m[2].trim() : m[2].trim().toLowerCase()]));
}
const builtLight = builtValues('build/css/variables.css');
const builtDark = new Map([...builtLight, ...builtValues('build/css/variables-dark.css')]);

/* ----------------------------- ramps -------------------------------- */

/** Re-hue a hex ramp: keep L, set hue, map chroma through `chromaOf(stepC)`. */
const rehue = (ramp, hue, chromaOf) =>
  Object.fromEntries(
    Object.entries(ramp).map(([step, hex]) => {
      const [L, C] = hexToOklch(hex);
      return [step, oklchToHex([L, chromaOf(C), hue])];
    }),
  );

/** Alpha ramp: same alphas, base color re-hued the same way. */
function rehueAlpha(ramp, hue, chromaOf) {
  const first = Object.values(ramp)[0].match(/rgba\((\d+),\s*(\d+),\s*(\d+),/);
  const baseHex = '#' + first.slice(1, 4).map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  const [L, C] = hexToOklch(baseHex);
  const [r, g, b] = hexToRgb(oklchToHex([L, chromaOf(C), hue])).map((v) => Math.round(v * 255));
  return Object.fromEntries(Object.entries(ramp).map(([step, value]) => [step, `rgba(${r}, ${g}, ${b}, ${value.match(/,\s*([\d.]+)\)$/)[1]})`]));
}

const shiftL = (hex, dL) => {
  const [L, C, H] = hexToOklch(hex);
  return oklchToHex([Math.max(0, L + dL), C, H]);
};

/* --------------------------- profiles ------------------------------- */

const LIGHT_SURFACE = '#ffffff';
const DARK_SURFACE = '#151529';

const profilesDir = path.join(ROOT, 'src/profiles');
const profiles = EXTERNAL
  ? [{ name: argValue('--name') ?? path.basename(EXTERNAL_IN).replace(/\.json$/, ''), ...JSON.parse(fs.readFileSync(path.resolve(EXTERNAL_IN), 'utf8')) }]
  : fs.existsSync(profilesDir)
    ? fs.readdirSync(profilesDir).filter((f) => f.endsWith('.json')).sort().map((f) => ({ name: f.replace(/\.json$/, ''), ...read(`src/profiles/${f}`) }))
    : [];
if (EXTERNAL && !/^[a-z][a-z0-9-]*$/.test(profiles[0].name)) {
  console.error(`theya-theme: theme name "${profiles[0].name}" must be lowercase letters, digits and dashes (it becomes data-brand="…").`);
  process.exit(1);
}

const problems = [];
const accepted = [];

// A theme's column grid (`grid` in the profile): { sm|md|lg: { columns, gap } }.
// Theya's own grid keeps 4 / 8 / 12 (multiples of the phone's 4); a theme may
// pick counts that don't nest, such as 18, for its own pages only.
const DISPLAY_GRID = read('src/display/display.json').grid;
function profileGrid(profile) {
  if (!profile.grid) return '';
  const blocks = [];
  for (const [name, value] of Object.entries(profile.grid)) {
    const bp = DISPLAY_GRID?.breakpoints.find((b) => b.name === name);
    if (!bp) {
      problems.push(`${profile.name}: grid breakpoint "${name}" is not one of ${DISPLAY_GRID?.breakpoints.map((b) => b.name).join(', ')}`);
      continue;
    }
    const lines = [];
    if (value.columns !== undefined) {
      if (!Number.isInteger(value.columns) || value.columns < 1 || value.columns > 24) problems.push(`${profile.name}: grid ${name} columns must be a whole number from 1 to 24`);
      else lines.push(`    --layout-grid-columns: ${value.columns};`);
    }
    if (value.gap !== undefined) {
      if (typeof value.gap !== 'number' || value.gap < 0 || value.gap > 64) problems.push(`${profile.name}: grid ${name} gap must be 0–64 (px)`);
      else lines.push(`    --layout-grid-gap: ${value.gap}px;`);
    }
    if (!lines.length) continue;
    const rule = `  :root[data-brand='${profile.name}'],\n  [data-brand='${profile.name}'] {\n${lines.join('\n')}\n  }`;
    blocks.push(bp.min === 0 ? rule.replace(/^  /gm, '') : `@media (min-width: ${bp.min}px) {\n${rule}\n}`);
  }
  return blocks.length ? `/* ${profile.name}: column grid */\n${blocks.join('\n')}` : '';
}

// Deprecated token names (contract/deprecated.json, VERSIONING.md): a theme
// that still uses one gets a warning and the new name, so it keeps building
// until the major version that removes the old one.
const DEPRECATED = fs.existsSync(path.join(ROOT, 'contract/deprecated.json')) ? read('contract/deprecated.json').tokens ?? {} : {};
const deprecations = [];
/** A profile key (name after --<prefix>-) → the name to use, with a warning when it is deprecated. */
function renamed(prefix, key, where) {
  const d = DEPRECATED[`--${prefix}-${key}`];
  if (!d) return key;
  deprecations.push(`${where}: ${prefix} token ${key} is deprecated — use ${d.use.replace(`--${prefix}-`, '')}; it goes away in ${d.removeIn}`);
  return d.use.replace(`--${prefix}-`, '');
}

// The primary hue must stay this far from every status fill, in each mode,
// as the theme finally sets them (a theme may re-hue a status: `status`).
const STATUS_GAP = 20;
const STATUSES = ['success', 'warning', 'danger', 'info'];

/** Contrast pairs: [foreground, background, floor]. */
const SURFACES = ['bg-surface-bg-surface-base', 'bg-surface-bg-surface'];
const PAIRS = [
  ...['text-text', 'text-text-subtle', 'text-text-subtler', 'text-text-link'].flatMap((fg) => SURFACES.map((bg) => [fg, bg, 4.5])),
  ...['icon-icon', 'icon-icon-primary', 'border-border-primary', 'border-border'].flatMap((fg) => SURFACES.map((bg) => [fg, bg, 3])),
  ['text-text-on-primary', 'bg-primary-bg-primary', 4.5],
  ['text-text-on-primary', 'bg-primary-bg-primary-hover', 4.5],
  ['text-text-on-primary', 'bg-primary-bg-primary-on-dark', 4.5],
  ['text-text-subtle-on-primary', 'bg-primary-bg-primary', 4.5],
  ['bg-primary-bg-primary', 'bg-surface-bg-surface-base', 3],
];

/** Heading typefaces a theme can name in `headingFont`, with their fallbacks. */
// Weight range of each heading face as loaded in fonts/fonts.css.
// Anybody's Cyrillic partners are loaded at 600 (Fira, iris) and 600–800 (Unbounded, lime): Maria 19.12.
const HEADING_WEIGHTS = { 'EB Garamond': [400, 800], 'Playfair Display': [400, 900], 'Bona Nova': [400, 700], 'Anybody Condensed': [600, 600], 'Anybody Expanded': [600, 800] };
const HEADING_STACKS = {
  'EB Garamond': "'EB Garamond', ui-serif, Georgia, 'Times New Roman', serif",
  'Playfair Display': "'Playfair Display', ui-serif, Georgia, 'Times New Roman', serif",
  'Bona Nova': "'Bona Nova', ui-serif, Georgia, 'Times New Roman', serif",
  // Anybody has no Cyrillic: the next face in the stack sets it, at a width close to Anybody's.
  'Anybody Condensed': "'Anybody', 'Fira Sans Extra Condensed', ui-sans-serif, system-ui, sans-serif",
  'Anybody Expanded': "'Anybody', 'Unbounded', ui-sans-serif, system-ui, sans-serif",
};

const exported = [];
const css = [`/**\n * Product profiles — generated by scripts/build-profiles.mjs from src/profiles/*.json. Do not edit.\n * Use: <html data-brand="<name>"> (together with data-theme for dark).\n */`];

for (const profile of profiles) {
  const full = Boolean(profile.primary);
  const primaryHex = (mode) => (profile[mode]?.primary ?? profile.primary)?.toLowerCase();

  // Primary hue/chroma: from the anchor (full) or from hue/chroma (simple).
  const blue500 = hexToOklch(rampOf('blue')['blue-500']);
  const anchor = full ? hexToOklch(primaryHex('light')) : null;
  const pHue = full ? anchor[2] : profile.hue;
  const pScale = full ? anchor[1] / blue500[1] : profile.chroma ?? 1;

  // One message per status, however many modes collide.
  const hueReported = new Set();

  // New primitive ramps: family → { step → value }
  const ramps = {};
  for (const f of PRIMARY) ramps[f] = rehue(rampOf(f), pHue, (c) => c * pScale);
  for (const f of PRIMARY_ALPHA) ramps[f] = rehueAlpha(rampOf(f), pHue, (c) => c * pScale);
  if (profile.neutral) {
    const { hue, chroma = 1 } = profile.neutral;
    for (const f of NEUTRAL) ramps[f] = rehue(rampOf(f), hue, (c) => c * chroma);
    for (const f of NEUTRAL_ALPHA) ramps[f] = rehueAlpha(rampOf(f), hue, (c) => c * chroma);
  }

  const modeBlock = (mode) => {
    const refs = mode === 'light' ? lightRefs : darkRefs;
    const built = mode === 'light' ? builtLight : builtDark;
    const out = new Map();
    for (const [token, { family, step }] of refs) if (ramps[family]?.[step]) out.set(token, ramps[family][step]);
    // The light block is written without a theme selector, so a token that is
    // re-hued in light but not in dark (light: a slate step; dark: white)
    // would keep the light value in dark. Write Theya's dark value for it.
    if (mode === 'dark') {
      for (const [token, { family, step }] of lightRefs) {
        if (!out.has(token) && ramps[family]?.[step] && builtDark.has(token)) out.set(token, builtDark.get(token));
      }
    }

    if (full) {
      const fill = primaryHex(mode);
      for (const t of ['bg-primary-bg-primary', 'bg-primary-bg-primary-on-dark']) out.set(`--color-${t}`, fill);
      out.set('--color-bg-primary-bg-primary-hover', shiftL(fill, -0.05));
      out.set('--color-bg-primary-bg-primary-pressed', shiftL(fill, -0.1));
      let on = (profile[mode]?.onPrimary ?? profile.onPrimary)?.toLowerCase();
      if (!on) {
        on = contrast('#ffffff', fill) >= 4.5 ? '#ffffff' : ramps.blue['blue-900'];
      }
      out.set('--color-text-text-on-primary', on);
      // Checkbox on the primary fill: its box is white, and the tick takes the
      // fill color. A light fill (lime, ash dark) gives the tick the dark ink instead (issue #228).
      if (contrast('#ffffff', fill) < 3) out.set('--checkbox-tick-on-primary', on);
      out.set('--color-icon-icon-on-primary', on);
      // Theya's on-primary helpers are white with alpha (subtle text,
      // borders, focus ring on a filled card or bulk bar). With dark ink on
      // a light fill (lime), white would vanish: derive them from the ink
      // instead, at the same weights.
      if (on !== '#ffffff') {
        out.set('--color-text-text-subtle-on-primary', over(on, fill, 0.8));
        out.set('--color-border-border-on-primary', over(on, fill, 0.6));
        out.set('--color-focus-focus-ring-on-primary', over(on, fill, 0.3));
        // Dividers stay a light line, not a darker tint of the fill: white
        // at 30% vanishes on a light fill, 60% reads as a clean line.
        out.set('--color-border-border-subtler-on-primary', 'rgba(255, 255, 255, 0.6)');
      }
    }
    // `status`: re-hue every token of one status family in this mode (fills,
    // text, icons, borders, tonal and alpha backgrounds), keeping each
    // token's lightness, so the family keeps its contrast. For a status that
    // sits too close to the primary hue.
    // One yellow for every theme (Maria 28.12): warning always comes from Theya's
    // yellow and orange ramps. Themes' own yellows went olive in the dark steps.
    // A theme may take another step of those ramps, never another colour: Ember
    // and Ochre (dark) take the light theme's amber for the warning fill, because
    // Theya's terracotta is the same colour as their primary.
    // Checked for Theya's own themes; a product's theme may still set it.
    if (!EXTERNAL) {
      const steps = new Set(['yellow', 'orange'].flatMap((f) => Object.values(rampOf(f)).map((v) => v.toLowerCase())));
      const own = Object.entries(profile[mode]?.tokens ?? {}).filter(([t, v]) => t.includes('warning') && !steps.has(String(v).toLowerCase()));
      if (profile[mode]?.status?.warning || own.length) problems.push(`${profile.name} (${mode}): sets its own warning colours; every theme uses Theya's yellow and orange steps`);
    }
    for (const [status, { hue, chroma = 1 }] of Object.entries(profile[mode]?.status ?? {})) {
      if (!STATUSES.includes(status)) problems.push(`${profile.name} (${mode}): unknown status ${status}`);
      for (const [token, value] of built) {
        if (!token.startsWith('--color-') || !token.includes(`-${status}`)) continue;
        if (isHex(value)) {
          const [L, C] = hexToOklch(value);
          out.set(token, oklchToHex([L, C * chroma, hue]));
        } else {
          const m = value.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);
          if (!m) continue;
          const hex = '#' + m.slice(1, 4).map((n) => Number(n).toString(16).padStart(2, '0')).join('');
          const [L, C] = hexToOklch(hex);
          const [r, g, b] = hexToRgb(oklchToHex([L, C * chroma, hue])).map((v) => Math.round(v * 255));
          out.set(token, `rgba(${r}, ${g}, ${b}, ${m[4]})`);
        }
      }
    }
    // `shadow`: light shadows are tinted toward Theya's indigo slate
    // (rgba(61, 72, 143, a)); a warm theme re-hues that tint (default: the
    // neutral hue), keeping its lightness and every alpha, so the shadows are
    // as strong, just not blue. `chroma` multiplies the tint's chroma. Dark
    // shadows are black and stay so; the dark block writes them back because
    // the light override sits on [data-brand] and would reach dark too.
    if (profile.shadow) {
      const TINT = /rgba\(61, 72, 143, /g;
      const tinted = [...builtLight].filter(([, v]) => String(v).includes('rgba(61, 72, 143, '));
      if (!tinted.length) problems.push(`${profile.name}: shadow set, but no tinted shadow token found`);
      if (mode === 'light') {
        // `opacity` multiplies every alpha and `lightness` sets the tint's
        // OKLCH L (lime, Maria 20.12: "much more transparent, with a lime
        // tint" — its slate shadows read dark and dirty next to the lime).
        const { hue = profile.neutral?.hue, chroma = 1, opacity = 1, lightness } = profile.shadow;
        if (!Number.isFinite(hue)) problems.push(`${profile.name}: shadow needs a hue (or neutral.hue)`);
        if (!(opacity > 0 && opacity <= 1)) problems.push(`${profile.name}: shadow.opacity must be in (0, 1]`);
        const [L0, C] = hexToOklch('#3d488f');
        const L = lightness ?? L0;
        const [r, g, b] = hexToRgb(oklchToHex([L, C * chroma, hue])).map((v) => Math.round(v * 255));
        const ALPHA = /rgba\(61, 72, 143, ([\d.]+)\)/g;
        for (const [token, value] of tinted) {
          out.set(token, String(value).replace(ALPHA, (_, a) => `rgba(${r}, ${g}, ${b}, ${+(Number(a) * opacity).toFixed(3)})`));
        }
      } else {
        for (const [token] of tinted) out.set(token, builtDark.get(token));
      }
    }
    for (const [rawKey, value] of Object.entries(profile[mode]?.tokens ?? {})) {
      const key = renamed('color', rawKey, `${profile.name} (${mode})`);
      const token = `--color-${key}`;
      if (!built.has(token)) problems.push(`${profile.name} (${mode}): unknown token ${key}`);
      out.set(token, String(value).toLowerCase());
    }

    // Contrast: only where Theya passes and the theme drops below the floor.
    const final = new Map([...built, ...out]);
    const resolve = (v, seen = 0) => (v?.startsWith('var(') && seen < 5 ? resolve(final.get(v.slice(4, -1).split(',')[0].trim()), seen + 1) : v);
    // Theme-own variables (`vars`): roles one product needs and Theya's
    // shared semantics does not carry (Maria, 02.12: FUME's header strips and
    // sample mark). Emitted as --<profile>-<name>; `own.contrast` lists their
    // text pairs [fg, bg, floor], each a var name or a Theya color token.
    for (const [key, value] of Object.entries(profile[mode]?.vars ?? {})) out.set(`--${profile.name}-${key}`, String(value).toLowerCase());
    // `focusRing`: a solid line with a gap instead of Theya's soft halo (Maria
    // 29.12: ash for FUME; other themes keep the halo). The ring colours are
    // the theme's own tokens (focus-focus-ring…); the gap is painted in the
    // page colour, or in the primary fill for rings drawn on it. Every ring must
    // reach 3:1 (WCAG 1.4.11) on every surface and tonal fill.
    if (profile.focusRing) {
      const value = (k) => resolve(out.get(`--color-${k}`) ?? built.get(`--color-${k}`));
      const base = value('bg-surface-bg-surface-base');
      const fill = value('bg-primary-bg-primary');
      out.set('--theme-focus-ring-gap-color', base);
      out.set('--theme-focus-ring-gap-color-on-primary', fill);
      const grounds = [
        ...['bg-surface-base', 'bg-surface-page', 'bg-surface', 'bg-surface-overlay', 'bg-surface-sunken'].map((k) => `bg-surface-${k}`),
        ...['primary', ...STATUSES].map((k) => `bg-${k}-bg-${k}-subtle`),
      ].map((k) => [k, flatten(value(k), base)]);
      for (const [ring, on] of [...['', '-error', '-success', '-warning'].map((x) => [`focus-focus-ring${x}`, grounds]), ['focus-focus-ring-on-primary', [['bg-primary-bg-primary', fill]]]]) {
        for (const [bgKey, bg] of on) {
          const fg = flatten(value(ring), bg);
          if (![fg, bg].every(isHex)) problems.push(`${profile.name} (${mode}): ${ring} on ${bgKey} — not a color the build can check`);
          else if (contrast(fg, bg) < 3) problems.push(`${profile.name} ${mode}: ${ring} on ${bgKey} ${contrast(fg, bg).toFixed(2)}:1, under 3:1 (focusRing)`);
        }
      }
    }
    // Component variables (`componentVars`): a component's own local custom
    // properties, read with today's look as the fallback (agent 2's Switch,
    // #205/#210: --switch-thumb-on, --switch-track-off, …). Emitted as named,
    // on the brand selector; not tokens and not in the contract.
    for (const [key, value] of Object.entries(profile[mode]?.componentVars ?? {})) {
      if (!/^--(switch|button|status-dot|overlay|toast)-[a-z-]+$/.test(key)) problems.push(`${profile.name} (${mode}): componentVars key ${key} — a known component's --<component>-<name>`);
      else out.set(key, String(value).toLowerCase());
    }
    for (const [fgKey, bgKey, floor] of profile.vars?.contrast ?? []) {
      const pick = (k) => out.get(`--${profile.name}-${k}`) ?? resolve(out.get(`--color-${k}`) ?? built.get(`--color-${k}`));
      const [fg, bg] = [pick(fgKey), pick(bgKey)];
      if (![fg, bg].every(isHex)) problems.push(`${profile.name} (${mode}): vars contrast ${fgKey} on ${bgKey} — not a hex value`);
      else if (contrast(fg, bg) < floor) problems.push(`${profile.name} ${mode}: ${fgKey} on ${bgKey} ${contrast(fg, bg).toFixed(2)}:1, under ${floor}:1`);
    }

    // border-subtle (cards, tables) sits halfway between border (fields)
    // and border-subtler (dividers). When a theme sets either end by hand,
    // recompute the middle from the final values so the three stay in
    // order, unless the theme sets border-subtle itself.
    const own = profile[mode]?.tokens ?? {};
    // bg-surface-page is the theme's page colour unless the theme tints it
    // (T14): follow the theme's own surface-base, not the re-hued default.
    if (!('bg-surface-bg-surface-page' in own)) out.set('--color-bg-surface-bg-surface-page', final.get('--color-bg-surface-bg-surface-base'));
    if (!('border-border-subtle' in own) && ('border-border' in own || 'border-border-subtler' in own)) {
      const [hi, lo] = [resolve(final.get('--color-border-border')), resolve(final.get('--color-border-border-subtler'))];
      if (isHex(hi) && isHex(lo)) {
        const mid = mixOklab(hi, lo);
        out.set('--color-border-border-subtle', mid);
        final.set('--color-border-border-subtle', mid);
      }
    }
    for (const status of STATUSES) {
      const fill = resolve(final.get(`--color-bg-${status}-bg-${status}`));
      if (!isHex(fill)) continue;
      const sHue = hexToOklch(fill)[2];
      const gap = Math.abs(((pHue - sHue + 540) % 360) - 180);
      const id = `primary hue vs ${status}`;
      if (gap >= STATUS_GAP || hueReported.has(id)) continue;
      hueReported.add(id);
      const msg = `${profile.name}: ${id} — ${pHue.toFixed(0)}° is ${gap.toFixed(0)}° from ${status} (${sHue.toFixed(0)}°, ${mode}); keep at least ${STATUS_GAP}°`;
      (profile.accept ?? []).includes(id) ? accepted.push(msg) : problems.push(msg);
    }
    // A re-hued status keeps its contrast only roughly (same OKLCH L is not
    // the same WCAG luminance), so its own pairs are checked too.
    const statusPairs = Object.keys(profile[mode]?.status ?? {}).flatMap((s) => [
      [`text-text-on-dark`, `bg-${s}-bg-${s}`, 4.5],
      [`text-text-${s}`, `bg-${s}-bg-${s}`, 4.5],
      ...SURFACES.flatMap((bg) => [[`text-text-${s}`, bg, 4.5], [`icon-icon-${s}`, bg, 3], [`border-border-${s}`, bg, 3]]),
    ]);
    for (const [fgKey, bgKey, floor] of [...PAIRS, ...statusPairs]) {
      const [fg, bg] = [`--color-${fgKey}`, `--color-${bgKey}`];
      // A translucent foreground (Theya's subtle-on-primary is white at 90%) is
      // composited over its background first, as the browser draws it.
      const [b, b0] = [resolve(final.get(bg)), resolve(built.get(bg))];
      const [a, a0] = [flatten(resolve(final.get(fg)), b), flatten(resolve(built.get(fg)), b0)];
      if (![a, b, a0, b0].every(isHex)) continue;
      if (contrast(a0, b0) >= floor && contrast(a, b) < floor) {
        const id = `${mode}: ${fgKey} on ${bgKey}`;
        const msg = `${profile.name} ${id} ${contrast(a, b).toFixed(2)}:1, under ${floor}:1 (Theya ${contrast(a0, b0).toFixed(2)})`;
        (profile.accept ?? []).some((x) => id.includes(x) || x.includes(id)) ? accepted.push(msg) : problems.push(msg);
      }
    }
    return out;
  };

  // Mode-independent: typeface and radii (go in the light block, which also
  // applies under dark — the dark block only overrides colors).
  const shared = new Map();
  if (profile.font) {
    for (const [token, value] of builtValues('build/css/variables.css', { raw: true })) {
      // Geologica stays next in the stack: a face without Cyrillic falls back
      // to it, not to the system font. `fontCyrillic` puts a closer face in
      // between (Schibsted Grotesk → Manrope, Maria 06.12).
      const cyr = profile.fontCyrillic ? `'${profile.fontCyrillic}', ` : '';
      if (/^geologica,/i.test(value)) shared.set(token, value.replace(/^geologica/i, `'${profile.font}', ${cyr}Geologica`));
    }
    // Theya's extralight and thin are both 100, so tokens built from
    // {typography.weight.extralight} are found by their source alias.
    const extralightAliases = new Set();
    const walkTypo = (node, trail) => {
      if (node && typeof node === 'object' && 'value' in node) {
        if (node.value === '{typography.weight.extralight}') extralightAliases.add(`--${trail.join('-')}`);
        return;
      }
      if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) walkTypo(v, [...trail, k]);
    };
    walkTypo(read('src/semantic/typography.json'), []);
    const NOMINAL = { 175: 300, 275: 400, 375: 500, 475: 600, 575: 700, 675: 800, 775: 900 };
    for (const [token, value] of builtLight) {
      if (!/^--typography-[a-z0-9-]*weight[a-z0-9-]*$/.test(token)) continue;
      if (token === '--typography-weight-extralight' || extralightAliases.has(token)) shared.set(token, '200');
      else if (NOMINAL[value]) shared.set(token, String(NOMINAL[value]));
    }
    if (![...shared.keys()].some((k) => k.includes('font-family'))) problems.push(`${profile.name}: font set, but no Geologica token found to replace`);
  }
  // `headingFont`: a second typeface for headings only (body, buttons and
  // UI text keep `font` or Geologica). Heading weights go back to nominal,
  // as with `font`: the −125 shift is for Geologica.
  if (profile.headingFont) {
    // Outside Theya a heading face may be the app's own: a generic serif stack behind it.
    const stack = HEADING_STACKS[profile.headingFont] ?? (EXTERNAL ? `'${profile.headingFont}', ui-serif, Georgia, 'Times New Roman', serif` : undefined);
    if (!stack) problems.push(`${profile.name}: headingFont "${profile.headingFont}" has no stack; add it to HEADING_STACKS (and its @font-face to fonts/fonts.css)`);
    else {
      shared.set('--typography-font-family-heading', stack);
      const NOMINAL = { 175: 300, 275: 400, 375: 500, 475: 600, 575: 700, 675: 800, 775: 900 };
      for (const [token, value] of builtLight) {
        // display and eyebrow styles are set in the heading face too
        if (/^--typography-(heading|display|eyebrow)-[a-z0-9-]+-font$/.test(token)) shared.set(token, stack);
        else if (/^--typography-(heading|display|eyebrow)-[a-z0-9-]+-weight$/.test(token)) {
          // Nominal weight, kept inside the face's loaded range (EB Garamond: 400–800):
          // the browser would snap an out-of-range weight to the nearest anyway
          // (3xl's extralight 100 → 400); writing it keeps Figma and code in step.
          const [min, max] = HEADING_WEIGHTS[profile.headingFont] ?? [100, 900];
          const w = NOMINAL[value] ?? Number(value);
          if (Number.isFinite(w)) shared.set(token, String(Math.min(max, Math.max(min, w))));
        }
      }
    }
  }
  // The same for both themes: sizes and type a component lets a theme set
  // (agent 2's hooks for FUME T5, #338): --theme-menu-item-h, --theme-tabs-weight…
  for (const [key, value] of Object.entries(profile.componentVars ?? {})) {
    if (!/^--theme-(?:(?:on-)?accent|(?:button-2xl|menu|accordion|field|stepper|tabs|chip|filter)-[a-z-]+)$/.test(key)) problems.push(`${profile.name}: componentVars key ${key} — a known component's --theme-<component>-<name>`);
    else shared.set(key, String(value));
  }
  if (profile.focusRing) {
    const { width, gap = 0 } = profile.focusRing;
    if (!(width >= 2 && width <= 4) || !(gap >= 0 && gap <= 4)) problems.push(`${profile.name}: focusRing needs width 2–4 and gap 0–4 (px)`);
    else {
      shared.set('--theme-focus-ring-width', `${width}px`);
      shared.set('--theme-focus-ring-gap', `${gap}px`);
    }
  }
  // `headingFontLandingOnly`: the heading face for landing titles only
  // (font-landing, blocks/landing); headings everywhere else (app patterns,
  // prose, tables) take the body face. For a display face such as condensed
  // or extended Anybody (iris, lime; Maria 24.12).
  if (profile.headingFontLandingOnly && profile.headingFont && shared.has('--typography-font-family-heading')) {
    shared.set('--theme-landing-font', shared.get('--typography-font-family-heading'));
    shared.set('--typography-font-family-heading', 'var(--typography-font-family-body)');
  }
  // `headingStretch`: the width of the heading face, for a variable face with
  // a width axis (Anybody: "75%" condensed, "130%" expanded). Emitted as
  // --theme-heading-stretch; .font-heading, the eyebrow and prose headings
  // read it (default normal).
  if (profile.headingStretch) {
    if (!/^\d{2,3}%$/.test(profile.headingStretch)) problems.push(`${profile.name}: headingStretch must be a percentage like "75%"`);
    else shared.set('--theme-heading-stretch', profile.headingStretch);
  }
  // `headingStretchSmall`: the width of the small headings (heading-l and
  // down, eyebrows). Maria 20.12: lime's extended face reads well only on
  // big titles; card titles, wordmarks and eyebrows stay at regular width.
  if (profile.headingStretchSmall) {
    if (!/^\d{2,3}%$/.test(profile.headingStretchSmall)) problems.push(`${profile.name}: headingStretchSmall must be a percentage like "100%"`);
    else shared.set('--theme-heading-stretch-small', profile.headingStretchSmall);
  }
  // `bigHeadingScale`: heading-2xl and 3xl (landing titles) at this share of
  // their size and line height (Maria 22.12, lime 0.85: the extended face ran
  // big titles to three or four lines of the same width).
  if (profile.bigHeadingScale !== undefined) {
    if (!(profile.bigHeadingScale > 0.5 && profile.bigHeadingScale <= 1.2)) problems.push(`${profile.name}: bigHeadingScale must be a factor like 0.85`);
    else shared.set('--theme-big-heading-scale', String(profile.bigHeadingScale));
  }
  // `longHeadingScale`: a further factor for long big titles (the
  // heading-long utility, over 30 characters; lime 0.85, Maria 22.12).
  if (profile.longHeadingScale !== undefined) {
    if (!(profile.longHeadingScale > 0.5 && profile.longHeadingScale <= 1)) problems.push(`${profile.name}: longHeadingScale must be a factor like 0.85`);
    else shared.set('--theme-long-heading-scale', String(profile.longHeadingScale));
  }
  // `headingSmallBody`: heading-xl and smaller set in the body face, at
  // normal width (Maria 22.12, lime: the extended face only on big landing
  // titles, stats, stickers and stamps; card titles, names, plan names,
  // wordmarks and section subtitles in a larger body face, no condensed).
  if (profile.headingSmallBody) shared.set('--theme-heading-font-small', 'var(--typography-font-family-body)');
  // `plainAccent`: no second face in titles. HeroAccent's serif line, serif
  // titles and serif quotes take the heading face, upright, at the title's
  // size and weight (Maria 20.12, lime: "no italic").
  if (profile.plainAccent) {
    const stack = HEADING_STACKS[profile.headingFont] ?? 'var(--font-heading)';
    shared.set('--font-display-serif', stack);
    shared.set('--theme-serif-style', 'normal');
    shared.set('--theme-serif-scale', '1em');
    shared.set('--theme-serif-leading', '1.05');
    shared.set('--theme-serif-weight', String(profile.displayTitleWeight ?? 700));
    // And its width: a condensed or extended heading face (iris, lime).
    shared.set('--theme-serif-stretch', 'var(--theya-heading-stretch, normal)');
  }
  // `letterWidth`: the average letter width of the big title face in em, for
  // titles fitted to their column (hero-name-fit-*, display-fit-word).
  if (profile.letterWidth !== undefined) {
    if (!(profile.letterWidth >= 0.3 && profile.letterWidth <= 1)) problems.push(`${profile.name}: letterWidth must be an em width like 0.64`);
    else shared.set('--theme-letter-width', String(profile.letterWidth));
  }
  // `headingStretchMobile`: the width under 640px. A wide face (lime 130%)
  // pushed the header and long words past a 360px screen.
  if (profile.headingStretchMobile) {
    if (!/^\d{2,3}%$/.test(profile.headingStretchMobile)) problems.push(`${profile.name}: headingStretchMobile must be a percentage like "110%"`);
    else shared.set('--theme-heading-stretch-mobile', profile.headingStretchMobile);
  }
  // `typography`: a theme's own values for typography tokens, keyed by the
  // name after --typography- ("display-display-s-letter-spacing": "0.4px").
  // Applied after `font` / `headingFont`, so it wins. For a face that needs
  // other spacing than Geologica: Playfair Display at 40px extrabold touched
  // its letters at Theya's -1px (T8).
  for (const [rawKey, value] of Object.entries(profile.typography ?? {})) {
    const key = renamed('typography', rawKey, profile.name);
    const token = `--typography-${key}`;
    if (!builtLight.has(token)) problems.push(`${profile.name}: unknown typography token ${key}`);
    shared.set(token, String(value));
  }
  if (profile.radius) {
    const { button, field, anchor } = profile.radius;
    const RADIUS = '--size-border-radius-border-radius-';
    // `anchor: { "lg": 2 }` pins one step to a px value and scales the rest
    // of the ramp by the same factor (here 2 / 6): "fields are 2px, build
    // everything else from that". Otherwise `scale` is the factor itself.
    let scale = profile.radius.scale ?? 1;
    if (anchor) {
      const [[step, px]] = Object.entries(anchor);
      const base = parseFloat(builtLight.get(RADIUS + step));
      if (!base) problems.push(`${profile.name}: radius anchor "${step}" is not a radius step`);
      else scale = px / base;
    }
    const stepRef = (v) => {
      if (/^\d+(\.\d+)?px$/.test(v)) return v;
      if (!builtLight.has(RADIUS + v)) problems.push(`${profile.name}: unknown radius step "${v}"`);
      return `var(${RADIUS}${v})`;
    };
    if (scale !== 1) {
      for (const [token, value] of builtLight) {
        if (!token.startsWith(RADIUS) || token.endsWith('-max')) continue;
        shared.set(token, `${Math.round(parseFloat(value) * scale)}px`);
      }
    }
    for (const [step, px] of Object.entries(profile.radius.steps ?? {})) {
      if (!builtLight.has(RADIUS + step) || step === 'max') problems.push(`${profile.name}: unknown radius step "${step}"`);
      else shared.set(RADIUS + step, `${px}px`);
    }
    if (button) shared.set('--theme-radius-button', stepRef(button));
    // Pill buttons need more side padding than rounded ones (the round ends
    // eat the label's room): Button adds this fraction of its height.
    if (button === 'max') shared.set('--theme-button-pill-pad', '0.125');
    if (field) shared.set('--theme-radius-field', stepRef(field));
  }

  // Component text sizes: { "drawer-description": "body-m" } sets the type
  // step a component part uses in this theme, through
  // --theme-text-<part> and --theme-text-<part>--line-height (the component
  // falls back to its own step).
  const TEXT_STEPS = new Set(['body-xs', 'body-s', 'body-m', 'body-l', 'body-xl']);
  for (const [part, step] of Object.entries(profile.componentText ?? {})) {
    if (!TEXT_STEPS.has(step)) problems.push(`${profile.name}: componentText "${part}": unknown type step "${step}"`);
    else {
      shared.set(`--theme-text-${part}`, `var(--text-${step})`);
      shared.set(`--theme-text-${part}--line-height`, `var(--text-${step}--line-height)`);
    }
  }

  // Display face (ld-02): a second family for display type only (the
  // font-display utility), with its width axis and weight.
  if (profile.displayFont) {
    const { family, stretch, weight } = profile.displayFont;
    // After the theme's own face (if any), then Geologica and the system stack.
    const stack = new Map(builtValues('build/css/variables.css', { raw: true })).get('--typography-display-display-s-font') ?? 'Geologica, sans-serif';
    shared.set('--font-display', `'${family}', ${profile.font ? `'${profile.font}', ` : ''}${stack}`);
    if (stretch != null) shared.set('--display-stretch', `${stretch}%`);
    if (weight != null) shared.set('--display-weight', String(weight));
  }

  // Heavy display face (tok-display-heavy): the theme's Latin face for the
  // font-display-heavy utility, followed by its matching Rubik Black for
  // Cyrillic (fonts.css declares one size-adjusted family per Latin face).
  if (profile.displayHeavyFont) {
    const HEAVY = { 'Bowlby One': 'Bowlby', 'Rammetto One': 'Rammetto', 'Paytone One': 'Paytone', 'Fredoka Heavy': 'Fredoka' };
    const pair = HEAVY[profile.displayHeavyFont];
    if (!pair) problems.push(`${profile.name}: displayHeavyFont must be one of ${Object.keys(HEAVY).join(', ')}`);
    else shared.set('--font-display-heavy', `'${profile.displayHeavyFont}', 'Theya Heavy Cyrillic ${pair}', Geologica, sans-serif`);
  }

  // Serif italic (Maria 12.12): each theme's own face for HeroAccent's serif
  // line. The fonts ship Latin only, so Cyrillic falls through to EB
  // Garamond, Theya's shared serif (and the base theme's face).
  // plainAccent wins: no second face at all.
  if (profile.serifFont && !profile.plainAccent) {
    const SERIF_FONTS = ['Instrument Serif', 'Newsreader', 'Fraunces', 'DM Serif Display', 'Cormorant Garamond', 'Crimson Pro', 'Literata', 'EB Garamond'];
    if (!SERIF_FONTS.includes(profile.serifFont)) problems.push(`${profile.name}: serifFont must be one of ${SERIF_FONTS.join(', ')} (and in fonts/fonts.css)`);
    else shared.set('--font-display-serif', `'${profile.serifFont}', 'EB Garamond', ui-serif, Georgia, serif`);
  }

  // Landing title weight (Maria 12.12: heavier first lines in ember and ash).
  // A raw weight of the theme's heading face, inside its loaded range.
  if (profile.displayTitleWeight != null) {
    const w = profile.displayTitleWeight;
    const [lo, hi] = HEADING_WEIGHTS[profile.headingFont] ?? [100, 900];
    if (!Number.isInteger(w) || w < lo || w > hi) problems.push(`${profile.name}: displayTitleWeight ${w} is outside ${profile.headingFont ?? 'the face'}'s ${lo}–${hi}`);
    else shared.set('--display-title-weight', String(w));
  }

  // Gradient canvas (gr-01): `data-canvas="gradient"` paints
  // --gradient-canvas; white text and glass lie on it in both modes.
  if (profile.gradient) {
    const { base, spots = [], ink } = profile.gradient;
    const inner = spots.filter((s) => !s.bloom);
    const colors = [base, ...inner.map((s) => s.color)];
    if (!colors.every(isHex) || !spots.every((s) => isHex(s.color)) || (ink != null && !isHex(ink))) problems.push(`${profile.name}: gradient colors must be #rrggbb`);
    else {
      // Glass (see gradient-canvas.css): backdrop brightness GLASS_DIM, then
      // white at GLASS_ALPHA. Dark ink: no dimming, white 20%.
      const GLASS_DIM = ink ? 1 : 0.85, GLASS_ALPHA = ink ? 0.2 : 0.12;
      const inkColor = ink ?? '#ffffff';
      const glassOver = (hex) => '#' + hexToRgb(hex).map((c) => Math.round((c * GLASS_DIM * (1 - GLASS_ALPHA) + GLASS_ALPHA) * 255).toString(16).padStart(2, '0')).join('');
      for (const c of colors) {
        for (const [where, bg] of [['', c], [' under glass', glassOver(c)]]) {
          const r = contrast(inkColor, bg);
          if (r < 4.5) {
            const id = `gradient: ${ink ? `ink ${ink}` : 'white'} on ${c}${where}`;
            const msg = `${profile.name}: ${id} ${r.toFixed(2)}:1 (< 4.5)`;
            (profile.accept ?? []).includes(id) ? accepted.push(msg) : problems.push(msg);
          }
        }
      }
      const layer = ({ color, at = '50% 50%', size = '60% 60%' }) => `radial-gradient(${size} at ${at} in oklab, ${color}, ${color}00)`;
      const flat = `linear-gradient(${base}, ${base})`;
      shared.set('--gradient-canvas-base', base);
      shared.set('--gradient-canvas', [...inner.map(layer), flat].join(', '));
      // Blooms on top of the mesh, where they are.
      if (spots.some((s) => s.bloom)) shared.set('--gradient-canvas-blooms', [...spots.filter((s) => s.bloom).map(layer), ...inner.map(layer), flat].join(', '));
      // Shadow under white cards on the canvas: the darkest canvas color, not gray.
      const darkest = colors.reduce((a, b) => (luminance(a) <= luminance(b) ? a : b));
      shared.set('--gradient-canvas-shadow', darkest);
      // The canvas's ink set (gradient-canvas.css reads it). Every gradient
      // theme writes the whole set, so a theme nested in another one (the
      // Presets story) never inherits the outer theme's ink. The CSS
      // defaults are the fallback for themes without a gradient: the flat
      // primary with the theme's on-primary ink.
      const inkHex = ink ?? '#ffffff';
      const a = (alpha) => `color-mix(in srgb, ${inkHex} ${alpha}%, transparent)`;
      shared.set('--gradient-ink', inkHex);
      shared.set('--gradient-ink-line', a(30));
      shared.set('--gradient-ink-line-subtler', a(18));
      shared.set('--gradient-ink-focus', a(85));
      shared.set('--gradient-ink-track', ink ? a(14) : a(22));
      shared.set('--gradient-glass-bg', `rgb(255 255 255 / ${GLASS_ALPHA})`);
      shared.set('--gradient-glass-bg-hover', `rgb(255 255 255 / ${ink ? 0.3 : 0.18})`);
      shared.set('--gradient-glass-bg-pressed', `rgb(255 255 255 / ${ink ? 0.14 : 0.08})`);
      shared.set('--gradient-glass-border', `rgb(255 255 255 / ${ink ? 0.45 : 0.3})`);
      shared.set('--gradient-glass-filter', GLASS_DIM === 1 ? 'blur(24px)' : `blur(24px) brightness(${GLASS_DIM})`);
      // Filled button: a white pill with the canvas's darkest color as text,
      // or (dark ink) an ink pill with white text.
      shared.set('--gradient-pill-bg', ink ? inkHex : '#ffffff');
      shared.set('--gradient-pill-bg-hover', ink ? a(88) : 'rgb(255 255 255 / 0.9)');
      shared.set('--gradient-pill-bg-pressed', ink ? a(78) : 'rgb(255 255 255 / 0.8)');
      shared.set('--gradient-pill-text', ink ? '#ffffff' : darkest);
      // Under cards on a bright ground the darkest spot is still light:
      // tint the shadow with the ink instead.
      if (ink) shared.set('--gradient-canvas-shadow', ink);
    }
  }

  const light = modeBlock('light');
  const dark = modeBlock('dark');
  const primitives = Object.entries(ramps).flatMap(([family, steps]) => Object.entries(steps).map(([step, value]) => `  --color-${family}-${step}: ${value};`));
  const decl = (map) => [...map].map(([k, v]) => `  ${k}: ${v};`).join('\n');
  const summary = full
    ? `primary ${profile.primary}${profile.neutral ? `, neutrals ${profile.neutral.hue}° ×${profile.neutral.chroma ?? 1}` : ''}`
    : `hue ${profile.hue}°, chroma ×${profile.chroma ?? 1}`;
  const radiusNote = profile.radius && (profile.radius.steps ? `radius ${Object.entries(profile.radius.steps).map(([k, v]) => `${k} ${v}`).join(' / ')}px` : profile.radius.anchor ? `radius ${Object.entries(profile.radius.anchor).map(([k, v]) => `${k} = ${v}px`).join('')}` : `radius ×${profile.radius.scale ?? 1}`);
  const extras = [profile.font && `font ${profile.font}`, profile.headingFont && `headings ${profile.headingFont}`, radiusNote && `${radiusNote}${profile.radius.button ? `, buttons ${profile.radius.button}` : ''}`].filter(Boolean).join(', ');
  exported.push({
    name: profile.name,
    description: profile.description ?? '',
    primitives: Object.fromEntries(Object.entries(ramps).flatMap(([family, steps]) => Object.entries(steps).map(([step, value]) => [`--color-${family}-${step}`, value]))),
    shared: Object.fromEntries(shared),
    light: Object.fromEntries(light),
    dark: Object.fromEntries(dark),
  });
  css.push(
    `/* ${profile.name}: ${summary}${extras ? `, ${extras}` : ''}${profile.description ? ` — ${profile.description}` : ''} */`,
    `[data-brand='${profile.name}'] {\n${primitives.join('\n')}${shared.size ? `\n${decl(shared)}` : ''}\n${decl(light)}\n}`,
    `[data-theme='dark'][data-brand='${profile.name}'],\n[data-theme='dark'] [data-brand='${profile.name}'] {\n${decl(dark)}\n}`,
    // A dark island inside a light branded page (SectionPanel tone="inverse",
    // contentTheme="dark", a dark top bar): Theya's variables-dark.css
    // re-declares every token on [data-theme='dark'], radii and weights
    // included, so the island repeats the theme's own primitives, shared
    // values and dark colors.
    `[data-brand='${profile.name}'] [data-theme='dark'] {\n${primitives.join('\n')}${shared.size ? `\n${decl(shared)}` : ''}\n${decl(dark)}\n}`,
    // And a light island inside a dark branded page (SectionPanel
    // contentTheme="light": dark text on a light picture): variables.css
    // re-declares every token on [data-theme='light'] too, so the island
    // repeats the theme's primitives, shared values and light colors.
    `[data-brand='${profile.name}'] [data-theme='light'] {\n${primitives.join('\n')}${shared.size ? `\n${decl(shared)}` : ''}\n${decl(light)}\n}`,
  );
  // `grid`: the theme's own column grid (FUME's 18 columns, 06.12), per
  // breakpoint of display.json; what it leaves out keeps Theya's grid.
  // :root[data-brand] outranks display.css's :root, which loads later.
  // `bigHeadingCaps`: big titles (heading-2xl, 3xl and the display sizes,
  // breakpoint variants included) in capitals with a little tracking, so a
  // condensed face's letters don't touch, and tight leading, as capitals
  // have no descenders (Maria 23.12, iris). A rule, not a
  // variable: a theme without it keeps each heading's own case and tracking.
  if (profile.bigHeadingCaps) {
    const tracking = typeof profile.bigHeadingCaps === 'string' ? profile.bigHeadingCaps : '0.03em';
    css.push(`[data-brand='${profile.name}'] :is(.font-landing, .font-display-serif):is([class*='text-heading-2xl'], [class*='text-heading-3xl'], [class*='text-display-']) {\n  text-transform: uppercase;\n  letter-spacing: ${tracking};\n  line-height: 1;\n}`, `[data-brand='${profile.name}'] :is(.font-landing, .font-display-serif):is([class*='text-heading-2xl'], [class*='text-heading-3xl'], [class*='text-display-']) [data-slot='hero-accent'] {\n  letter-spacing: inherit;\n}`);
  }
  const gridCss = profileGrid(profile);
  if (gridCss) {
    css.push(gridCss);
    exported.at(-1).grid = profile.grid;
  }
}

if (deprecations.length) console.error(`${EXTERNAL ? 'theya-theme' : 'profiles'}: deprecated tokens in use:\n  ${[...new Set(deprecations)].join('\n  ')}`);
if (EXTERNAL) {
  const name = profiles[0].name;
  const header = `/**\n * Theme "${name}" — generated by theya-theme from ${path.basename(EXTERNAL_IN)} against @theya/tokens. Do not edit.\n * Load after Theya's styles; use <html data-brand="${name}"> (with data-theme="dark" for dark).\n */`;
  const out = [header, ...css.slice(1)].join('\n\n') + '\n';
  if (accepted.length) console.error(`theya-theme: accepted deviations:\n  ${accepted.join('\n  ')}`);
  if (problems.length) {
    console.error(`theya-theme: the theme fails Theya's checks, nothing written:\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  const outFile = argValue('--out');
  if (outFile) {
    fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
    fs.writeFileSync(path.resolve(outFile), out);
    console.error(`theya-theme: ${name} → ${outFile}`);
  } else process.stdout.write(out);
  const jsonFile = argValue('--json');
  const data = JSON.stringify({ $comment: `Generated by theya-theme. CSS var → value for theme "${name}".`, ...exported[0] }, null, 2) + '\n';
  // Native apps: touch targets, margins, font scale and this theme's
  // elevation as iOS / Android shadows (PROFILES.md, "Values for a native app").
  // Only in --json; --dtcg reads `data`, which stays CSS vars only.
  const t = exported[0];
  const themeVars = (mode) => ({ ...Object.fromEntries(mode === 'dark' ? builtDark : builtLight), ...t.primitives, ...t.shared, ...t[mode] });
  const withMobile = JSON.stringify({ $comment: `Generated by theya-theme. CSS var → value for theme "${name}"; \`mobile\` holds values for native apps.`, ...t, mobile: mobileValues(read('src/mobile/mobile.json'), { light: themeVars('light'), dark: themeVars('dark') }) }, null, 2) + '\n';
  if (jsonFile) fs.writeFileSync(path.resolve(jsonFile), withMobile);
  const dtcgDir = argValue('--dtcg');
  if (dtcgDir) {
    // The same DTCG export Theya runs for its own themes, for this one only.
    const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'theya-theme-')), `${name}.json`);
    fs.writeFileSync(tmp, data);
    const run = spawnSync(process.execPath, [path.join(ROOT, 'scripts/build-dtcg.mjs'), '--profile', tmp, '--out', path.resolve(dtcgDir)], { stdio: 'inherit' });
    if (run.status !== 0) process.exit(run.status ?? 1);
  }
  process.exit(0);
}

fs.mkdirSync(path.join(ROOT, 'build/css'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build/css/profiles.css'), css.join('\n\n') + '\n');
// The same overrides as data, for the DTCG / Tokens Studio export (build-dtcg.mjs).
fs.writeFileSync(path.join(ROOT, 'build/css/profiles.json'), JSON.stringify({ $comment: 'Generated by scripts/build-profiles.mjs. CSS var → value per profile.', profiles: exported }, null, 2) + '\n');
console.log(`profiles: ${profiles.map((p) => p.name).join(', ') || 'none'} → build/css/profiles.css, profiles.json`);
if (accepted.length) console.log(`  accepted deviations:\n    ${accepted.join('\n    ')}`);
if (problems.length) {
  console.error(`Profile problems:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
