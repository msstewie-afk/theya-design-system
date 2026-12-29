// Figma side of `figma-visual-diff.mjs --metrics` (no REST token, no
// images): for each component set in IDS, the resting variants (same pick
// as the visual diff: no hover / focus / pressed / open, at most MAX, every
// prop value at least once) with their geometry, texts and the variables
// their colours are bound to. Set IDS (from sets.txt), paste into the Figma
// MCP use_figma tool on the Theya file and save the returned `json` into
// <dir>/metrics-<n>.json; the script merges every metrics-*.json in <dir>.
const IDS = [];
const MAX = 10;
const REST = new Set(['default', 'idle', 'closed', 'empty', 'first', 'ask', 'false']);
const parseProps = (name) => Object.fromEntries(name.split(',').map((kv) => kv.trim().split('=')).filter((kv) => kv.length === 2));

const varNames = new Map();
const varName = async (alias) => {
  if (!alias) return null;
  if (!varNames.has(alias.id)) {
    const v = await figma.variables.getVariableByIdAsync(alias.id);
    varNames.set(alias.id, v ? v.name : null);
  }
  return varNames.get(alias.id);
};
// The first visible solid paint and the variable it is bound to.
const paint = async (paints) => {
  if (!Array.isArray(paints)) return null;
  const p = paints.find((x) => x.visible !== false && x.type === 'SOLID' && (x.opacity ?? 1) > 0);
  if (!p) return null;
  return { var: await varName(p.boundVariables?.color), opacity: p.opacity ?? 1 };
};
const round = (n) => (typeof n === 'number' ? Math.round(n * 100) / 100 : n);

async function frameMetrics(n) {
  const m = { w: round(n.width), h: round(n.height) };
  if ('layoutMode' in n && n.layoutMode !== 'NONE') {
    m.layout = n.layoutMode;
    m.pad = [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].map(round);
    m.gap = round(n.itemSpacing);
  }
  if ('cornerRadius' in n) m.radius = n.cornerRadius === figma.mixed ? [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].map(round) : round(n.cornerRadius);
  if ('strokes' in n && n.strokes.some((s) => s.visible !== false)) {
    m.stroke = await paint(n.strokes);
    m.strokeWeight = n.strokeWeight === figma.mixed ? [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight] : round(n.strokeWeight);
  }
  if ('fills' in n) m.fill = await paint(n.fills);
  return m;
}

async function texts(root) {
  const out = [];
  const walk = async (n) => {
    if (n.visible === false) return;
    if (n.type === 'TEXT') {
      if (!n.characters.trim()) return;
      const seg = n.getStyledTextSegments(['fontSize', 'lineHeight', 'fontWeight', 'fills', 'letterSpacing'])[0];
      const lh = seg.lineHeight.unit === 'PIXELS' ? round(seg.lineHeight.value) : seg.lineHeight.unit === 'PERCENT' ? round((seg.lineHeight.value / 100) * seg.fontSize) : 'auto';
      if (out.length >= 25) return;
      out.push({ text: n.characters.slice(0, 60), size: round(seg.fontSize), lh, weight: seg.fontWeight, fill: await paint(seg.fills) });
      return;
    }
    for (const c of n.children ?? []) await walk(c);
  };
  await walk(root);
  return out;
}

function pick(set) {
  let vs = set.type === 'COMPONENT_SET' ? set.children.filter((c) => c.type === 'COMPONENT') : [set];
  vs = vs.filter((v) => {
    const p = parseProps(v.name);
    return ['state', 'open', 'busy'].every((k) => !(k in p) || REST.has(p[k]));
  });
  if (vs.length <= MAX) return vs;
  const seen = new Set();
  const keep = [];
  for (const v of vs) {
    const keys = Object.entries(parseProps(v.name)).map(([k, x]) => `${k}=${x}`);
    if (keys.some((k) => !seen.has(k))) {
      keep.push(v);
      keys.forEach((k) => seen.add(k));
    }
    if (keep.length >= MAX) break;
  }
  return keep;
}

const out = {};
for (const id of IDS) {
  const set = await figma.getNodeByIdAsync(id);
  if (!set || (set.type !== 'COMPONENT_SET' && set.type !== 'COMPONENT')) {
    out[id] = { missing: true };
    continue;
  }
  const variants = [];
  for (const v of pick(set)) variants.push({ id: v.id, name: v.name, root: await frameMetrics(v), texts: await texts(v) });
  out[id] = { name: set.name, variants };
}
return { json: JSON.stringify(out) };
