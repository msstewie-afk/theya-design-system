// Metric comparison for `figma-visual-diff.mjs --metrics`: the geometry,
// text styles and colour bindings of a Figma variant (from metrics.figma.js)
// against the element Storybook renders for it. No images: works without a
// Figma token and without the asset proxy.
//
// Colours are checked by binding, not by value: the Figma layer's variable,
// read as the matching CSS custom property in the rendered page, must give
// the colour the code paints. A palette change (new yellows) therefore
// doesn't make every binding fail; only a layer bound to the wrong token, or
// not bound at all, does.

/** Runs in the page: measures `[data-fv-target]` and its texts. */
export function measureInPage() {
  let el = document.querySelector('[data-fv-target]');
  // Which box to measure. window.__fvFigma (set by the caller) is the
  // Figma variant's root: its size and whether it paints a fill or stroke.
  // - Figma's root paints (a field's frame, a badge's pill): measure the box
  //   in code that paints too and has the same size (±2px), searching the
  //   target and its descendants; the field's own wrapper often paints
  //   nothing in code.
  // - Figma's root paints nothing (a label + field stack, a button group):
  //   measure the target itself.
  const fig = window.__fvFigma ?? {};
  const paints = (n) => {
    const s = getComputedStyle(n);
    return parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none' || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor);
  };
  if (fig.paints) {
    const fits = (n) => {
      const r = n.getBoundingClientRect();
      return Math.abs(r.width - fig.w) <= 2 && Math.abs(r.height - fig.h) <= 2;
    };
    const cands = [el, ...el.querySelectorAll('*')];
    const hit = cands.find((n) => paints(n) && fits(n)) ?? (!paints(el) ? cands.find((n) => paints(n) && (() => { const r = n.getBoundingClientRect(), e = el.getBoundingClientRect(); return Math.abs(r.width - e.width) <= 1 && Math.abs(r.height - e.height) <= 1; })()) : null);
    // No same-size painted box (a bar inside a wider story frame): the first
    // painted box inside the target.
    if (hit) el = hit;
    else if (!paints(el)) {
      // ...but only a box that covers most of the target, not an indicator line.
      const er = el.getBoundingClientRect();
      const big = (n) => { const r = n.getBoundingClientRect(); return r.width * r.height >= 0.5 * er.width * er.height; };
      el = cands.find((n) => paints(n) && big(n)) ?? el;
    }
  }
  const cs = getComputedStyle(el);
  const px = (v) => Math.round(parseFloat(v) * 100) / 100 || 0;
  const b = el.getBoundingClientRect();
  // A probe in the target's own subtree resolves custom properties the way
  // the component sees them (data-theme / data-surface scopes included).
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  // Void elements (an input picked as the painted box) render no children.
  const host = /^(INPUT|TEXTAREA|IMG|SELECT|svg)$/i.test(el.tagName) ? el.parentElement : el;
  host.appendChild(probe);
  const resolve = (cssVar) => {
    probe.style.color = '';
    probe.style.color = `var(${cssVar}, rgb(1, 2, 3))`;
    const c = getComputedStyle(probe).color;
    return c === 'rgb(1, 2, 3)' ? null : c;
  };
  const root = {
    w: px(b.width),
    h: px(b.height),
    display: cs.display,
    void: /^(INPUT|TEXTAREA|IMG|SELECT)$/i.test(el.tagName),
    pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(px),
    gap: /flex|grid/.test(cs.display) ? px(cs.flexDirection?.startsWith('column') ? cs.rowGap : cs.columnGap) : null,
    kids: [...el.children].filter((c) => c !== probe && getComputedStyle(c).display !== 'none').length,
    radius: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px),
    border: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(px),
    borderColor: cs.borderTopColor,
    shadow: cs.boxShadow,
    bg: cs.backgroundColor,
  };
  // Texts: every element that holds visible text of its own.
  const texts = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const host = t.parentElement;
    if (!t.textContent.trim() || seen.has(host)) continue;
    const hs = getComputedStyle(host);
    const hb = host.getBoundingClientRect();
    if (hs.visibility === 'hidden' || hb.width < 1 || hb.height < 1) continue;
    seen.add(host);
    // SVG text (chart axes) is painted with fill, and has no line box.
    const svg = host instanceof SVGElement;
    // Fira Code has no weight under 300: mono at the body weight (275) renders as 300.
    const weight = /fira|mono/i.test(hs.fontFamily) ? Math.max(300, Number(hs.fontWeight)) : Number(hs.fontWeight);
    texts.push({ text: host.textContent.trim().slice(0, 60), size: px(hs.fontSize), lh: svg || hs.lineHeight === 'normal' ? 'normal' : px(hs.lineHeight), weight, color: svg ? hs.fill : hs.color });
  }
  // Field text lives in the control's value or placeholder, not in a text
  // node. A placeholder is painted in ::placeholder's colour.
  for (const inp of el.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea')) {
    const ib = inp.getBoundingClientRect();
    if (ib.width < 1 || ib.height < 1) continue;
    const s = getComputedStyle(inp);
    const value = inp.value?.trim();
    const text = value || inp.placeholder?.trim();
    if (!text) continue;
    const color = value ? s.color : getComputedStyle(inp, '::placeholder').color;
    texts.push({ text: text.slice(0, 60), size: px(s.fontSize), lh: s.lineHeight === 'normal' ? 'normal' : px(s.lineHeight), weight: Number(s.fontWeight), color });
  }
  // window.__fvWanted: the custom properties this variant's Figma bindings
  // name (set by the caller just before).
  const colors = Object.fromEntries((window.__fvWanted ?? []).map((v) => [v, resolve(v)]));
  probe.remove();
  return { root, texts, colors };
}

export const cssVarOf = (figmaName) => (figmaName ? `--color-${figmaName.replace(/\//g, '-')}` : null);

const rgba = (s) => {
  const m = String(s).match(/[\d.]+/g)?.map(Number) ?? [];
  return { r: m[0], g: m[1], b: m[2], a: m.length > 3 ? m[3] : 1 };
};
const sameColor = (a, b) => {
  if (!a || !b) return false;
  const x = rgba(a);
  const y = rgba(b);
  return Math.abs(x.r - y.r) <= 1 && Math.abs(x.g - y.g) <= 1 && Math.abs(x.b - y.b) <= 1 && Math.abs(x.a - y.a) <= 0.02;
};
const transparent = (s) => !s || rgba(s).a === 0;
const near = (a, b, tol = 1) => Math.abs(a - b) <= tol;

/** The CSS custom properties a Figma variant's bindings need resolved. */
export const figmaRootInfo = (fv) => ({ w: fv.root.w, h: fv.root.h, paints: Boolean(fv.root.fill || fv.root.stroke) });

export function wantedVars(fv) {
  const names = [fv.root.fill?.var, fv.root.stroke?.var, ...fv.texts.map((t) => t.fill?.var)];
  return [...new Set(names.filter(Boolean).map(cssVarOf))];
}

/** Compares one Figma variant with its measured element; returns findings. */
export function compareMetrics(fv, code) {
  const out = [];
  const add = (kind, what, figma, codeVal) => out.push({ kind, what, figma, code: codeVal });
  const F = fv.root;
  const C = code.root;
  // Size: the story gets the Figma frame's width, so width only tells
  // something for hugging components (width: false) — compare it anyway,
  // a fill component that ends up wider than its frame is a finding too.
  // 2px: the same text is up to ~2px wider or narrower in Figma than in the
  // browser (glyph advances round differently); padding and text size are
  // compared on their own below.
  if (!near(F.w, C.w, 2)) add('geometry', 'width', F.w, C.w);
  if (!near(F.h, C.h)) add('geometry', 'height', F.h, C.h);
  // A radius on a box that paints nothing, in both, can't be seen.
  const codePaints = !transparent(C.bg) || Math.max(...C.border) > 0 || (C.shadow && C.shadow !== 'none' && !/^(rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?)+$/.test(C.shadow));
  const figmaPaints = Boolean(F.fill || F.stroke);
  // Figma's root paints nothing but the code box does: in Figma the box is a
  // child frame (a field inside its label stack), which isn't measured — its
  // fill and radius can't be compared here.
  const paintOnChild = !figmaPaints && codePaints;
  if (F.pad && C.pad && /flex|grid/.test(C.display) && !C.void && !paintOnChild) {
    const sides = ['top', 'right', 'bottom', 'left'];
    // Padding is only comparable when the code root draws the same box
    // (flex/grid container): a Figma auto-layout frame often maps to a
    // wrapper's padding in code, which shows up as a width/height finding.
    F.pad.forEach((p, i) => {
      if (!near(p, C.pad[i])) add('geometry', `padding-${sides[i]}`, p, C.pad[i]);
    });
  }
  if (F.layout && C.gap != null && C.kids > 1 && !paintOnChild && !near(F.gap, C.gap)) add('geometry', 'gap', F.gap, C.gap);
  if (F.radius != null && figmaPaints) {
    const fr = Array.isArray(F.radius) ? F.radius : [F.radius, F.radius, F.radius, F.radius];
    // A pill is any radius ≥ half the height in both.
    const pill = (r, h) => r >= h / 2 - 0.5;
    const diff = fr.some((r, i) => !(near(r, C.radius[i]) || (pill(r, F.h) && pill(C.radius[i], C.h))));
    if (diff) add('geometry', 'radius', fr.join('/'), C.radius.join('/'));
  }
  // Stroke: a CSS border, or an inset 1px shadow ring (Theya draws many
  // frames that way so they don't add to the size).
  if (F.stroke) {
    const fw = Array.isArray(F.strokeWeight) ? Math.max(...F.strokeWeight) : F.strokeWeight;
    const cw = Math.max(...C.border);
    const ring = /inset/.test(C.shadow) || (C.shadow && C.shadow !== 'none' && /0px 0px 0px 1px/.test(C.shadow));
    if (cw === 0 && !ring) add('geometry', 'stroke', `${fw}px`, 'none');
    else if (cw > 0 && !near(fw, cw, 0.5)) add('geometry', 'stroke width', fw, cw);
    if (F.stroke.var == null) add('binding', 'stroke not bound to a variable', 'unbound', null);
    else if (cw > 0) {
      const v = code.colors[cssVarOf(F.stroke.var)];
      if (v == null) add('binding', 'stroke variable has no CSS token', F.stroke.var, null);
      else if (!sameColor(v, C.borderColor)) add('binding', 'stroke', F.stroke.var, C.borderColor);
    }
  }
  // Fill
  if (F.fill) {
    if (F.fill.var == null) add('binding', 'fill not bound to a variable', 'unbound', C.bg);
    else {
      const v = code.colors[cssVarOf(F.fill.var)];
      if (v == null) add('binding', 'fill variable has no CSS token', F.fill.var, C.bg);
      else if (transparent(C.bg)) {
        if (!transparent(v) && F.fill.opacity > 0.02) add('binding', 'fill in Figma, none in code', F.fill.var, 'transparent');
      } else if (!sameColor(v, C.bg) && F.fill.opacity === 1) add('binding', 'fill', F.fill.var, C.bg);
    }
  } else if (!transparent(C.bg) && !paintOnChild) add('binding', 'fill in code, none in Figma', null, C.bg);
  // Texts, matched by their characters.
  const pool = [...code.texts];
  for (const ft of fv.texts) {
    const i = pool.findIndex((ct) => ct.text === ft.text.trim());
    if (i < 0) continue;
    const ct = pool.splice(i, 1)[0];
    const label = `text "${ft.text.slice(0, 24)}"`;
    if (!near(ft.size, ct.size, 0.25)) add('text', `${label} size`, ft.size, ct.size);
    if (ft.lh !== 'auto' && ct.lh !== 'normal' && !near(ft.lh, ct.lh, 0.5)) add('text', `${label} line height`, ft.lh, ct.lh);
    if (ft.weight !== ct.weight) add('text', `${label} weight`, ft.weight, ct.weight);
    if (ft.fill) {
      if (ft.fill.var == null) add('binding', `${label} colour not bound`, 'unbound', ct.color);
      else {
        const v = code.colors[cssVarOf(ft.fill.var)];
        if (v == null) add('binding', `${label} colour variable has no CSS token`, ft.fill.var, ct.color);
        else if (!sameColor(v, ct.color) && ft.fill.opacity === 1) add('binding', `${label} colour`, ft.fill.var, ct.color);
      }
    }
  }
  return { findings: out, textsMatched: code.texts.length - pool.length, textsFigma: fv.texts.length };
}
