#!/usr/bin/env node
/**
 * Text contrast scan over every story, light and dark (WCAG 1.4.3).
 *
 * axe's color-contrast rule skips text that is aria-hidden (a count inside a
 * named badge, a decorative label) and gives up on translucent backgrounds.
 * This scan measures what a sighted user sees instead: every visible text
 * node, its color composited with the element's opacity, against the
 * background built up from every translucent layer below it down to an
 * opaque one (or the page). Text 24px+ (or 18.66px+ at weight 700+) needs
 * 3:1, the rest 4.5:1.
 *
 * Skipped, as WCAG exempts them or they can't be measured from CSS:
 * disabled controls and their labels (:disabled, aria-disabled, a disabled
 * fieldset, a <label> whose control is disabled), inert content (inactive
 * carousel slides), pure decoration (a lone separator character), sr-only
 * text, placeholders. Pages are measured once their animations have finished.
 *
 * Text over an image, video, canvas or gradient is measured from pixels: the
 * text is hidden, the area under it screenshotted, and the 5th percentile of
 * the per-pixel contrast (after a 5×5 median, so thin lines drop out) is its
 * ratio (marked "over pixels" in the report).
 *
 *   node scripts/contrast-scan.mjs --url http://localhost:6008 [--only <title-substring>] [--workers 6] [--themes light,dark] [--brands theya,iris,…] [--out report.json]
 *
 * --nontext: WCAG 1.4.11 instead — the parts of controls and indicators that
 * carry their state, each against what is next to it (3:1):
 * - progressbar / meter / slider: the filled part against its track;
 * - switch: the track against the surface (unless it has a 3:1 border), the thumb against the track
 *   (unless a glyph in it or its own edge stands out 3:1);
 * - checkbox / radio (unchecked): the border against the surface;
 * - text fields, textareas, select / combobox triggers: the border against the surface.
 * The focus ring is not measured: its contrast is a library-wide accepted deviation.
 *
 * --ci: findings listed in a11y-kit.config.mjs `contrast.known` (tracked, each with an owner)
 * print as warnings; any other finding fails the run. A known entry the run covered but
 * didn't need is reported, so it is removed with its fix.
 *
 * --record: writes a11y/contrast.json (with --only, just the components scanned; the rest stay), the matrix's "contrast"
 * evidence per component (theya, light + dark), read by scripts/build-a11y.mjs. With
 * --nontext it is 1.4.11's evidence. Re-record after a change that affects colors.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
// The Playwright the test runner uses, so its installed Chromium is found (same as a11y-auto.mjs).
const { chromium } = require(require.resolve('playwright', { paths: [path.dirname(require.resolve('@storybook/test-runner'))] }));

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const URL_BASE = arg('url', 'http://localhost:6008');
const ONLY = arg('only', '');
const WORKERS = Number(arg('workers', '4'));
const THEMES = arg('themes', 'light,dark').split(',');
// --brands theya,iris,…: the same scan in each product theme (data-brand). "theya" is the default look.
const BRANDS = arg('brands', 'theya').split(',');
const OUT = arg('out', '');
const NONTEXT = process.argv.includes('--nontext');
const CI = process.argv.includes('--ci');
const RECORD = process.argv.includes('--record');
// Known, tracked findings (see --ci above).
const KNOWN = ((await import(path.resolve('a11y-kit.config.mjs'))).default.contrast?.known ?? []).filter((k) => (k.kind ?? 'both') === 'both' || k.kind === (NONTEXT ? 'nontext' : 'text'));
/** The known entry a finding group falls under: its title (exact, or a prefix ending in "/"),
 *  brand, mode and, when given, its colours and the part measured. No title: any story. */
const knownFor = (g) =>
  KNOWN.find(
    (k) =>
      (!k.title || (k.title.endsWith('/') ? g.title.startsWith(k.title) : g.title === k.title)) &&
      (!k.brands || k.brands.includes(g.brand)) &&
      (!k.themes || k.themes.includes(g.mode)) &&
      (!k.fg || k.fg === g.fg) &&
      (!k.bg || k.bg === g.bg) &&
      (!k.part || [...g.samples].some((t) => t.includes(k.part))),
  );

const index = await (await fetch(`${URL_BASE}/index.json`)).json();
// --only: one or more comma-separated parts of a story title (as in the a11y-kit scripts).
const ONLY_PARTS = ONLY.split(',').map((s) => s.trim()).filter(Boolean);
const stories = Object.values(index.entries).filter((e) => e.type === 'story' && (!ONLY_PARTS.length || ONLY_PARTS.some((p) => e.title.includes(p))));

/** Runs in the page: every low-contrast text run (or, with nontext, control part) in #storybook-root. */
function scan(nontext) {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { r, g, b, a };
  };
  const over = (top, under) => ({
    r: top.r * top.a + under.r * (1 - top.a),
    g: top.g * top.a + under.g * (1 - top.a),
    b: top.b * top.a + under.b * (1 - top.a),
    a: 1,
  });
  const lum = (c) => {
    const f = (x) => {
      x /= 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const pageBg = parse(getComputedStyle(document.body).backgroundColor);
  const base = pageBg && pageBg.a === 1 ? pageBg : parse(getComputedStyle(document.documentElement).backgroundColor) ?? { r: 255, g: 255, b: 255, a: 1 };

  /** Background under el: translucent layers composited down to the first opaque one. */
  const backgroundOf = (el) => {
    const layers = [];
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage !== 'none') return null;
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a === 1) break;
      }
    }
    let bg = layers.length && layers[layers.length - 1].a === 1 ? layers.pop() : base;
    while (layers.length) bg = over(layers.pop(), bg);
    return bg;
  };
  const hiddenSr = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.clip === 'rect(0px, 0px, 0px, 0px)' || cs.clipPath === 'inset(50%)') return true;
      if (cs.visibility === 'hidden' || cs.display === 'none') return true;
    }
    return false;
  };
  const opacityOf = (el) => {
    let o = 1;
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
    return o;
  };
  const out = [];
  // Kept on the page for measurePixels: the text over pictures and the color math.
  window.__csMedia = [];
  window.__csMath = { over, ratio, hex };
  const root = document.getElementById('storybook-root');
  if (!root) return out;
  if (nontext) {
    const visible = (el) => { const b = el.getBoundingClientRect(); return b.width > 1 && b.height > 1 && !hiddenSr(el); };
    const inactive = (el) => !!el.closest(':disabled, [aria-disabled="true"], fieldset:disabled, [data-disabled], [inert]');
    const colorOf = (c, el) => { const p = parse(c); if (!p || p.a === 0) return null; return over({ ...p, a: p.a * opacityOf(el) }, backgroundOf(el.parentElement) ?? base); };
    const fillOf = (el) => { const p = parse(getComputedStyle(el).backgroundColor); if (!p || p.a === 0) return null; return over({ ...p, a: p.a * opacityOf(el) }, backgroundOf(el.parentElement) ?? base); };
    // A border, or an inset ring drawn with box-shadow (Tailwind inset-ring: "rgb(...) 0px 0px 0px 1px inset").
    const borderOf = (el) => {
      const cs = getComputedStyle(el);
      if (parseFloat(cs.borderTopWidth) >= 1 && cs.borderTopStyle !== 'none') return colorOf(cs.borderTopColor, el);
      const ring = cs.boxShadow.match(/(rgba?\([^)]*\)) 0px 0px 0px (\d+(?:\.\d+)?)px inset/);
      return ring && parseFloat(ring[2]) >= 1 ? colorOf(ring[1], el) : null;
    };
    const report = (el, what, a, b) => {
      const r = ratio(a, b);
      if (r + 0.005 < 3) out.push({ text: what, ratio: Math.round(r * 100) / 100, need: 3, fg: hex(a), bg: hex(b), hidden: false, path: [el.getAttribute('role') ?? el.tagName.toLowerCase(), el.getAttribute('data-slot') ?? el.closest('[data-slot]')?.getAttribute('data-slot') ?? ''].filter(Boolean).join(' in ') });
    };
    const surfaceOf = (el) => backgroundOf(el.parentElement) ?? base;
    for (const el of root.querySelectorAll('[role=progressbar], [role=meter], [role=slider]')) {
      if (!visible(el) || inactive(el)) continue;
      // The track is the element (or, for a slider thumb, its track's parent); the fill is a descendant with a different color.
      // Radix Slider: the thumb sits in a wrapper inside the root, next to the track.
      const track = el.getAttribute('role') === 'slider' ? el.parentElement?.parentElement ?? null : el;
      if (!track) continue;
      // Every track inside (one bar, or one per segment) is a box with a fill of its own whose child has another fill.
      for (const t of [track, ...track.querySelectorAll('*')]) {
        // A gradient track (ColorPicker hue / alpha channels) shows the scale itself, not an amount.
        if (!visible(t) || !fillOf(t) || getComputedStyle(t).backgroundImage !== 'none') continue;
        const fill = [...t.children].find((n) => visible(n) && fillOf(n) && hex(fillOf(n)) !== hex(fillOf(t)));
        if (fill) report(el, 'fill against its track', fillOf(fill), fillOf(t));
      }
    }
    for (const el of root.querySelectorAll('[role=switch]')) {
      if (!visible(el) || inactive(el)) continue;
      const trackColor = fillOf(el) ?? surfaceOf(el);
      const border = borderOf(el);
      if (!(border && ratio(border, surfaceOf(el)) >= 3)) report(el, 'track against the surface', trackColor, surfaceOf(el));
      const thumb = [...el.querySelectorAll('*')].find((n) => visible(n) && fillOf(n));
      // A glyph in the thumb (Switch's check) that stands out from the thumb carries the state by itself.
      const glyph = thumb && [...thumb.querySelectorAll('svg')].find((g) => visible(g) && Number(getComputedStyle(g).opacity) > 0.5);
      const marked = glyph && ratio(colorOf(getComputedStyle(glyph).color, glyph) ?? fillOf(thumb), fillOf(thumb)) >= 3;
      // So does an edge on the thumb (border or inset ring) that stands out from the track.
      const edge = thumb && borderOf(thumb);
      const outlined = edge && ratio(edge, trackColor) >= 3;
      if (thumb && !marked && !outlined) report(el, 'thumb against the track', fillOf(thumb), trackColor);
    }
    for (const el of root.querySelectorAll('[role=checkbox], [role=radio], input[type=checkbox], input[type=radio]')) {
      if (!visible(el) || inactive(el) || el.getAttribute('aria-checked') === 'true' || el.getAttribute('data-state') === 'checked' || el.checked) continue;
      // Card-like options (a whole row is the radio) are judged by review, not here.
      const b = el.getBoundingClientRect();
      if (b.width > 32 || b.height > 32) continue;
      // A box with a fill that already stands out (the white box on a primary bulk bar) needs no border.
      const box = fillOf(el);
      if (box && ratio(box, surfaceOf(el)) >= 3) continue;
      const border = borderOf(el);
      if (border) report(el, 'unchecked border against the surface', border, surfaceOf(el));
    }
    for (const el of root.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=range]), textarea, button[role=combobox], [data-slot=select-trigger]')) {
      if (!visible(el) || inactive(el)) continue;
      // The visible box can be a wrapper (InputGroup, a field with icons): measure the nearest bordered box.
      let box = el;
      for (let i = 0; i < 3 && box && !borderOf(box); i++) box = box.parentElement;
      if (!box || box === root) continue;
      const border = borderOf(box);
      const surface = surfaceOf(box);
      const field = fillOf(box);
      // A filled field whose fill already stands out at 3:1 doesn't need the border.
      if (field && ratio(field, surface) >= 3) continue;
      if (border) report(el, 'field border against the surface', border, surface);
    }
    return out;
  }
  // Pictures and gradients that can sit under text without being its ancestor:
  // media elements, and layers painted with background-image (ImageGround's picture).
  function* ancestors(el) { for (let n = el; n && n !== root; n = n.parentElement) yield n; }
  // The nearest ancestor (or the element) with an opaque background color.
  const opaqueBox = (el) => { for (const n of ancestors(el)) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c.a === 1) return n; } return null; };
  const painted = [...root.querySelectorAll('*')].filter((n) => /^(IMG|VIDEO|CANVAS|PICTURE)$/.test(n.tagName) || getComputedStyle(n).backgroundImage !== 'none');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const text = t.textContent.trim();
    const el = t.parentElement;
    if (!text || !el || seen.has(el)) continue;
    seen.add(el);
    if (el.closest(':disabled, [aria-disabled="true"], fieldset:disabled, [data-disabled], [inert]')) continue;
    // Sonner fades toasts in and out on its own timers, and dims the ones
    // stacked under the front toast: only a settled, front toast is measured.
    const toast = el.closest('[data-sonner-toast]');
    if (toast && (toast.getAttribute('data-removed') === 'true' || toast.getAttribute('data-mounted') !== 'true' || (toast.getAttribute('data-front') !== 'true' && toast.getAttribute('data-expanded') !== 'true'))) continue;
    const label = el.closest('label');
    const control = label?.control;
    if (control && (control.disabled || control.getAttribute('aria-disabled') === 'true' || control.hasAttribute('data-disabled'))) continue;
    // A block whose every control is disabled (a disabled Dropzone or InputOTP):
    // its text belongs to an inactive component.
    let box = el;
    for (let i = 0; i < 6 && box && !box.querySelector('input, button, select, textarea, [role=button]'); i++) box = box.parentElement;
    if (box && box.querySelector(':disabled, [aria-disabled="true"]') && !box.querySelector('input:not(:disabled), button:not(:disabled), select:not(:disabled), textarea:not(:disabled)')) continue;
    // Color specimens on Foundations, excluded from axe the same way.
    if (el.closest('[data-swatch-label]')) continue;
    // A lone separator glyph (Breadcrumb "/", DotSeparator "·") is decoration.
    if (/^[·•/|—–\-]$/.test(text)) continue;
    if (el.closest('svg, script, style, template')) continue;
    const range = document.createRange();
    range.selectNodeContents(t);
    const rect = range.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2 || hiddenSr(el)) continue;
    const cs = getComputedStyle(el);
    const o = opacityOf(el);
    if (o < 0.05) continue;
    const fg0 = parse(cs.color);
    if (!fg0) continue;
    const size = parseFloat(cs.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
    const need = large ? 3 : 4.5;
    const path = [el.tagName.toLowerCase(), el.getAttribute('data-slot') ?? el.closest('[data-slot]')?.getAttribute('data-slot') ?? ''].filter(Boolean).join(' in ');
    // Text laid over a picture or a gradient: its real background is pixels, not CSS.
    // It is measured from a screenshot with the text hidden (see measurePixels below).
    // Text painted by its own background (background-clip: text, a gradient headline) has no
    // separate ground to measure: skipped, as before.
    if ([...ancestors(el)].some((n) => /text/.test(getComputedStyle(n).backgroundClip + getComputedStyle(n).webkitBackgroundClip))) continue;
    const bg = backgroundOf(el);
    // A picture only counts when it sits inside the text's nearest opaque box: an opaque button
    // or card over a map or photo is the text's real ground, the picture under it is not.
    const box0 = opaqueBox(el);
    const overMedia = !bg || painted.some((m) => {
      const b = m.getBoundingClientRect();
      // It must lie under most of the text: a thin line crossing a label (Scheduler's
      // now-line) or an icon next to it is not the text's ground.
      const ix = Math.min(b.right, rect.right) - Math.max(b.left, rect.left), iy = Math.min(b.bottom, rect.bottom) - Math.max(b.top, rect.top);
      return ix > 0 && iy > 0 && ix * iy >= 0.5 * rect.width * rect.height && !m.contains(el) && (!box0 || box0.contains(m));
    });
    if (overMedia) {
      window.__csMedia.push({ node: t, el, fg: { ...fg0, a: fg0.a * o }, need, text: text.slice(0, 40), hidden: !!el.closest('[aria-hidden="true"]'), path });
      el.setAttribute('data-cs-media', '');
      continue;
    }
    const fg = over({ ...fg0, a: fg0.a * o }, bg);
    const r = ratio(fg, bg);
    if (r + 0.005 < need) {
      out.push({
        text: text.slice(0, 40),
        ratio: Math.round(r * 100) / 100,
        need,
        fg: hex(fg),
        bg: hex(bg),
        hidden: !!el.closest('[aria-hidden="true"]'),
        path,
      });
    }
  }
  return out;
}

/**
 * Text over a picture, video, canvas or gradient (ImageGround, a hero photo): the scan
 * can't build its background from CSS, so it is read from pixels. The text is made
 * transparent, the area under each text node is screenshotted, and every pixel is
 * compared with the text color composited over it. The 5th percentile is the ratio:
 * the darkest (or lightest) 5% of the ground the letters sit on, not a lone stray pixel.
 */
async function measurePixels(page) {
  const n = await page.evaluate(() => window.__csMedia?.length ?? 0).catch(() => 0);
  if (!n) return [];
  const style = await page.addStyleTag({ content: '[data-cs-media]{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}' });
  await page.waitForTimeout(50);
  const found = [];
  for (let i = 0; i < n; i++) {
    const clip = await page.evaluate((i) => {
      const m = window.__csMedia[i];
      m.el.scrollIntoView({ block: 'center', inline: 'center' });
      const range = document.createRange();
      range.selectNodeContents(m.node);
      // The text's box, cut to every ancestor that clips (a truncated label, a scroller):
      // pixels outside it belong to whatever is next to the text, not under it.
      let { left, top, right, bottom } = range.getBoundingClientRect();
      for (let n = m.el; n && n !== document.body; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
        const b = n.getBoundingClientRect();
        left = Math.max(left, b.left); top = Math.max(top, b.top); right = Math.min(right, b.right); bottom = Math.min(bottom, b.bottom);
      }
      // 2px in from each edge: a text box's edge pixels are often a neighbour's (a line, a border).
      if (right - left > 8) { left += 2; right -= 2; }
      if (bottom - top > 8) { top += 2; bottom -= 2; }
      const x = Math.max(0, Math.floor(left)), y = Math.max(0, Math.floor(top));
      const w = Math.min(innerWidth, Math.ceil(right)) - x, h = Math.min(innerHeight, Math.ceil(bottom)) - y;
      return w >= 2 && h >= 2 ? { x, y, width: w, height: h } : null;
    }, i);
    if (!clip) continue;
    const png = await page.screenshot({ clip, animations: 'disabled' });
    const m = await page.evaluate(async ({ i, b64 }) => {
      const { over, ratio, hex } = window.__csMath;
      const media = window.__csMedia[i];
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      const W = c.width, H = c.height;
      const px = [];
      for (let p = 0; p < d.length; p += 4) {
        const bg = { r: d[p], g: d[p + 1], b: d[p + 2], a: 1 };
        px.push({ r: ratio(over(media.fg, bg), bg), bg });
      }
      // A 5×5 median first: a line up to 2px wide crossing the text (a now-line, a border)
      // drops out, a ground that changes under the letters stays.
      const all = px.map((_, i) => {
        const x = i % W, y = (i / W) | 0, win = [];
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx >= 0 && xx < W && yy >= 0 && yy < H) win.push(px[yy * W + xx]);
        }
        win.sort((a, b) => a.r - b.r);
        return win[win.length >> 1];
      });
      all.sort((a, b) => a.r - b.r);
      const worst = all[Math.floor(all.length * 0.05)];
      return { ratio: worst.r, fg: hex(over(media.fg, worst.bg)), bg: hex(worst.bg), need: media.need, text: media.text, hidden: media.hidden, path: media.path };
    }, { i, b64: png.toString('base64') });
    if (m.ratio + 0.005 < m.need) found.push({ ...m, ratio: Math.floor(m.ratio * 100) / 100, overPixels: true });
  }
  await style.evaluate((n) => n.remove()).catch(() => {});
  return found;
}

const browser = await chromium.launch();
const results = [];
const queue = BRANDS.flatMap((brand) => THEMES.flatMap((t) => stories.map((s) => ({ s, brand, mode: t, theme: brand === 'theya' ? t : `${brand}/${t}`, globals: `theme:${t}${brand === 'theya' ? '' : `;brand:${brand}`}` }))));
await Promise.all(
  Array.from({ length: WORKERS }, async () => {
    let page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { s, theme, brand, mode, globals } = job;
      // A crashed page stays dead: open a fresh one and give the story one more try.
      if (page.isClosed()) page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      try {
        await page.goto(`${URL_BASE}/iframe.html?id=${s.id}&viewMode=story&globals=${globals}`, { waitUntil: 'load', timeout: 20000 });
        await page.waitForSelector('#storybook-root > *', { timeout: 8000 }).catch(() => {});
        // Let play functions and entrance animations settle: wait for every
        // finite animation to finish (infinite ones, like a shimmer, are skipped).
        // Twice: a play function's clicks can start new transitions after the first wait.
        const settle = () =>
          page
            .evaluate(() =>
              Promise.race([
                Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))),
                new Promise((r) => setTimeout(r, 3000)),
              ]),
            )
            .catch(() => {});
        await page.waitForTimeout(400);
        await settle();
        await page.waitForTimeout(600);
        await settle();
        // A toast still sliding in after its mount (Sonner sets data-mounted first).
        await page.waitForTimeout(400);
        // A colour transition caught half-way gives a colour no user rests on
        // (Dropzone's background between states, #306): end the running ones
        // and make any that start during the measurement jump to their end.
        await page.addStyleTag({ content: '*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important}' });
        await page.evaluate(() => { for (const a of document.getAnimations()) if (a instanceof CSSTransition) a.finish(); }).catch(() => {});
        const found = await page.evaluate(scan, NONTEXT);
        if (!NONTEXT) found.push(...(await measurePixels(page)));
        for (const f of found) results.push({ story: s.id, title: s.title, theme, brand, mode, ...f });
      } catch (e) {
        if (/crashed|closed/i.test(String(e)) && !job.retried) {
          await page.close().catch(() => {});
          page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
          queue.push({ ...job, retried: true });
          continue;
        }
        results.push({ story: s.id, title: s.title, theme, error: String(e).slice(0, 160) });
      }
    }
    await page.close();
  }),
);
await browser.close();

const issues = results.filter((r) => !r.error);
// One line per distinct color pair and component: the same badge in ten stories is one finding.
const groups = new Map();
for (const r of issues) {
  const key = `${r.title} | ${r.theme} | ${r.fg} on ${r.bg}`;
  const g = groups.get(key) ?? { ...r, stories: 0, samples: new Set() };
  g.stories += 1;
  g.samples.add(r.text);
  groups.set(key, g);
}
const lines = [...groups.values()].sort((a, b) => a.ratio - b.ratio);
const line = (g) => `${g.ratio.toFixed(2)} < ${g.need}  ${g.theme.padEnd(12)}  ${g.title}  ${g.fg} on ${g.bg}${g.hidden ? '  (aria-hidden)' : ''}${g.overPixels ? '  (over pixels)' : ''}  "${[...g.samples].slice(0, 3).join('", "')}"  [${g.path}]`;
const errors = results.filter((r) => r.error).length;
const summary = `contrast-scan${NONTEXT ? ' (non-text, 1.4.11)' : ''}: ${stories.length} stories × ${THEMES.length} themes × ${BRANDS.length} brand(s)`;
if (CI) {
  const fresh = [], known = new Map();
  for (const g of lines) {
    const k = knownFor(g);
    if (k) known.set(k, [...(known.get(k) ?? []), g]);
    else fresh.push(g);
  }
  for (const g of fresh) console.log(line(g));
  if (known.size) console.log(`\nKnown (warnings, tracked):`);
  for (const [k, gs] of known) console.log(`- ${k.title ?? `${k.fg} on ${k.bg}`}${k.brands ? ` [${k.brands.join(', ')}]` : ''}${k.themes ? ` ${k.themes.join('/')}` : ''}: ${gs.length} finding(s), ${gs[0].ratio.toFixed(2)}–${gs.at(-1).ratio.toFixed(2)}:1 — ${k.why}`);
  // Entries this run covered (its brands and modes, every story) that matched nothing: fixed, so remove them.
  // A job that ran only one of light/dark (CI splits them) hasn't covered an entry
  // that applies to both: it could still match in the other one.
  const covered = (k) => !ONLY && (!k.brands || k.brands.some((b) => BRANDS.includes(b))) && (k.themes ?? ['light', 'dark']).every((t) => THEMES.includes(t));
  const stale = KNOWN.filter((k) => covered(k) && !known.has(k));
  for (const k of stale) console.log(`::warning::contrast known entry matched nothing, remove it: ${k.title ?? `${k.fg} on ${k.bg}`}${k.brands ? ` [${k.brands.join(', ')}]` : ''} — ${k.why}`);
  console.log(`\n${summary}, ${fresh.length} new finding(s), ${[...known.values()].flat().length} known, ${errors} load error(s)`);
  process.exitCode = fresh.length || errors ? 1 : 0;
} else {
  for (const g of lines) console.log(line(g));
  console.log(`\n${summary}, ${lines.length} finding(s), ${errors} load error(s)`);
  process.exitCode = lines.length ? 1 : 0;
}
// --record: the matrix's evidence for 1.4.3 (text) or 1.4.11 (non-text) in a11y/contrast.json,
// per component: stories scanned and the findings of the default look (theya, light and dark).
// A full run only (no --only), so a component missing from the file was not scanned.
if (RECORD) {
  const { context } = await import('../../a11y-kit/src/engine/context.mjs');
  const { outDir, componentTitles } = await context();
  const file = path.join(outDir, 'contrast.json');
  const prev = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { components: {} };
  const criterion = NONTEXT ? '1.4.11' : '1.4.3';
  const nameOf = (title) => componentTitles?.get(title) ?? title.split('/').pop();
  const components = prev.components;
  // A full run replaces every component's record for this criterion; a run with
  // --only replaces just the components it scanned and keeps the rest.
  const scanned = new Set(stories.map((s) => nameOf(s.title)));
  for (const [name, row] of Object.entries(components)) {
    if (ONLY && !scanned.has(name)) continue;
    delete row[criterion]; delete row[`stories:${criterion}`];
  }
  for (const s of stories) {
    const row = (components[nameOf(s.title)] ??= { stories: 0 });
    row[criterion] ??= [];
  }
  const counted = new Set();
  for (const s of stories) {
    const name = nameOf(s.title);
    const key = `${criterion}|${s.id}`;
    if (!counted.has(key)) { counted.add(key); components[name][`stories:${criterion}`] = (components[name][`stories:${criterion}`] ?? 0) + 1; }
  }
  for (const g of lines.filter((l) => l.brand === 'theya')) {
    components[nameOf(g.title)][criterion].push({ theme: g.mode, ratio: Number(g.ratio.toFixed(2)), fg: g.fg, bg: g.bg, text: [...g.samples][0] ?? '', known: !!knownFor(g) });
  }
  for (const row of Object.values(components)) row.stories = Math.max(row['stories:1.4.3'] ?? 0, row['stories:1.4.11'] ?? 0);
  const sorted = Object.fromEntries(Object.entries(components).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(file, JSON.stringify({ $comment: 'Generated by scripts/contrast-scan.mjs --record against a built Storybook (theya, light and dark). Do not edit.', date: new Date().toISOString().slice(0, 10), components: sorted }, null, 2) + '\n');
  console.log(`recorded ${criterion} for ${Object.keys(sorted).length} components in ${path.relative(process.cwd(), file)}`);
}
if (OUT) fs.writeFileSync(OUT, JSON.stringify({ findings: lines.map((g) => ({ ...g, samples: [...g.samples], known: !!knownFor(g) })), errors: results.filter((r) => r.error) }, null, 2) + '\n');
