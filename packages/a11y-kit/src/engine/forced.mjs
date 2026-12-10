#!/usr/bin/env node
/**
 * a11y-kit · forced
 *
 * Checks, from screenshots, that components don't get lost in forced colors
 * (Windows high contrast and other forced palettes): there the browser swaps
 * every colour for a few system ones and drops shadows and background images,
 * so anything drawn only with a fill or a shadow disappears. Every story of a
 * built Storybook is opened in Chromium with forced colors emulated.
 *
 * Rules
 *   invisible-control  a control's snapshot is one flat colour: no edge, text or mark
 *   icon-lost          a mask icon's snapshot is one flat colour
 *   checked-same       a checked and an unchecked control of one role look the same
 *   focus-invisible    an element looks the same focused and blurred
 *   state-color-only   (--state-color, and always on pages) selected / current /
 *                      pressed / invalid differs from its neighbour only by colour
 * The first three count only what forced colors erased: the same element is
 * shot again in normal colors, and if it is flat (or the pair the same) there
 * too it is not a finding.
 *
 * Output: <outDir>/forced.json (forced.state-color.json with --state-color),
 * one row per component: stories, errors, findings ("story: rule: what").
 *
 * Flags: --url  --only a,b  --workers  --ci  --shard i/n  --fixtures  --group title
 *        --state-color  --story-timeout ms
 *        --pages "/,/settings" | <file> | <url of a list>  --tabs n   (product pages;
 *        result in <outDir>/forced.pages.json or $A11Y_KIT_FORCED_PAGES_OUT)
 * Story parameters: a11y.forced = { skip: [<rule>], reason }
 *                   a11y.expect.forced = [<expected finding substrings>]  (calibration)
 *
 * Written from a behaviour description (clean-room rewrite, 2026-12).
 */
import { readFile, writeFile, appendFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { context } from './context.mjs';

export const FORCED_RULES = ['invisible-control', 'focus-invisible', 'icon-lost', 'checked-same'];
const STATE_RULE = 'state-color-only';
const VIEWPORT = { width: 1280, height: 900 };
const PAGE_MAX_HEIGHT = 8000;
const MAX_CONTROLS = 60;
const MAX_ICONS = 30;
const MAX_PAIRS = 40;
const FLAT_TOLERANCE = 8;
const FOCUS_MARGIN = 6;
const NO_MOTION = '*, *::before, *::after { transition: none !important; animation-duration: 0s !important; animation-delay: 0s !important; caret-color: transparent !important; }';

// ---------------------------------------------------------------------------
// In-page helpers (serialised into the page)
// ---------------------------------------------------------------------------

function installHelpers(wholePage) {
  if (window.__a11yForced) return;
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const byIds = (el, attr) => (el.getAttribute(attr) || '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)).filter(Boolean);
  const name = (el) => {
    const label = clean(el.getAttribute('aria-label'));
    if (label) return label;
    const by = byIds(el, 'aria-labelledby').map((t) => clean(t.getAttribute('aria-label') || t.textContent)).filter(Boolean).join(' ');
    if (by) return by;
    if (el.labels && el.labels.length) return clean([...el.labels].map((l) => l.textContent).join(' '));
    const text = clean(el.textContent);
    if (text) return text;
    return clean(el.getAttribute('title') || el.getAttribute('placeholder') || el.getAttribute('alt') || '');
  };
  const describe = (el) => {
    const n = name(el).slice(0, 40);
    const what = el.getAttribute('role') || el.tagName.toLowerCase();
    return n ? `${what} "${n}"` : what;
  };
  let seq = 0;
  const mark = (el) => {
    if (!el.dataset.a11yForcedId) el.dataset.a11yForcedId = String(++seq);
    return el.dataset.a11yForcedId;
  };
  const byId = (id) => document.querySelector(`[data-a11y-forced-id="${id}"]`);

  // What is checked: the story root, popup layers and dialogs (or the whole page).
  const SCOPE = '#storybook-root, #root, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tooltip"], [data-radix-popper-content-wrapper], [data-radix-portal]';
  const inScope = (el) => wholePage || !!el.closest(SCOPE);
  const scoped = (selector) => {
    if (wholePage) return [...document.querySelectorAll(selector)];
    const roots = [...document.querySelectorAll(SCOPE)].filter((r) => !r.parentElement || !r.parentElement.closest(SCOPE));
    return roots.flatMap((r) => [...r.querySelectorAll(selector)]);
  };

  const shown = (el) => {
    if (!el || !el.isConnected) return false;
    if (el.closest('[aria-hidden="true"], [inert], [hidden]')) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    return true;
  };
  const inView = (r) => r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5;
  const uncovered = (el, r) => {
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!hit && (hit === el || el.contains(hit) || hit.contains(el));
  };
  const box = (r) => ({ x: r.left, y: r.top, width: r.width, height: r.height });
  const usable = (el, min = 6) => {
    if (!shown(el)) return null;
    const r = el.getBoundingClientRect();
    if (r.width < min || r.height < min || !inView(r) || !uncovered(el, r)) return null;
    return r;
  };
  const masked = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if ((s.maskImage && s.maskImage !== 'none') || (s.webkitMaskImage && s.webkitMaskImage !== 'none')) return true;
    }
    return false;
  };
  const hasEdge = (el) => {
    const s = getComputedStyle(el);
    const border = ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && s[`border${k}Style`] !== 'hidden');
    const outline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
    return border || outline;
  };
  // A borderless field inside a bordered box (a tag input, a search filter): the box is its edge.
  const frameOf = (el) => {
    if (hasEdge(el) || !el.matches('input, textarea, [role="textbox"], [role="combobox"], [contenteditable="true"]')) return el;
    let p = el.parentElement;
    for (let i = 0; p && i < 3; i++, p = p.parentElement) if (hasEdge(p)) return p;
    return el;
  };

  const CONTROLS = 'button, input:not([type="hidden"]), select, textarea, [role="button"], [role="checkbox"], [role="radio"], [role="switch"], [role="slider"], [role="tab"], [role="option"], [role="combobox"], [role="textbox"], [role="spinbutton"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

  function controls() {
    const out = [];
    const seen = new Set();
    for (const el of scoped(CONTROLS)) {
      if (out.length >= MAX_CONTROLS_IN_PAGE) break;
      if (seen.has(el) || masked(el)) continue;
      seen.add(el);
      const target = frameOf(el);
      const r = usable(target);
      if (!r) continue;
      out.push({ id: mark(target), desc: describe(el), rect: box(r) });
    }
    return out;
  }
  function icons() {
    const out = [];
    for (const el of scoped('*')) {
      if (out.length >= MAX_ICONS_IN_PAGE) break;
      const s = getComputedStyle(el);
      if ((!s.maskImage || s.maskImage === 'none') && (!s.webkitMaskImage || s.webkitMaskImage === 'none')) continue;
      if (el.children.length) continue;
      const r = usable(el);
      if (!r) continue;
      out.push({ id: mark(el), desc: `mask icon ${el.tagName.toLowerCase()}`, rect: box(r) });
    }
    return out;
  }
  const isChecked = (el) => (el.matches('input') ? el.checked : el.getAttribute('aria-checked') === 'true');
  // One checked/unchecked pair per role, same width; the unchecked one after the checked one if there is one
  // (in a rating every star up to the value is drawn filled, the state shows on the next).
  function checkedPairs() {
    const out = [];
    for (const role of ['checkbox', 'radio', 'switch']) {
      const native = role === 'switch' ? '' : `, input[type="${role}"]:not([role])`;
      const all = scoped(`[role="${role}"]${native}`)
        .map((el) => ({ el, r: usable(el) }))
        .filter((x) => x.r);
      const width = (x) => Math.round(x.r.width);
      for (const a of all.filter((x) => isChecked(x.el))) {
        const others = all.filter((x) => !isChecked(x.el) && width(x) === width(a));
        if (!others.length) continue;
        const after = others.find((x) => a.el.compareDocumentPosition(x.el) & Node.DOCUMENT_POSITION_FOLLOWING);
        const b = after || others[0];
        out.push({ role, checked: { id: mark(a.el), desc: describe(a.el), rect: box(a.r) }, unchecked: { id: mark(b.el), rect: box(b.r) } });
        break;
      }
    }
    return out;
  }
  const rectOf = (id) => {
    const el = byId(id);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return r.width && r.height ? box(r) : null;
  };

  // --- focus ---------------------------------------------------------------
  function toStart() {
    let start = document.getElementById('a11y-forced-start');
    if (!start) {
      start = document.createElement('span');
      start.id = 'a11y-forced-start';
      start.tabIndex = -1;
      start.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;';
      document.body.prepend(start);
    }
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    start.focus();
  }
  function focusStop() {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement || el.id === 'a11y-forced-start') return { id: null };
    if (!inScope(el)) return { id: null, left: true };
    const id = mark(el);
    const desc = describe(el);
    if (el.tagName === 'IFRAME') return { id, desc, skip: true };
    const r = el.getBoundingClientRect();
    if (r.width < 3 || r.height < 3 || !inView(r) || !uncovered(el, r) || !shown(el)) return { id, desc, skip: true };
    const m = FOCUS_MARGIN_IN_PAGE;
    const x = Math.max(0, r.left - m);
    const y = Math.max(0, r.top - m);
    const clip = { x, y, width: Math.min(innerWidth, r.right + m) - x, height: Math.min(innerHeight, r.bottom + m) - y };
    return { id, desc, clip };
  }
  const isActive = (id) => document.activeElement === byId(id);
  // Blur and say what holds focus now: 'body', 'self' (it takes focus back) or 'other'.
  async function blurIt(id) {
    const el = byId(id);
    if (!el) return 'other';
    el.blur();
    await new Promise((r) => setTimeout(r, 60));
    const a = document.activeElement;
    if (!a || a === document.body || a === document.documentElement) return 'body';
    return a === el ? 'self' : 'other';
  }
  function refocus(id) {
    const el = byId(id);
    if (el) el.focus({ preventScroll: true, focusVisible: true });
  }

  // --- state only by colour --------------------------------------------------
  const STATES = [
    ['selected', '[aria-selected="true"]', (el) => el.getAttribute('aria-selected') !== 'true'],
    ['current', '[aria-current]:not([aria-current="false"])', (el) => !el.hasAttribute('aria-current') || el.getAttribute('aria-current') === 'false'],
    ['pressed', '[aria-pressed="true"]', (el) => el.getAttribute('aria-pressed') !== 'true'],
    ['invalid', '[aria-invalid="true"]', (el) => el.getAttribute('aria-invalid') !== 'true'],
  ];
  const kindOf = (el) => `${el.tagName.toLowerCase()}${el.getAttribute('role') ? `[${el.getAttribute('role')}]` : ''}`;
  const LISTISH = 'ul, ol, nav, menu, [role="tablist"], [role="listbox"], [role="menu"], [role="menubar"], [role="radiogroup"], [role="group"], [role="toolbar"], [role="tree"], [role="grid"]';
  const hasVisibleError = (el) => [...byIds(el, 'aria-describedby'), ...byIds(el, 'aria-errormessage')].some((t) => shown(t) && clean(t.textContent));
  function statePairs() {
    const out = [];
    const used = new Set();
    for (const [state, sel, plain] of STATES) {
      for (const el of scoped(sel)) {
        if (out.length >= MAX_PAIRS_IN_PAGE) return out;
        if (!shown(el)) continue;
        const kind = kindOf(el);
        let other = null;
        let key;
        if (state === 'invalid') {
          if (hasVisibleError(el)) continue;
          other = scoped(kind.split('[')[0]).find((o) => o !== el && kindOf(o) === kind && plain(o) && shown(o));
          key = `invalid ${kind}`;
        } else {
          const same = (o) => o !== el && kindOf(o) === kind && plain(o) && shown(o);
          other = el.parentElement && [...el.parentElement.children].find(same);
          let container = el.parentElement;
          if (!other) {
            container = el.parentElement && el.parentElement.closest(LISTISH);
            other = container && [...container.querySelectorAll(kind.split('[')[0])].find(same);
          }
          key = `${state} ${kind}`;
          if (container) key += ` ${mark(container)}`;
        }
        if (!other || used.has(key)) continue;
        used.add(key);
        const a = state === 'invalid' ? frameOf(el) : el;
        const b = state === 'invalid' ? frameOf(other) : other;
        out.push({ state, id: mark(a), other: mark(b), desc: describe(el), otherDesc: describe(other) });
      }
    }
    return out;
  }
  const rgba = (c) => (c || '').replace(/\s+/g, '');
  const transparent = (c) => !c || c === 'transparent' || /rgba\(\d+,\d+,\d+,0\)/.test(rgba(c));
  const behind = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const c = getComputedStyle(p).backgroundColor;
      if (!transparent(c)) return rgba(c);
    }
    return 'rgb(255,255,255)';
  };
  const fill = (el, s) => {
    const c = rgba(s.backgroundColor);
    return transparent(c) || c === behind(el) ? 'none' : c;
  };
  const edge = (s) =>
    ['Top', 'Right', 'Bottom', 'Left']
      .map((k) => (parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' ? `${s[`border${k}Width`]} ${s[`border${k}Style`]} ${rgba(s[`border${k}Color`])}` : '-'))
      .join('/') + (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 ? ` o:${s.outlineWidth} ${s.outlineStyle} ${rgba(s.outlineColor)}` : '');
  const pseudo = (el, which) => {
    const s = getComputedStyle(el, which);
    if (!s.content || s.content === 'none' || s.content === 'normal') return '';
    return `${which}:${fill(el, s)}|${edge(s)}|${s.width}x${s.height}`;
  };
  // What tells the state apart without the text: fills, edges, text colour, weight and decoration,
  // ::before / ::after and painted descendants (a fill equal to the ground behind counts as none).
  function looks(id) {
    const el = byId(id);
    if (!el) return '';
    const s = getComputedStyle(el);
    const kids = [...el.querySelectorAll('*')].slice(0, 40).map((c) => fill(c, getComputedStyle(c))).filter((f) => f !== 'none').join(',');
    return [fill(el, s), edge(s), rgba(s.color), s.fontWeight, s.textDecorationLine, pseudo(el, '::before'), pseudo(el, '::after'), kids].join('#');
  }

  const forcedOn = () => matchMedia('(forced-colors: active)').matches;
  window.__a11yForced = { controls, icons, checkedPairs, rectOf, toStart, focusStop, isActive, blurIt, refocus, statePairs, looks, forcedOn };
  var MAX_CONTROLS_IN_PAGE = 60;
  var MAX_ICONS_IN_PAGE = 30;
  var MAX_PAIRS_IN_PAGE = 40;
  var FOCUS_MARGIN_IN_PAGE = 6;
}

// ---------------------------------------------------------------------------
// Node side
// ---------------------------------------------------------------------------

let PNG;
function loadPng(ctx) {
  if (PNG) return PNG;
  const core = createRequire(ctx.require.resolve('@playwright/test')).resolve('playwright-core/package.json');
  ({ PNG } = createRequire(core)('./lib/utilsBundle'));
  return PNG;
}

/** One flat colour: every pixel within a small tolerance of the first. */
function flat(buffer) {
  const img = PNG.sync.read(buffer);
  const d = img.data;
  const [r, g, b, a] = [d[0], d[1], d[2], d[3]];
  for (let i = 4; i < d.length; i += 4) {
    if (Math.abs(d[i] - r) > FLAT_TOLERANCE || Math.abs(d[i + 1] - g) > FLAT_TOLERANCE || Math.abs(d[i + 2] - b) > FLAT_TOLERANCE || Math.abs(d[i + 3] - a) > FLAT_TOLERANCE) return false;
  }
  return true;
}
const samePixels = (a, b) => {
  const x = PNG.sync.read(a);
  const y = PNG.sync.read(b);
  return x.width === y.width && x.height === y.height && x.data.equals(y.data);
};
const shot = (page, clip) => page.screenshot({ clip, animations: 'disabled', caret: 'hide' });
const call = (page, fn, ...args) => page.evaluate(([f, a]) => window.__a11yForced[f](...a), [fn, args]);

function storyUrl(url, id) {
  return `${url}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`;
}

async function prepare(page, wholePage) {
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.addStyleTag({ content: NO_MOTION });
  await page.waitForTimeout(300);
  await page.evaluate(installHelpers, wholePage);
  if (!(await call(page, 'forcedOn'))) throw new Error('forced colors are not active in this browser');
}

async function loadStory(page, url, id) {
  await page.goto(storyUrl(url, id), { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction(() => {
    const root = document.querySelector('#storybook-root') || document.querySelector('#root');
    return root && root.childElementCount > 0;
  }, null, { timeout: 10000 }).catch(() => {});
  // The story's play function (or its error) is part of the state under test.
  await page.waitForFunction(() => {
    const p = window.__STORYBOOK_PREVIEW__;
    const r = p && p.currentRender;
    return !r || ['rendered', 'played', 'completed', 'finished', 'errored', 'aborted'].includes(r.phase);
  }, null, { timeout: 15000 }).catch(() => {});
  await prepare(page, false);
}

async function storyParams(page) {
  return page.evaluate(() => {
    const r = window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.currentRender;
    const p = r && r.story && r.story.parameters;
    return p ? JSON.parse(JSON.stringify(p.a11y || {})) : {};
  }).catch(() => ({}));
}

async function inNormalColors(page, fn) {
  await page.emulateMedia({ forcedColors: 'none' });
  await page.waitForTimeout(100);
  try {
    return await fn();
  } finally {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.waitForTimeout(100);
  }
}

/** All rules on the page as it stands; returns ["rule: what", …]. */
async function checkPage(page, { tabs, stateColor }) {
  const out = [];

  // 1–3: snapshots in forced colors, then the suspects again in normal colors.
  const suspects = [];
  for (const c of await call(page, 'controls')) {
    const b = await shot(page, c.rect).catch(() => null);
    if (b && flat(b)) suspects.push({ kind: 'invisible-control', ...c });
  }
  for (const c of await call(page, 'icons')) {
    const b = await shot(page, c.rect).catch(() => null);
    if (b && flat(b)) suspects.push({ kind: 'icon-lost', ...c });
  }
  const pairs = [];
  for (const p of await call(page, 'checkedPairs')) {
    const a = await shot(page, p.checked.rect).catch(() => null);
    const b = await shot(page, p.unchecked.rect).catch(() => null);
    if (a && b && samePixels(a, b)) pairs.push(p);
  }
  if (suspects.length || pairs.length) {
    await inNormalColors(page, async () => {
      for (const s of suspects) {
        const rect = await call(page, 'rectOf', s.id);
        const b = rect && (await shot(page, rect).catch(() => null));
        if (b && !flat(b)) out.push(s.kind === 'icon-lost' ? `icon-lost: ${s.desc} is one flat colour in forced colors` : `invisible-control: ${s.desc} is one flat colour in forced colors: no edge, text or mark`);
      }
      for (const p of pairs) {
        const ra = await call(page, 'rectOf', p.checked.id);
        const rb = await call(page, 'rectOf', p.unchecked.id);
        const a = ra && (await shot(page, ra).catch(() => null));
        const b = rb && (await shot(page, rb).catch(() => null));
        if (a && b && !samePixels(a, b)) out.push(`checked-same: ${p.checked.desc} looks the same checked and unchecked in forced colors`);
      }
    });
  }

  // 4: focus, Tab by Tab from the start of the document.
  await call(page, 'toStart');
  const seen = new Set();
  for (let i = 0; i < tabs; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(60);
    const s = await call(page, 'focusStop');
    if (!s.id || seen.has(s.id)) break;
    seen.add(s.id);
    if (s.skip) continue;
    const on = await shot(page, s.clip).catch(() => null);
    // The story moved focus itself while we looked (an async save putting it back in a field).
    if (!on || !(await call(page, 'isActive', s.id))) continue;
    const holder = await page.evaluate((id) => window.__a11yForced.blurIt(id), s.id);
    if (holder !== 'body') {
      // 'self': it takes focus back (a trap, auto's 2.1.2); 'other': something else took it.
      if (holder === 'self') continue;
      await call(page, 'refocus', s.id);
      continue;
    }
    const off = await shot(page, s.clip).catch(() => null);
    await call(page, 'refocus', s.id);
    await page.waitForTimeout(30);
    if (off && samePixels(on, off)) out.push(`focus-invisible: ${s.desc} looks the same focused and blurred in forced colors`);
  }

  // 5: state shown only by colour (computed styles, read in both modes).
  if (stateColor) {
    const list = await call(page, 'statePairs');
    if (list.length) {
      const forced = [];
      for (const p of list) forced.push([await call(page, 'looks', p.id), await call(page, 'looks', p.other)]);
      const normal = await inNormalColors(page, async () => {
        const r = [];
        for (const p of list) r.push([await call(page, 'looks', p.id), await call(page, 'looks', p.other)]);
        return r;
      });
      list.forEach((p, k) => {
        if (normal[k][0] !== normal[k][1] && forced[k][0] === forced[k][1]) out.push(`${STATE_RULE}: ${p.desc} (${p.state}) differs from ${p.otherDesc} only by colour, which forced colors erase`);
      });
    }
  }
  return [...new Set(out)];
}

async function runStory(page, url, story, opts) {
  await page.setViewportSize(VIEWPORT);
  await loadStory(page, url, story.id);
  const params = await storyParams(page);
  const skip = new Set((params.forced && params.forced.skip) || []);
  const found = (await checkPage(page, { tabs: 30, stateColor: opts.stateColor })).filter((l) => !skip.has(l.split(':')[0]));
  return { findings: found, params };
}

async function runPage(page, base, p, tabs) {
  const target = /^https?:/i.test(p) ? p : `${base}${p.startsWith('/') ? '' : '/'}${p}`;
  await page.setViewportSize(VIEWPORT);
  await page.goto(target, { waitUntil: 'load', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  // One tall window, so nothing is dropped as "off screen".
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: VIEWPORT.width, height: Math.min(PAGE_MAX_HEIGHT, Math.max(VIEWPORT.height, h)) });
  await page.waitForTimeout(200);
  await prepare(page, true);
  return checkPage(page, { tabs, stateColor: true });
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

function argValue(name) {
  const k = process.argv.indexOf(name);
  return k !== -1 ? process.argv[k + 1] : undefined;
}
const has = (name) => process.argv.includes(name);
const byName = (a, b) => a.localeCompare(b);

async function pool(items, n, fn) {
  let next = 0;
  const results = new Array(items.length);
  await Promise.all(Array.from({ length: Math.max(1, n) }, async () => {
    while (next < items.length) {
      const k = next++;
      results[k] = await fn(items[k]);
    }
  }));
  return results;
}

/** Retries once on a fresh page; a story that still fails is a load error. */
async function withPage(bctx, timeoutMs, fn) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const page = await bctx.newPage();
    let timer;
    try {
      const r = await Promise.race([
        fn(page),
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            page.close().catch(() => {});
            reject(new Error(`timed out after ${timeoutMs / 1000}s`));
          }, timeoutMs);
        }),
      ]);
      clearTimeout(timer);
      await page.close();
      return r;
    } catch (err) {
      clearTimeout(timer);
      await page.close().catch(() => {});
      if (attempt === 1) return { error: String(err && err.message ? err.message.split('\n')[0] : err) };
    }
  }
  return { error: 'unknown' };
}

async function pageList(spec) {
  if (/^https?:\/\/.+\.(txt|list)$/i.test(spec)) return parseList(await (await fetch(spec)).text());
  // A lone "/" is the home page, not a file.
  if (spec !== '/' && existsSync(spec) && statSync(spec).isFile()) return parseList(await readFile(spec, 'utf8'));
  return spec.split(',').map((s) => s.trim()).filter(Boolean);
}
const parseList = (text) => text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

async function mainPages(url, ctx, chromium) {
  const spec = argValue('--pages');
  const tabs = Number(argValue('--tabs') || 60);
  const workers = Number(argValue('--workers') || 4);
  const ci = has('--ci');
  const pages = await pageList(spec);
  const browser = await chromium.launch();
  const bctx = await browser.newContext({ viewport: VIEWPORT, reducedMotion: 'reduce', forcedColors: 'active' });
  let done = 0;
  const results = await pool(pages, workers, async (p) => {
    const r = await withPage(bctx, 300000, async (page) => ({ findings: await runPage(page, url, p, tabs) }));
    if (!ci) process.stderr.write(`  forced ${++done}/${pages.length}  ${p}\n`);
    return r;
  });
  await browser.close();
  const byPage = {};
  pages.forEach((p, k) => {
    const r = results[k];
    byPage[p] = r.error ? { error: r.error, findings: [] } : { findings: r.findings };
  });
  const withFindings = pages.filter((p) => byPage[p].findings.length);
  const errors = pages.filter((p) => byPage[p].error);
  console.log(`a11y-kit forced (pages): ${pages.length} pages, ${withFindings.length} with findings, ${errors.length} load errors`);
  for (const p of pages) {
    if (byPage[p].error) console.log(`  ${p}: load error: ${byPage[p].error}`);
    for (const l of byPage[p].findings) console.log(`  ${p}: ${l}`);
  }
  if (ci) {
    for (const p of pages) for (const l of byPage[p].findings) console.log(`::error title=a11y-forced::${p} ${l}`);
    process.exitCode = withFindings.length || errors.length ? 1 : 0;
    return;
  }
  const outFile = process.env.A11Y_KIT_FORCED_PAGES_OUT || path.join(ctx.outDir, 'forced.pages.json');
  const report = { $comment: 'Generated by a11y-kit forced --pages (forced-colors: active). Do not edit.', rules: [...FORCED_RULES, STATE_RULE], date: new Date().toISOString().slice(0, 10), base: url, pages: byPage };
  await writeFile(outFile, JSON.stringify(report, null, 2) + '\n');
  console.log(`wrote ${outFile}`);
}

async function main() {
  const url = (argValue('--url') || 'http://localhost:6008').replace(/\/+$/, '');
  const ctx = await context();
  const { root, config, outDir } = ctx;
  const { chromium } = ctx.require('@playwright/test');
  loadPng(ctx);
  if (argValue('--pages')) return mainPages(url, ctx, chromium);

  const only = argValue('--only');
  const workers = Number(argValue('--workers') || 4);
  const ci = has('--ci');
  const fixtures = has('--fixtures');
  const shard = argValue('--shard');
  const groupByTitle = argValue('--group') === 'title';
  const stateColor = has('--state-color');
  const STORY_TIMEOUT = Number(argValue('--story-timeout') || 300000);
  if (shard && !ci) throw new Error('a11y-kit forced: --shard only works with --ci (a partial run would overwrite the report).');
  const outFile = path.join(outDir, stateColor ? 'forced.state-color.json' : 'forced.json');
  const rules = stateColor ? [...FORCED_RULES, STATE_RULE] : FORCED_RULES;

  const index = await (await fetch(`${url}/index.json`)).json();
  let stories = Object.values(index.entries || index.stories || {}).filter((e) => (e.type ?? 'story') === 'story');
  const isFixture = (s) => (s.tags || []).includes('a11y-fixture');
  stories = fixtures ? stories.filter(isFixture) : stories.filter((s) => !isFixture(s));
  if (only) {
    const parts = only.split(',').map((p) => p.trim().toLowerCase()).filter(Boolean);
    stories = stories.filter((s) => parts.some((p) => s.title.toLowerCase().includes(p)));
  }
  let componentOf;
  if (fixtures) componentOf = (s) => s.id;
  else if (groupByTitle) componentOf = (s) => s.title.split('/').pop();
  else {
    const map = ctx.componentTitles || (config.componentTitles ? await config.componentTitles(root) : null);
    componentOf = (s) => (map instanceof Map ? map.get(s.title) : map ? map[s.title] : s.title.split('/').pop());
  }
  stories = stories.filter((s) => componentOf(s));
  if (shard) {
    const [i, n] = shard.split('/').map(Number);
    const titles = [...new Set(stories.map(componentOf))].sort(byName);
    const mine = new Set(titles.filter((_, k) => k % n === i - 1));
    stories = stories.filter((s) => mine.has(componentOf(s)));
  }
  stories.sort((a, b) => a.id.localeCompare(b.id));

  const browser = await chromium.launch();
  const bctx = await browser.newContext({ viewport: VIEWPORT, reducedMotion: 'reduce', forcedColors: 'active' });
  let done = 0;
  const results = await pool(stories, workers, async (story) => {
    const r = await withPage(bctx, STORY_TIMEOUT, (page) => runStory(page, url, story, { stateColor }));
    done++;
    if (!ci) {
      if (process.stderr.isTTY) process.stderr.write(`\r\x1b[K  forced ${done}/${stories.length}  ${story.id}`);
      else process.stderr.write(`  forced ${done}/${stories.length}  ${story.id}\n`);
    }
    return r;
  });
  await browser.close();
  if (!ci && process.stderr.isTTY) process.stderr.write('\r\x1b[K');

  if (fixtures) {
    // A fixture written for another check says nothing about forced colors: no list means zero findings.
    let ok = 0;
    const rows = stories.map((s, k) => ({ s, r: results[k] })).sort((a, b) => a.s.name.localeCompare(b.s.name));
    for (const { s, r } of rows) {
      if (!r || r.error) { console.log(`FAIL ${s.name}: ${r ? r.error : 'no result'}`); continue; }
      const expected = (r.params && r.params.expect && r.params.expect.forced) || [];
      const missed = expected.filter((e) => !r.findings.some((g) => g.includes(e)));
      const unexpected = r.findings.filter((g) => !expected.some((e) => g.includes(e)));
      if (!missed.length && !unexpected.length) { ok++; console.log(`ok   ${s.name}`); continue; }
      console.log(`FAIL ${s.name}`);
      for (const m of missed) console.log(`     missed: ${m}`);
      for (const u of unexpected) console.log(`     unexpected: ${u}`);
    }
    console.log(`a11y forced fixtures: ${ok}/${stories.length} as expected`);
    process.exitCode = ok === stories.length && stories.length > 0 ? 0 : 1;
    return;
  }

  const components = {};
  stories.forEach((s, k) => {
    const r = results[k];
    const row = (components[componentOf(s)] ??= { stories: 0, errors: 0, findings: [] });
    row.stories++;
    if (!r || r.error) { row.errors++; console.error(`✗ ${s.title} › ${s.name}: ${r ? r.error : 'no result'}`); return; }
    for (const l of r.findings) row.findings.push(`${s.name}: ${l}`);
  });
  for (const row of Object.values(components)) row.findings = [...new Set(row.findings)];
  const names = Object.keys(components).sort(byName);
  const hit = names.filter((n) => components[n].findings.length);
  const errors = names.reduce((sum, n) => sum + components[n].errors, 0);
  console.log(`a11y-kit forced: ${stories.length} stories, ${names.length} components, ${hit.length} with findings, ${errors} load errors`);
  for (const n of hit) for (const l of components[n].findings) console.log(`  ${n}: ${l}`);

  if (ci) {
    for (const n of hit) for (const l of components[n].findings) console.log(`::error title=a11y-forced::${n} ${l}`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      const lines = [`### a11y forced colors: ${hit.length} component(s) with findings, ${errors} story load error(s)`, ''];
      if (hit.length) lines.push('| Component | Finding |', '|---|---|', ...hit.flatMap((n) => components[n].findings.map((l) => `| ${n} | ${l.replace(/\|/g, '\\|')} |`)), '');
      await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
    }
    process.exitCode = hit.length || errors ? 1 : 0;
    return;
  }

  let merged = components;
  if (only && existsSync(outFile)) merged = { ...(JSON.parse(await readFile(outFile, 'utf8')).components || {}), ...components };
  const sorted = Object.fromEntries(Object.keys(merged).sort(byName).map((n) => [n, merged[n]]));
  const report = { $comment: 'Generated by scripts/a11y-forced.mjs (forced-colors: active). Do not edit.', rules, date: new Date().toISOString().slice(0, 10), components: sorted };
  await writeFile(outFile, JSON.stringify(report, null, 2) + '\n');
  console.log(`wrote ${path.relative(root, outFile)}`);
}

await main();
