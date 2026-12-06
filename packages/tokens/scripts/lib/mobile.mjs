/**
 * Mobile values for native apps (src/mobile/mobile.json), resolved for one
 * theme: the static values plus each elevation level as an iOS single-layer
 * shadow, an Android elevation, and the web's box-shadow string (React
 * Native 0.76+ on the New Architecture takes it as `boxShadow` as is).
 *
 * iOS draws one shadow per view, so the web's layers are folded into one:
 * opacity = sum of the layers' alphas, offset and radius = their
 * alpha-weighted averages (radius = blur / 2, as iOS measures it). Spread-only
 * rings (0 0 0 1px) are hairlines, not shadows: left out; use a border.
 */
const LEVELS = ['xs', 'sm', 'md', 'lg', 'xl'];
const r1 = (n) => Math.round(n * 2) / 2;
const r3 = (n) => Math.round(n * 1000) / 1000;

const px = (v) => Number(String(v).replace(/px$/, ''));
const flat = (node) => (node && typeof node === 'object' && 'value' in node ? node.value : Object.fromEntries(Object.entries(node).filter(([k]) => k !== 'description').map(([k, v]) => [k, flat(v)])));

function layers(boxShadow) {
  const out = [];
  for (const m of String(boxShadow).matchAll(/(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)[\s,/]+([\d.]+)\s*\)/g)) {
    const [x, y, blur, spread, r, g, b, a] = m.slice(1).map(Number);
    out.push({ x, y, blur, spread, r, g, b, a });
  }
  return out;
}

const hex = ({ r, g, b }) => `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;

/** One elevation level → { ios, android, boxShadow }. */
function elevation(boxShadow, dp) {
  const ls = layers(boxShadow).filter((l) => l.blur > 0);
  if (!ls.length) return null;
  const sum = ls.reduce((s, l) => s + l.a, 0);
  const avg = (f) => ls.reduce((s, l) => s + l.a * f(l), 0) / sum;
  const color = hex(ls.at(-1));
  return {
    ios: { shadowColor: color, shadowOpacity: r3(Math.min(1, sum)), shadowRadius: r1(avg((l) => l.blur) / 2), shadowOffset: { width: r1(avg((l) => l.x)), height: r1(avg((l) => l.y)) } },
    android: { elevation: dp, shadowColor: color },
    boxShadow,
  };
}

/** source = src/mobile/mobile.json; vars = { light: Map|obj, dark: Map|obj } of CSS var → value. */
export function mobileValues(source, vars) {
  const m = flat(source.mobile);
  const get = (mode, name) => (vars[mode] instanceof Map ? vars[mode].get(name) : vars[mode][name]);
  const out = {
    touchTarget: { ios: px(m['touch-target'].ios), android: px(m['touch-target'].android), min: px(m['touch-target'].min) },
    screenMargin: px(m['screen-margin']),
    bottomBarExtra: px(m['bottom-bar-extra']),
    fontScaleMax: m['font-scale-max'],
    elevation: {},
  };
  for (const mode of ['light', 'dark']) {
    out.elevation[mode] = {};
    for (const level of LEVELS) {
      const v = get(mode, `--elevation-${level}`);
      if (v) out.elevation[mode][level] = elevation(v, m['elevation-android'][level]);
    }
  }
  return out;
}
