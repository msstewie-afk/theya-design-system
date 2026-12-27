#!/usr/bin/env node
/**
 * a11y-kit · auto
 *
 * Browser checks for the WCAG criteria axe does not cover, run on every story of
 * a built Storybook: 2.5.3 Label in Name, 1.4.1 Use of Color (links in text),
 * 3.3.2 Labels or Instructions, 1.3.5 Identify Input Purpose (as rendered), 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured,
 * 2.1.1 / 2.1.2 / 2.4.3 with Tab only, 3.2.1 On Focus, 1.4.12 Text Spacing,
 * 1.4.4 Resize Text and 1.4.10 Reflow; plus advisory experimental axe rules and,
 * with --focus-pixels, a screenshot check that focus draws something.
 *
 * Output: <outDir>/auto.json (auto.<theme>[.<brand>].json for --theme/--brand),
 * one row per component: stories, errors, a findings list per criterion,
 * `truncated` (intentional one-line ellipsis / line clamp) and `advisory`.
 *
 * Flags: --url  --only  --workers  --ci  --shard i/n  --fixtures  --group title
 *        --theme <name>  --brand <name>  --story-timeout ms
 * Story parameters: a11y.auto = { skip: [<criterion>], reason }
 *                   a11y.expect.auto = [<expected finding substrings>]  (calibration)
 * Markers: data-pointer-shortcut — a pointer-only target with a keyboard
 *          alternative next to it; data-a11y-reflow="scroll" — content that may
 *          scroll sideways at 320px (besides tables, grids, tree grids and code).
 *
 * Written from a behaviour description (clean-room rewrite, 2026-12).
 */
import { readFile, writeFile, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { context } from './context.mjs';

export const AUTO_CRITERIA = ['2.5.3', '2.4.7', '2.4.11', '1.4.12', '1.4.4', '1.4.10', '2.1.1', '2.1.2', '2.4.3', '3.2.1', '1.4.1', '3.3.2', '1.3.5'];
const ADVISORY_RULES = ['p-as-heading', 'td-has-header', 'table-fake-caption', 'label-content-name-mismatch', 'css-orientation-lock'];
const MAX_STOPS = 40;
const VIEWPORT = { width: 1280, height: 900 };
const REFLOW_WIDTH = 320;

// ---------------------------------------------------------------------------
// In-page helpers (serialised into the page)
// ---------------------------------------------------------------------------

function installHelpers() {
  if (window.__a11yAuto) return;
  const hidden = (el) => !!el.closest('[hidden], [inert], [aria-hidden="true"]');
  const visible = (el) => {
    if (!el || !el.isConnected || el.closest('[hidden], [inert]')) return false;
    const s = getComputedStyle(el);
    if (s.display === 'contents') return [...el.children].some(visible);
    if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) === 0) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const tinyBox = (el) => {
    const r = el.getBoundingClientRect();
    return r.width <= 1 || r.height <= 1;
  };
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const byIds = (el, attr) => (el.getAttribute(attr) || '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)).filter(Boolean);
  const visibleText = (el) => clean(el.innerText || '');
  const name = (el) => {
    const label = clean(el.getAttribute('aria-label'));
    if (label) return label;
    const by = byIds(el, 'aria-labelledby').map((t) => clean(t.getAttribute('aria-label') || t.textContent)).filter(Boolean).join(' ');
    if (by) return by;
    if (el.labels && el.labels.length) return clean([...el.labels].map((l) => l.textContent).join(' '));
    const alt = el.getAttribute('alt');
    if (alt) return clean(alt);
    const text = clean(el.textContent);
    if (text) return text;
    return clean(el.getAttribute('title') || el.getAttribute('placeholder') || '');
  };
  // Page mode (engine/pages.mjs sets window.__a11yAutoSlots): every element in a
  // finding carries the nearest data-slot, ⟨slot⟩, or ⟨product⟩ outside any slot,
  // so the finding can be tied to a design-system component. Off for stories.
  const inSlot = (el) => {
    if (!window.__a11yAutoSlots || !el || !el.closest) return '';
    // A wrapper component whose root is another component's root names itself
    // with data-component; it wins over the inner data-slot on the same element.
    const s = el.closest('[data-component], [data-slot]');
    return s ? ` ⟨${s.getAttribute('data-component') || s.getAttribute('data-slot')}⟩` : ' ⟨product⟩';
  };
  const describe = (el) => {
    const n = name(el).slice(0, 40);
    return (n ? `${el.tagName.toLowerCase()} "${n}"` : el.tagName.toLowerCase()) + inSlot(el);
  };
  const selectorish = (el) => {
    let s = el.tagName.toLowerCase();
    for (const a of ['type', 'role']) if (el.hasAttribute(a)) s += `[${a}=${el.getAttribute(a)}]`;
    return s;
  };
  const slotDesc = (el) => (el.getAttribute('data-slot') ? `${el.tagName.toLowerCase()}[data-slot=${el.getAttribute('data-slot')}]` : el.tagName.toLowerCase());
  const TABBABLE = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, [tabindex], [contenteditable=""], [contenteditable="true"]';
  const isTabbable = (el) => {
    if (!el.matches(TABBABLE) || el.disabled || el.tabIndex < 0 || el.closest('fieldset[disabled]')) return false;
    return visible(el) && !el.closest('[inert]');
  };
  const tabbables = () => [...document.querySelectorAll(TABBABLE)].filter(isTabbable);
  const mark = (el) => {
    if (!el.dataset.a11yAutoId) el.dataset.a11yAutoId = String((window.__a11yAutoSeq = (window.__a11yAutoSeq || 0) + 1));
    return el.dataset.a11yAutoId;
  };

  // --- 2.5.3 Label in Name -------------------------------------------------
  const CONTROLS = 'a[href], button, [role="button"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="tab"], [role="checkbox"], [role="radio"], [role="switch"], [role="option"], [role="treeitem"]';
  const norm = (s) => clean(s).toLowerCase().replace(/[​]/g, '');
  const firstVisibleText = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const t = clean(n.textContent);
      if (!t || !n.parentElement || !visible(n.parentElement) || n.parentElement.closest('[aria-hidden="true"]')) continue;
      // The text of the element holding the first visible text: the title, not a description or time after it.
      const host = n.parentElement;
      return clean(host === el ? t : host.innerText);
    }
    return '';
  };
  function labelInName() {
    const out = [];
    for (const el of document.querySelectorAll(CONTROLS)) {
      if (!visible(el) || hidden(el)) continue;
      if (!el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby')) continue;
      const role = el.getAttribute('role');
      const pop = el.getAttribute('aria-haspopup');
      if (role === 'combobox' || ['listbox', 'dialog', 'grid'].includes(pop)) continue;
      const label = firstVisibleText(el);
      // A glyph ("X", "+") or initials on an avatar ("TM") are not a text label.
      if (!/\p{L}{3,}/u.test(label)) continue;
      const accessible = name(el);
      if (!norm(accessible).includes(norm(label))) out.push(`"${label.slice(0, 60)}" not in name "${accessible.slice(0, 60)}" (${describe(el)})`);
    }
    return out;
  }

  // --- 1.4.1 Use of Color: links in a run of text ----------------------------
  const lum = (rgb) => {
    const m = rgb.match(/[\d.]+/g);
    if (!m) return 0;
    const [r, g, b] = m.slice(0, 3).map((v) => {
      const c = Number(v) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const transparent = (c) => c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
  const linkCue = (a) => {
    const s = getComputedStyle(a);
    const p = getComputedStyle(a.parentElement);
    if (s.textDecorationLine.includes('underline') && !p.textDecorationLine.includes('underline')) return true;
    if (parseFloat(s.borderBottomWidth) > 0 && s.borderBottomStyle !== 'none' && !transparent(s.borderBottomColor)) return true;
    if (Math.abs(Number(s.fontWeight) - Number(p.fontWeight)) >= 200) return true;
    if (s.fontStyle !== p.fontStyle && /italic|oblique/.test(s.fontStyle)) return true;
    if (!transparent(s.backgroundColor) && s.backgroundColor !== p.backgroundColor) return true;
    if (a.querySelector('svg, img')) return true;
    return false;
  };
  const cueSnapshot = (a) => {
    const s = getComputedStyle(a);
    return [s.textDecorationLine, s.borderBottomWidth, s.borderBottomStyle, s.fontWeight, s.fontStyle, s.backgroundColor, s.outlineStyle].join('|');
  };
  const inTextRun = (a) => {
    let block = a.parentElement;
    while (block && getComputedStyle(block).display.startsWith('inline')) block = block.parentElement;
    if (!block) return null;
    // Text of the run around the link: text nodes that flow inline with it, not the
    // text of other controls or of separate blocks beside it.
    let rest = '';
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const host = n.parentElement;
      if (!host || a.contains(host) || host.closest('a, button, input, select, textarea, [role="button"], [role="link"]')) continue;
      let inline = true;
      for (let up = host; up && up !== block; up = up.parentElement) if (!getComputedStyle(up).display.startsWith('inline')) { inline = false; break; }
      if (inline && visible(host)) rest += n.textContent;
    }
    return rest.replace(/[\s.,;:!?()–—-]/g, '').length >= 2 ? block : null;
  };
  function inlineLinks() {
    const out = [];
    for (const a of document.querySelectorAll('a[href]')) {
      if (!visible(a) || hidden(a) || a.closest('nav, [role="navigation"], [role="menu"], [role="menubar"], [role="tablist"], button')) continue;
      const block = inTextRun(a);
      if (!block) continue;
      const text = clean(a.innerText);
      const words = text.split(/\s+/).filter(Boolean).length;
      const entry = { id: mark(a), text, words, cue: linkCue(a), ratio: contrast(getComputedStyle(a).color, getComputedStyle(a.parentElement).color), snap: cueSnapshot(a) };
      out.push(entry);
    }
    return out;
  }
  const linkSnapshot = (id) => {
    const a = document.querySelector(`[data-a11y-auto-id="${id}"]`);
    return a ? cueSnapshot(a) : null;
  };
  const centerOf = (id) => {
    const el = document.querySelector(`[data-a11y-auto-id="${id}"]`);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  // --- 3.3.2 Labels or Instructions ------------------------------------------
  const FIELDS = 'input, textarea, select, [role="combobox"], [role="textbox"], [role="spinbutton"], [role="searchbox"], [contenteditable=""], [contenteditable="true"]';
  const NOT_TEXT = new Set(['hidden', 'submit', 'button', 'reset', 'image', 'checkbox', 'radio', 'range', 'color', 'file']);
  const STOP = new Set(['the', 'and', 'for', 'with', 'your', 'you', 'this', 'that', 'from', 'into', 'enter', 'type', 'field', 'input', 'select', 'choose', 'pick', 'value']);
  const words = (s) => norm(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 3 && !STOP.has(w));
  const drawnFor = (el) => {
    // A real input that is not painted (code slots, styled checkbox): judge what is drawn instead.
    let box = el;
    for (let i = 0; i < 3 && box && !visible(box); i++) box = box.parentElement;
    return box;
  };
  const nearbyText = (el) => {
    const parts = [];
    for (let up = el.parentElement, i = 0; up && i < 3; up = up.parentElement, i++) parts.push(visibleText(up));
    const region = el.closest('form, [role="search"], [role="group"], fieldset');
    if (region) parts.push(visibleText(region));
    for (const h of document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"], legend, caption')) if (visible(h)) parts.push(visibleText(h));
    const cell = el.closest('td, [role="gridcell"], [role="cell"]');
    if (cell) {
      const table = cell.closest('table, [role="grid"], [role="table"]');
      const row = cell.parentElement;
      const index = row ? [...row.children].indexOf(cell) : -1;
      const head = table && index >= 0 ? table.querySelectorAll('thead tr > *, [role="row"]:first-child > [role="columnheader"]')[index] : null;
      if (head) parts.push(visibleText(head));
    }
    return norm(parts.join(' '));
  };
  const groupLabel = (el) => {
    const fs = el.closest('fieldset');
    const legend = fs && fs.querySelector(':scope > legend');
    if (legend && visible(legend) && visibleText(legend)) return true;
    const group = el.closest('[role="group"], [role="radiogroup"]');
    if (group) {
      const by = byIds(group, 'aria-labelledby').filter(visible).map(visibleText).join('');
      if (by.length >= 2) return true;
    }
    return false;
  };
  const magnifierSearch = (el) => {
    if (!el.getAttribute('placeholder')) return false;
    const parent = el.parentElement;
    if (!parent) return false;
    return [...parent.querySelectorAll('svg')].some((svg) => !svg.closest('button') && visible(svg));
  };
  function labels() {
    const out = [];
    for (const el of document.querySelectorAll(FIELDS)) {
      if (el.tagName === 'INPUT' && NOT_TEXT.has((el.getAttribute('type') || 'text').toLowerCase())) continue;
      if (el.disabled || el.getAttribute('aria-disabled') === 'true' || hidden(el)) continue;
      const box = drawnFor(el);
      if (!box || !visible(box)) continue;
      const own = norm(el.value || el.getAttribute('placeholder') || '');
      // An explicit <label for>, even one letter (R, G, B channels).
      if (el.id && [...document.querySelectorAll(`label[for="${CSS.escape(el.id)}"]`)].some((l) => visible(l) && visibleText(l).length >= 1)) continue;
      const strong = [...(el.labels || [])].filter((l) => !l.htmlFor).concat(byIds(el, 'aria-labelledby'), byIds(el, 'aria-describedby'))
        .some((t) => visible(t) && visibleText(t).length >= 2 && norm(visibleText(t)) !== own);
      if (strong) continue;
      if (groupLabel(el)) continue;
      const named = clean(el.getAttribute('aria-label') || el.getAttribute('title'));
      if (named) {
        const near = nearbyText(el);
        if (words(named).some((w) => near.includes(w))) continue;
      }
      if (magnifierSearch(el)) continue;
      const placeholder = clean(el.getAttribute('placeholder'));
      if (placeholder) out.push(`${selectorish(el)} placeholder "${placeholder}": the only label is the placeholder, which disappears on input`);
      else if (named) out.push(`${selectorish(el)} "${named.toLowerCase()}": named only by aria-label / title, nothing on screen says what goes in it`);
      else out.push(`${selectorish(el)}: no label or instructions on screen at all`);
    }
    return out;
  }

  // --- 1.3.5 Identify Input Purpose, as rendered ------------------------------
  // The code gate reads literal props; here the rendered field is judged by its
  // type, name, id and the text that labels it, so composed components count too.
  const PURPOSE_WORDS = [
    [/^e-?mail(?: address)?$/, 'email'],
    [/^(?:phone|tel|telephone|mobile|phone number|mobile number)$/, 'tel'],
    [/^(?:first name|given name|fname|first-?name|given-?name)$/, 'given-name'],
    [/^(?:last name|family name|surname|lname|last-?name|family-?name)$/, 'family-name'],
    [/^(?:full name|your name|name|full-?name)$/, 'name'],
    [/^(?:user ?name|username|login)$/, 'username'],
    [/^(?:street address|address|address line 1|street|street-?address)$/, 'street-address'],
    [/^(?:city|town)$/, 'address-level2'],
    [/^(?:zip|zip code|postal code|postcode|zip-?code|postal-?code)$/, 'postal-code'],
    [/^country$/, 'country-name'],
    [/^(?:company|organization|organisation|company name)$/, 'organization'],
    [/^(?:birthday|date of birth|birth date|dob|bday)$/, 'bday'],
  ];
  const NO_PURPOSE = new Set(['hidden', 'checkbox', 'radio', 'range', 'file', 'button', 'submit', 'reset', 'search', 'color', 'image', 'number', 'date', 'time', 'datetime-local', 'month', 'week']);
  const purposeOf = (s) => {
    const t = norm(s || '').replace(/[*:()]/g, '').replace(/\s+/g, ' ').trim();
    for (const [re, token] of PURPOSE_WORDS) if (re.test(t)) return token;
    return null;
  };
  function purposes() {
    const out = [];
    for (const el of document.querySelectorAll('input, textarea')) {
      const type = (el.getAttribute('type') || 'text').toLowerCase();
      if (NO_PURPOSE.has(type) || el.disabled || el.readOnly || hidden(el)) continue;
      // A combobox brings its own list of suggestions; browser autofill would cover it.
      if (el.getAttribute('role') === 'combobox' || el.hasAttribute('aria-autocomplete')) continue;
      const box = drawnFor(el);
      if (!box || !visible(box)) continue;
      let token = type === 'email' ? 'email' : type === 'tel' ? 'tel' : null;
      let why = token ? `type="${type}"` : '';
      if (!token) {
        const cands = [
          ...[...(el.labels || [])].map((l) => ['label', visibleText(l)]),
          ...byIds(el, 'aria-labelledby').map((l) => ['label', visibleText(l)]),
          ['aria-label', el.getAttribute('aria-label')],
          ['name', el.getAttribute('name')],
          ['id', el.id],
        ];
        for (const [k, v] of cands) {
          const hit = v && purposeOf(v);
          if (hit) { token = hit; why = `${k} "${clean(v)}"`; break; }
        }
      }
      if (!token) continue;
      const ac = (el.getAttribute('autocomplete') || '').trim().toLowerCase();
      if (!ac) out.push(`${selectorish(el)}${inSlot(el)} (${why}) has no autocomplete; expected "${token}"`);
      else if (ac === 'off' && (token === 'email' || token === 'tel')) out.push(`${selectorish(el)}${inSlot(el)} (${why}) turns autofill off; expected "${token}"`);
    }
    return out;
  }

  // --- 2.4.3 positive tabindex and visual reordering --------------------------
  function order() {
    const out = [];
    const stops = tabbables();
    for (const el of stops) if (el.tabIndex > 0) out.push(`${describe(el)} has tabindex=${el.tabIndex}`);
    const seen = new Set();
    for (const el of stops) {
      for (let child = el, parent = el.parentElement; parent && parent !== document.body; child = parent, parent = parent.parentElement) {
        const ps = getComputedStyle(parent);
        const flexOrGrid = /flex|grid/.test(ps.display);
        if (!flexOrGrid) continue;
        const holdsMany = stops.filter((s) => parent.contains(s)).length > 1;
        if (!holdsMany) continue;
        const cs = getComputedStyle(child);
        if (cs.order !== '0' && !seen.has(child)) {
          seen.add(child);
          out.push(`${describe(el)} is moved on screen by order: ${cs.order}, so Tab order and visual order differ`);
        }
        if (/reverse/.test(ps.flexDirection) && /flex/.test(ps.display) && !seen.has(parent)) {
          seen.add(parent);
          out.push(`${describe(el)} sits in a ${ps.flexDirection} container, so Tab order and visual order differ`);
        }
      }
    }
    return out;
  }

  // --- Focus snapshots (2.4.7) ----------------------------------------------
  const PROPS = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'backgroundColor', 'color', 'textDecorationLine'];
  const look = (el, pseudo) => {
    const s = getComputedStyle(el, pseudo);
    return PROPS.map((p) => (p === 'outlineWidth' && s.outlineStyle === 'none' ? '0' : s[p])).join('|');
  };
  const focusLook = (el) => {
    const parts = [look(el), look(el, '::before'), look(el, '::after')];
    for (let up = el.parentElement, i = 0; up && i < 5; up = up.parentElement, i++) parts.push(look(up), look(up, '::before'), look(up, '::after'));
    // What is drawn next to it, two levels up: a code field paints its active slot, not the hidden input.
    const p2 = el.parentElement && el.parentElement.parentElement;
    if (p2) [...p2.querySelectorAll('*')].slice(0, 120).forEach((c) => { if (c !== el && !c.contains(el)) parts.push(look(c), look(c, '::after')); });
    return parts.join('#');
  };

  // --- 2.4.11 obscured ---------------------------------------------------------
  const overlayOf = (node) => {
    for (let n = node; n && n !== document.documentElement; n = n.parentElement) {
      const p = getComputedStyle(n).position;
      if (p === 'sticky' || p === 'fixed') return { el: n, kind: `${p} ${n.tagName.toLowerCase()}${inSlot(n)}` };
    }
    return null;
  };
  const obscured = (el) => {
    const r = el.getBoundingClientRect();
    const inset = 2;
    const pts = [
      [r.left + r.width / 2, r.top + r.height / 2],
      [r.left + inset, r.top + inset],
      [r.right - inset, r.top + inset],
      [r.left + inset, r.bottom - inset],
      [r.right - inset, r.bottom - inset],
    ];
    let kind = null;
    for (const [x, y] of pts) {
      const top = document.elementFromPoint(x, y);
      if (!top || el.contains(top) || top.contains(el)) return null;
      const ov = overlayOf(top);
      if (!ov || ov.el.contains(el)) return null;
      if (kind && kind !== ov.kind) return null;
      kind = ov.kind;
    }
    return kind;
  };

  // --- Context (3.2.1) -------------------------------------------------------
  const dialogs = () => [...document.querySelectorAll('[role="dialog"], [role="alertdialog"], dialog[open]')].filter(visible);
  const isModal = (d) => d.getAttribute('aria-modal') === 'true' || (d.tagName === 'DIALOG' && d.matches(':modal'));
  const ownedBy = (d, el) => {
    if (!el) return false;
    const owners = [el, el.closest('[role="combobox"]')].filter(Boolean);
    return owners.some((o) => byIds(o, 'aria-controls').concat(byIds(o, 'aria-owns')).some((t) => t === d || d.contains(t) || t.contains(d)));
  };
  function markInitialDialogs() {
    for (const d of dialogs()) d.dataset.a11yAutoInitial = '';
  }
  function step() {
    const active = document.activeElement;
    const el = active && active !== document.body ? active : null;
    return {
      id: el ? mark(el) : null,
      desc: el ? describe(el) : 'the page',
      url: location.href,
      newContext: dialogs().some((d) => !d.hasAttribute('data-a11y-auto-initial') && !ownedBy(d, el) && (isModal(d) || (el && d.contains(el)))),
      look: el ? focusLook(el) : '',
      // A roving group's root takes focus only to hand it to an item (a browser does that at once).
      forwarder: Boolean(el && el.querySelector('[data-radix-collection-item]') && el.matches('[role="radiogroup"], [role="toolbar"], [role="tablist"], [role="menubar"], [role="listbox"], [role="group"]')),
      obscured: el && visible(el) && !el.closest('[aria-hidden="true"]') ? obscured(el) : null,
    };
  }
  const offLook = async (id) => {
    const el = document.querySelector(`[data-a11y-auto-id="${id}"]`);
    if (!el) return null;
    el.blur();
    await new Promise((r) => setTimeout(r, 60));
    // A control that takes focus back on blur (or a trap) has no unfocused state to compare with.
    const off = document.activeElement && document.activeElement !== document.body ? null : focusLook(el);
    el.focus();
    await new Promise((r) => setTimeout(r, 30));
    return off;
  };
  const lookOf = (id) => {
    const el = document.querySelector(`[data-a11y-auto-id="${id}"]`);
    return el ? focusLook(el) : '';
  };

  // --- Start of the Tab sequence -------------------------------------------
  function toStart() {
    let start = document.getElementById('a11y-auto-start');
    if (!start) {
      start = document.createElement('span');
      start.id = 'a11y-auto-start';
      start.tabIndex = -1;
      start.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;overflow:hidden;';
      document.body.prepend(start);
    }
    window.scrollTo(0, 0);
    start.focus();
    return true;
  }
  const atStart = () => document.activeElement === document.getElementById('a11y-auto-start');

  // --- 2.1.1 -------------------------------------------------------------------
  function keyboardTargets() {
    // A link inside an editor is text, not a stop: Tab goes to the editor itself.
    const list = tabbables().filter((el) => !el.closest('[aria-hidden="true"]') && !el.parentElement?.closest('[contenteditable="true"]'));
    for (const el of list) mark(el);
    return list.map((el) => ({ id: el.dataset.a11yAutoId, desc: describe(el), radio: el.type === 'radio' && el.name ? el.name : '', inner: [...el.querySelectorAll('[data-a11y-auto-id]')].map((c) => c.dataset.a11yAutoId) }));
  }
  function pointerOnly() {
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!(el instanceof HTMLElement) || !visible(el) || hidden(el)) continue;
      if (getComputedStyle(el).cursor !== 'pointer') continue;
      if (el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer') continue; // outermost only
      if (el.closest('[data-pointer-shortcut]') || tinyBox(el)) continue;
      if (el.tagName === 'LABEL' && (el.control || el.querySelector('input, select, textarea'))) continue;
      if (el.matches(':disabled') || el.getAttribute('aria-disabled') === 'true' || el.closest('fieldset[disabled]')) continue;
      // A way in: the element, something around it or inside it can take focus (roving items included).
      const FOCUSABLE = `${TABBABLE}, [role="tab"], [role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="radio"], [role="treeitem"], [role="gridcell"], [role="slider"]`;
      if (el.closest(FOCUSABLE) || el.querySelector(FOCUSABLE)) continue;
      out.push(`pointer cursor but no keyboard way in: ${describe(el)}`);
    }
    return out;
  }

  // --- 1.4.12 / 1.4.4 clipping -------------------------------------------------
  function clipped(tag) {
    const found = [];
    const intentional = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!(el instanceof HTMLElement) || !visible(el) || hidden(el)) continue;
      const s = getComputedStyle(el);
      if (s.clip !== 'auto' && s.position === 'absolute') continue; // visually hidden
      const hidesX = /hidden|clip/.test(s.overflowX);
      const hidesY = /hidden|clip/.test(s.overflowY);
      if (!hidesX && !hidesY) continue;
      const direct = [...el.childNodes].some((n) => n.nodeType === 3 && clean(n.textContent));
      if (!direct) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 2 || r.height <= 2) continue;
      const overX = hidesX && el.scrollWidth > el.clientWidth + 1;
      const overY = hidesY && el.scrollHeight > el.clientHeight + 1;
      if (!overX && !overY) continue;
      const text = clean(el.textContent).slice(0, 40);
      const line = `${tag}: ${slotDesc(el)}${inSlot(el)} "${text}"`;
      const ellipsis = s.textOverflow === 'ellipsis' && /nowrap|pre/.test(s.whiteSpace);
      const clamp = s.webkitLineClamp && s.webkitLineClamp !== 'none';
      if (ellipsis || clamp) intentional.push(line);
      else found.push(`${slotDesc(el)}${inSlot(el)} "${text}" is cut off`);
    }
    return { found, intentional };
  }

  // --- 1.4.10 Reflow -----------------------------------------------------------
  const TWO_D = 'table, [role="table"], [role="grid"], [role="treegrid"], pre, code, [data-a11y-reflow="scroll"]';
  function reflow(viewWidth) {
    const doc = document.documentElement;
    const pad = [document.body, document.querySelector('#storybook-root')].filter(Boolean).reduce((sum, el) => sum + parseFloat(getComputedStyle(el).paddingLeft) + parseFloat(getComputedStyle(el).paddingRight), 0);
    if (doc.scrollWidth <= doc.clientWidth + 1) return null;
    const limit = doc.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!(el instanceof HTMLElement) || !visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right <= limit + 1) continue;
      const parent = el.parentElement;
      if (parent && parent !== document.body && parent.getBoundingClientRect().right > limit + 1 && visible(parent)) continue; // outermost only
      out.push({ el, width: Math.round(r.width) });
    }
    // Two-dimensional content may scroll: only blocks outside it count.
    const offenders = out.filter(({ el }) => !el.closest(TWO_D));
    if (!offenders.length) return null;
    return `page scrolls horizontally at ${viewWidth}px (content ${Math.round(doc.scrollWidth - pad)}px in ${viewWidth}px): ${offenders.slice(0, 3).map(({ el, width }) => `${el.tagName.toLowerCase()}${inSlot(el)} ${width}px wide`).join(', ')}`;
  }

  window.__a11yAuto = { labelInName, inlineLinks, linkSnapshot, centerOf, labels, purposes, order, step, lookOf, offLook, toStart, atStart, markInitialDialogs, keyboardTargets, pointerOnly, clipped, reflow };
}

// ---------------------------------------------------------------------------
// Story driving
// ---------------------------------------------------------------------------

const NO_MOTION = '*, *::before, *::after { transition: none !important; animation-duration: 0s !important; animation-delay: 0s !important; caret-color: transparent !important; }';
const SPACING = '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }';
const BIG_TEXT = 'html { font-size: 200% !important; }';

function storyUrl(url, id, globals) {
  const g = Object.entries(globals).filter(([, v]) => v).map(([k, v]) => `${k}:${v}`).join(';');
  return `${url}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story${g ? `&globals=${encodeURIComponent(g)}` : ''}`;
}

// `id` is a story id, or { href } for any page (page mode, engine/pages.mjs).
async function load(page, url, id, globals) {
  await page.goto(typeof id === 'object' ? id.href : storyUrl(url, id, globals), { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction(() => {
    const root = document.querySelector('#storybook-root') || document.querySelector('#root');
    return root && root.childElementCount > 0;
  }, null, { timeout: 10000 }).catch(() => {});
  await page.waitForFunction(() => {
    const p = window.__STORYBOOK_PREVIEW__;
    const r = p && p.currentRender;
    return !r || ['rendered', 'played', 'completed', 'finished', 'errored', 'aborted'].includes(r.phase);
  }, null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.addStyleTag({ content: NO_MOTION });
  await page.waitForTimeout(300);
  await page.evaluate(installHelpers);
}

async function storyParams(page) {
  return page.evaluate(() => {
    const r = window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.currentRender;
    const p = r && r.story && r.story.parameters;
    return p ? JSON.parse(JSON.stringify(p.a11y || {})) : {};
  }).catch(() => ({}));
}

const call = (page, fn, ...args) => page.evaluate(([f, a]) => window.__a11yAuto[f](...a), [fn, args]);

async function tab(page, key = 'Tab') {
  await page.keyboard.press(key);
  await page.waitForTimeout(40);
}

/** Tab through up to MAX_STOPS stops: focus visible, focus not obscured, on focus. */
async function tabPass(page) {
  const steps = [];
  await call(page, 'markInitialDialogs');
  await call(page, 'toStart');
  let url = page.url();
  for (let i = 0; i < MAX_STOPS; i++) {
    await tab(page);
    await page.waitForTimeout(60);
    const s = await call(page, 'step');
    if (!s.id) break;
    if (steps.some((p) => p.id === s.id)) break;
    s.urlChanged = s.url !== url;
    url = s.url;
    if (!s.urlChanged && !s.newContext && !s.forwarder) {
      const off = await page.evaluate((id) => window.__a11yAuto.offLook(id), s.id);
      s.noFocusChange = off !== null && off === s.look;
    }
    steps.push(s);
    if (s.urlChanged || s.newContext) break;
  }
  return steps;
}

/**
 * 2.4.7 by pixels (opt-in: --focus-pixels or ctx.focusPixels). The Tab pass
 * calls a stop visible when any computed style changes; this compares what
 * is drawn. For each stop: a screenshot of the element and 8px around it,
 * focused and blurred, and the count of pixels whose colour changes by 3:1
 * or more between the two. Fewer than the element's perimeter (what a 1px
 * ring at 3:1 would give) is reported as advisory, with the numbers: a
 * soft ring on a busy fill reads as "changed" to the style diff but can be
 * nearly invisible. Advisory only, until calibrated.
 */
const PIXEL_STOPS = 12;
async function focusPixels(page, steps) {
  const out = [];
  const vp = page.viewportSize();
  for (const s of steps.filter((x) => !x.urlChanged && !x.newContext && !x.forwarder && !x.noFocusChange).slice(0, PIXEL_STOPS)) {
    await page.evaluate((id) => { const el = document.querySelector(`[data-a11y-auto-id="${id}"]`); if (el) el.focus(); }, s.id);
    // Measure after the page has reacted to the focus move (a popup that closes moves things).
    await page.waitForTimeout(120);
    const box = await page.evaluate((id) => {
      const el = document.querySelector(`[data-a11y-auto-id="${id}"]`);
      if (!el || document.activeElement !== el) return null;
      const r = el.getBoundingClientRect();
      // Off screen or covered: 2.4.11 and the Tab pass judge those, not pixels.
      if (r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight) return null;
      const hit = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2)));
      if (hit && !el.contains(hit) && !hit.contains(el)) return null;
      // A stretched link (an absolute ::before/::after over its card) shows focus on the card.
      let u = { l: r.left, t: r.top, r: r.right, b: r.bottom };
      const stretched = ['::before', '::after'].some((pe) => { const c = getComputedStyle(el, pe); return c.content !== 'none' && c.position === 'absolute'; });
      if (stretched && el.offsetParent) { const o = el.offsetParent.getBoundingClientRect(); u = { l: Math.min(u.l, o.left), t: Math.min(u.t, o.top), r: Math.max(u.r, o.right), b: Math.max(u.b, o.bottom) }; }
      return { x: u.l, y: u.t, w: u.r - u.l, h: u.b - u.t };
    }, s.id);
    if (!box || box.w < 2 || box.h < 2) continue;
    const x = Math.max(0, Math.floor(box.x - 8)), y = Math.max(0, Math.floor(box.y - 8));
    const clip = { x, y, width: Math.min(vp.width - x, Math.ceil(box.w + 16)), height: Math.min(vp.height - y, Math.ceil(box.h + 16)) };
    if (clip.width < 4 || clip.height < 4) continue;
    const on = (await page.screenshot({ clip, animations: 'disabled' })).toString('base64');
    // A widget that takes focus back on blur (a trap) can't be compared; 2.1.2 reports it.
    const kept = await page.evaluate((id) => { const el = document.querySelector(`[data-a11y-auto-id="${id}"]`); if (el) el.blur(); return document.activeElement === el; }, s.id);
    if (kept) continue;
    await page.waitForTimeout(120);
    const back = await page.evaluate((id) => document.activeElement === document.querySelector(`[data-a11y-auto-id="${id}"]`), s.id);
    if (back) continue;
    const off = (await page.screenshot({ clip, animations: 'disabled' })).toString('base64');
    const m = await page.evaluate(async ([a, b]) => {
      const img = async (d) => { const bm = await createImageBitmap(await (await fetch(`data:image/png;base64,${d}`)).blob()); const c = new OffscreenCanvas(bm.width, bm.height); const g = c.getContext('2d'); g.drawImage(bm, 0, 0); return g.getImageData(0, 0, bm.width, bm.height).data; };
      const bm0 = await createImageBitmap(await (await fetch(`data:image/png;base64,${a}`)).blob());
      const W = bm0.width;
      const [p, q] = [await img(a), await img(b)];
      const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      const lum = (d, i) => 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
      let strong = 0, seen = 0, any = 0, max = 1, x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1;
      for (let i = 0; i < p.length; i += 4) {
        const l1 = lum(p, i), l2 = lum(q, i);
        const r = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        if (r > 1.02) any++;
        if (r >= 1.1) {
          seen++;
          const px = (i / 4) % W, py = Math.floor(i / 4 / W);
          if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
        }
        if (r >= 3) strong++;
        if (r > max) max = r;
      }
      const changed = x1 < 0 ? null : { w: x1 - x0 + 1, h: y1 - y0 + 1 };
      return { strong, seen, any, max, changed };
    }, [on, off]);
    const perimeter = Math.round(2 * (box.w + box.h));
    if (process.env.A11Y_FOCUS_PIXELS_LOG) await appendFile(process.env.A11Y_FOCUS_PIXELS_LOG, JSON.stringify({ story: page.url(), desc: s.desc, perimeter, ...m }) + '\n');
    // 2.4.7 asks only that focus be visible. A change of at least 1.1:1 over half
    // the element's outline is the floor; the 3:1 count is what 2.4.13 (AAA) would
    // ask and is reported for information, not judged.
    const caret = /^(input|textarea)\b/.test(s.desc) ? '; a text field: its caret may be the cue, review' : '';
    // A big control can show focus on a part of itself (the switch in a long
    // labelled row, the checkbox on a photo tile): judge it by the outline of what
    // changed, if that is at least control-sized (16px each way).
    const part = m.changed && m.changed.w >= 16 && m.changed.h >= 16 && m.seen >= (m.changed.w + m.changed.h);
    if (m.seen < perimeter / 2 && !part) out.push(`2.4.7 pixels: ${s.desc}: only ${m.seen}px change visibly on focus (≥1.1:1; half the outline is ~${Math.round(perimeter / 2)}px); ${m.strong}px at ≥3:1, strongest ${m.max.toFixed(2)}:1${caret}`);
    await page.evaluate((id) => { const el = document.querySelector(`[data-a11y-auto-id="${id}"]`); if (el) el.focus(); }, s.id);
  }
  return out;
}

/** Full Tab walk for 2.1.1 / 2.1.2: every stop reached, and Tab leaves the page. */
async function keyboardWalk(page) {
  await call(page, 'toStart');
  const targets = await call(page, 'keyboardTargets');
  const limit = targets.length * 2 + 5;
  const reached = new Set();
  let left = false;
  const walk = async (key) => {
    for (let i = 0; i < limit; i++) {
      await tab(page, key);
      await page.waitForTimeout(30);
      const id = await page.evaluate(() => {
        const a = document.activeElement;
        if (!a || a === document.body || a === document.documentElement) return null;
        if (a.id === 'a11y-auto-start') return null;
        if (!a.dataset.a11yAutoId) a.dataset.a11yAutoId = String((window.__a11yAutoSeq = (window.__a11yAutoSeq || 0) + 1));
        return a.dataset.a11yAutoId;
      });
      if (!id) return true;
      reached.add(id);
    }
    return false;
  };
  left = await walk('Tab');
  let trapped = false;
  // Escape releases a modal or an editor that takes Tab; each holder gets one Escape.
  for (let escapes = 0; !left && escapes < 6; escapes++) {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    left = await walk('Tab');
  }
  if (!left) {
    left = await walk('Shift+Tab');
    trapped = !left;
  }
  const radios = new Set(targets.filter((t) => t.radio && reached.has(t.id)).map((t) => t.radio));
  // A focus-forwarding container (a roving group's root) counts as reached when focus landed
  // inside it; ids of what got focus are only known after the walk, so look again now.
  // Also: a roving item counts when focus reached another item of its group, and a
  // target that went away during the walk (a "scroll to bottom" button) is not a miss.
  const after = await page.evaluate(
    ({ ids, reachedIds }) => {
      const got = new Set(reachedIds);
      // Disabled by the walk counts as gone too: a "scroll to bottom" button switches off once Tab has scrolled the page down.
      const isVisible = (el) => el.isConnected && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.matches(':disabled');
      return Object.fromEntries(
        ids.map((id) => {
          const el = document.querySelector(`[data-a11y-auto-id="${id}"]`);
          if (!el || !isVisible(el)) return [id, { gone: true, inside: false }];
          const ids = (root) => [...root.querySelectorAll('[data-a11y-auto-id]')].map((c) => c.dataset.a11yAutoId);
          let inside = ids(el).some((x) => got.has(x));
          if (!inside && el.hasAttribute('data-radix-collection-item')) {
            const group = el.parentElement?.closest('[role="group"], [role="toolbar"], [role="radiogroup"], [role="tablist"], [role="menubar"], [role="listbox"], [data-orientation]');
            if (group) inside = ids(group).some((x) => got.has(x));
          }
          return [id, { gone: false, inside }];
        }),
      );
    },
    { ids: targets.map((t) => t.id), reachedIds: [...reached] },
  );
  const unreached = targets.filter(
    (t) => !reached.has(t.id) && !(t.radio && radios.has(t.radio)) && !t.inner.some((id) => reached.has(id)) && !after[t.id]?.gone && !after[t.id]?.inside,
  );
  return { trapped, unreached, complete: left };
}

async function linkHover(page, link) {
  const c = await call(page, 'centerOf', link.id);
  if (!c) return true;
  await page.mouse.move(c.x, c.y, { steps: 2 });
  await page.waitForTimeout(150);
  const after = await call(page, 'linkSnapshot', link.id);
  await page.mouse.move(0, 0);
  return after !== link.snap;
}

async function advisory(page, axePath) {
  const has = await page.evaluate(() => !!window.axe);
  if (!has) await page.addScriptTag({ path: axePath });
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await page.evaluate(async (rules) => {
        const root = document.querySelector('#storybook-root') || document.body;
        const res = await window.axe.run(root, { runOnly: { type: 'rule', values: rules }, rules: Object.fromEntries(rules.map((r) => [r, { enabled: true }])), resultTypes: ['violations'] });
        const out = [];
        for (const v of res.violations) {
          for (const n of v.nodes) {
            const msg = v.id === 'label-content-name-mismatch' ? [...n.any, ...n.all, ...n.none].map((c) => c.message).find(Boolean) : '';
            out.push(`${v.id}: ${n.target.join(' ')}${msg ? ` (${msg})` : ''}`);
          }
        }
        return out;
      }, ADVISORY_RULES);
    } catch (err) {
      if (!/already running/i.test(String(err && err.message))) throw err;
      await page.waitForTimeout(300);
    }
  }
  return [];
}

export async function runStory(page, ctx, url, story, globals) {
  const findings = Object.fromEntries(AUTO_CRITERIA.map((c) => [c, []]));
  const truncated = [];
  const advisoryFound = [];
  const add = (c, line) => findings[c].push(line);

  // As rendered: names, links, labels, order, advisory rules, then the Tab pass.
  const target = story.href ? { href: story.href } : story.id;
  await page.setViewportSize(VIEWPORT);
  await load(page, url, target, globals);
  const params = await storyParams(page);
  const skip = new Set((params.auto && params.auto.skip) || []);

  for (const l of await call(page, 'labelInName')) add('2.5.3', l);
  for (const link of await call(page, 'inlineLinks')) {
    if (link.words > 3) add('1.4.1', `link "${link.text}" in a sentence is ${link.words} words`);
    if (link.cue) continue;
    if (link.ratio >= 3) {
      if (!(await linkHover(page, link))) add('1.4.1', `link "${link.text}" is told apart from the text by colour only (${link.ratio.toFixed(1)}:1); nothing changes on hover`);
    } else add('1.4.1', `link "${link.text}" is told apart from the text by colour only (${link.ratio.toFixed(1)}:1)`);
  }
  for (const l of await call(page, 'labels')) add('3.3.2', l);
  for (const l of await call(page, 'purposes')) add('1.3.5', l);
  for (const l of await call(page, 'order')) add('2.4.3', l);
  for (const l of await advisory(page, ctx.axePath)) advisoryFound.push(l);

  let steps = await tabPass(page);
  for (const s of steps) {
    if (s.urlChanged) add('3.2.1', `focusing ${s.desc} changes the URL`);
    else if (s.newContext) add('3.2.1', `focusing ${s.desc} opens a dialog`);
  }
  const hiddenUnder = new Map(steps.filter((s) => s.obscured).map((s) => [s.id, s]));
  if (hiddenUnder.size) {
    // Confirm on a second pass from the top after a pause: a story that just closed an overlay may still settle.
    await page.waitForTimeout(600);
    const again = await tabPass(page);
    for (const s of again) if (s.obscured && hiddenUnder.has(s.id)) add('2.4.11', `${s.desc}: hidden under a ${s.obscured}`);
    steps = again.length ? again : steps;
  }
  for (const s of steps) if (s.noFocusChange) add('2.4.7', `${s.desc}: no visible change when focused`);
  if (ctx.focusPixels) for (const l of await focusPixels(page, steps)) advisoryFound.push(l);

  // Keyboard: a fresh load, start point moved first.
  await load(page, url, target, globals);
  const walk = await keyboardWalk(page);
  if (walk.trapped) add('2.1.2', 'Tab cycles and neither Escape nor Shift+Tab leaves it');
  if (walk.complete) for (const t of walk.unreached) add('2.1.1', `not reached by Tab: ${t.desc}`);
  await load(page, url, target, globals);
  for (const l of await call(page, 'pointerOnly')) add('2.1.1', l);

  // 1.4.12 text spacing.
  await load(page, url, target, globals);
  await page.addStyleTag({ content: SPACING });
  await page.waitForTimeout(150);
  let clip = await call(page, 'clipped', '1.4.12');
  for (const l of clip.found) add('1.4.12', l);
  truncated.push(...clip.intentional);

  // 1.4.4 text only at 200%.
  await load(page, url, target, globals);
  await page.addStyleTag({ content: BIG_TEXT });
  await page.waitForTimeout(150);
  clip = await call(page, 'clipped', '1.4.4');
  for (const l of clip.found) add('1.4.4', l);
  truncated.push(...clip.intentional);

  // 1.4.10 reflow at 320 CSS px, Storybook's own padding kept around the story.
  const pad = await page.evaluate(() => [document.body, document.querySelector('#storybook-root')].filter(Boolean).reduce((sum, el) => sum + parseFloat(getComputedStyle(el).paddingLeft) + parseFloat(getComputedStyle(el).paddingRight), 0));
  await page.setViewportSize({ width: REFLOW_WIDTH + Math.round(pad || 0), height: VIEWPORT.height });
  await load(page, url, target, globals);
  const r = await call(page, 'reflow', REFLOW_WIDTH);
  if (r) add('1.4.10', r);
  await page.setViewportSize(VIEWPORT);

  for (const c of skip) if (findings[c]) findings[c] = [];
  const dedupe = (list) => [...new Set(list)];
  for (const c of AUTO_CRITERIA) findings[c] = dedupe(findings[c]);
  return { findings, truncated: dedupe(truncated), advisory: dedupe(advisoryFound), params };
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

export function resolveAxe(ctx) {
  const tries = [
    () => ctx.require.resolve('axe-core/axe.min.js'),
    () => createRequire(ctx.require.resolve('axe-playwright')).resolve('axe-core/axe.min.js'),
  ];
  for (const t of tries) {
    try {
      return t();
    } catch {
      // try the next place
    }
  }
  throw new Error('a11y-kit auto: axe-core not found (install axe-playwright or axe-core next to the Storybook test-runner).');
}

async function main() {
  const url = (argValue('--url') || 'http://localhost:6008').replace(/\/+$/, '');
  const only = argValue('--only');
  const workers = Number(argValue('--workers') || 4);
  const ci = has('--ci');
  const fixtures = has('--fixtures');
  const shard = argValue('--shard');
  const groupByTitle = argValue('--group') === 'title';
  const theme = argValue('--theme');
  const brand = argValue('--brand');
  const STORY_TIMEOUT = Number(argValue('--story-timeout') || 300000);
  if (shard && !ci) throw new Error('a11y-kit auto: --shard only works with --ci (a partial run would overwrite the report).');

  const ctx = await context();
  const { root, config, outDir } = ctx;
  const { chromium } = ctx.require('@playwright/test');
  // The same axe that axe-playwright (the Storybook test-runner's) uses.
  ctx.axePath = resolveAxe(ctx);
  // Calibration always runs it, so its fixtures are checked.
  ctx.focusPixels = fixtures || process.argv.includes('--focus-pixels') || Boolean(ctx.config.auto && ctx.config.auto.focusPixels);
  const globals = { theme, brand };
  const variant = [theme, brand].filter(Boolean).join('.');
  const outFile = path.join(outDir, variant ? `auto.${variant}.json` : 'auto.json');

  const index = await (await fetch(`${url}/index.json`)).json();
  let stories = Object.values(index.entries || index.stories || {}).filter((e) => (e.type ?? 'story') === 'story');
  const isFixture = (s) => (s.tags || []).includes('a11y-fixture');
  stories = fixtures ? stories.filter(isFixture) : stories.filter((s) => !isFixture(s));
  // --only takes one or more comma-separated parts of a story title.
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
  const bctx = await browser.newContext({ viewport: VIEWPORT, reducedMotion: 'reduce' });
  let done = 0;
  const progress = (id) => {
    done++;
    if (ci) return;
    if (process.stderr.isTTY) process.stderr.write(`\r\x1b[K  auto ${done}/${stories.length}  ${id}`);
    else process.stderr.write(`  auto ${done}/${stories.length}  ${id}\n`);
  };
  const results = await pool(stories, workers, async (story) => {
    for (let attempt = 0; attempt < 2; attempt++) {
      const page = await bctx.newPage();
      let timer;
      try {
        const r = await Promise.race([
          runStory(page, ctx, url, story, globals),
          new Promise((_, reject) => {
            timer = setTimeout(() => {
              page.close().catch(() => {});
              reject(new Error(`timed out after ${STORY_TIMEOUT / 1000}s`));
            }, STORY_TIMEOUT);
          }),
        ]);
        clearTimeout(timer);
        await page.close();
        progress(story.id);
        return r;
      } catch (err) {
        clearTimeout(timer);
        await page.close().catch(() => {});
        if (attempt === 1) {
          progress(story.id);
          return { error: String(err && err.message ? err.message.split('\n')[0] : err) };
        }
      }
    }
    return { error: 'unknown' };
  });
  await browser.close();
  if (!ci && process.stderr.isTTY) process.stderr.write('\r\x1b[K');

  if (fixtures) {
    let ok = 0;
    stories.forEach((s, k) => {
      const r = results[k];
      const label = `${s.title} › ${s.name}`;
      if (!r || r.error) { console.log(`✗ ${label}: ${r ? r.error : 'no result'}`); return; }
      const expected = r.params && r.params.expect && r.params.expect.auto;
      if (!Array.isArray(expected)) { console.log(`✗ ${label}: no parameters.a11y.expect.auto`); return; }
      const got = [...AUTO_CRITERIA.flatMap((c) => r.findings[c].map((l) => `${c}: ${l}`)), ...r.advisory.map((l) => `advisory: ${l}`)];
      const missed = expected.filter((e) => !got.some((g) => g.includes(e)));
      const unexpected = got.filter((g) => !expected.some((e) => g.includes(e)));
      if (!missed.length && !unexpected.length) { ok++; console.log(`✓ ${label}`); return; }
      console.log(`✗ ${label}`);
      for (const m of missed) console.log(`    missed: ${m}`);
      for (const u of unexpected) console.log(`    unexpected: ${u}`);
    });
    console.log(`\n${ok}/${stories.length} as expected`);
    process.exitCode = ok === stories.length && stories.length > 0 ? 0 : 1;
    return;
  }

  const empty = () => ({ stories: 0, errors: 0, ...Object.fromEntries(AUTO_CRITERIA.map((c) => [c, []])), truncated: [], advisory: [] });
  const components = {};
  stories.forEach((s, k) => {
    const r = results[k];
    const name = componentOf(s);
    const row = (components[name] ??= empty());
    row.stories++;
    if (!r || r.error) { row.errors++; console.error(`✗ ${s.title} › ${s.name}: ${r ? r.error : 'no result'}`); return; }
    for (const c of AUTO_CRITERIA) for (const l of r.findings[c]) row[c].push(`${s.name}: ${l}`);
    for (const l of r.truncated) row.truncated.push(`${s.name}: ${l}`);
    for (const l of r.advisory) row.advisory.push(`${s.name}: ${l}`);
  });
  for (const row of Object.values(components)) for (const k of [...AUTO_CRITERIA, 'truncated', 'advisory']) row[k] = [...new Set(row[k])];

  const known = (config.known || {});
  const isKnown = (c, name) => !!(known[c] && known[c][name]);
  const names = Object.keys(components).sort(byName);
  console.log(`a11y-kit auto: ${stories.length} stories, ${names.length} components${variant ? ` (${variant})` : ''}`);
  for (const c of AUTO_CRITERIA) {
    const hit = names.filter((n) => components[n][c].length);
    if (hit.length) console.log(`  ${c}: ${hit.length} component(s) — ${hit.map((n) => `${n}${isKnown(c, n) ? ' (known)' : ''}`).join(', ')}`);
  }
  const errors = names.reduce((sum, n) => sum + components[n].errors, 0);
  if (errors) console.log(`  story load errors: ${errors}`);

  if (ci) {
    let failing = 0;
    const rows = [];
    for (const n of names) {
      for (const c of AUTO_CRITERIA) {
        for (const l of components[n][c]) {
          const k = isKnown(c, n);
          if (!k) failing++;
          rows.push(`| ${n} | ${c} | ${k ? 'known' : 'fail'} | ${l.replace(/\|/g, '\\|')} |`);
          console.log(`::${k ? 'warning' : 'error'} title=a11y-auto::${n} ${c}: ${l}`);
        }
      }
      for (const l of components[n].advisory) console.log(`::warning title=a11y-auto advisory::${n}: ${l}`);
    }
    if (process.env.GITHUB_STEP_SUMMARY) {
      const head = [`### a11y auto${variant ? ` (${variant})` : ''}: ${failing} finding(s), ${errors} story load error(s)`, ''];
      const table = rows.length ? ['| Component | Criterion | | Finding |', '|---|---|---|---|', ...rows, ''] : [];
      await appendFile(process.env.GITHUB_STEP_SUMMARY, [...head, ...table].join('\n') + '\n');
    }
    process.exitCode = failing || errors ? 1 : 0;
    return;
  }

  let merged = components;
  if (only && existsSync(outFile)) {
    const prev = JSON.parse(await readFile(outFile, 'utf8')).components || {};
    merged = { ...prev, ...components };
  }
  const sorted = Object.fromEntries(Object.keys(merged).sort(byName).map((n) => [n, merged[n]]));
  const report = { $comment: 'Generated by a11y-kit auto against a built Storybook. Do not edit.', date: new Date().toISOString().slice(0, 10), components: sorted };
  await writeFile(outFile, JSON.stringify(report, null, 2) + '\n');
  console.log(`wrote ${path.relative(root, outFile)}`);
}

// Imported as a library (engine/pages.mjs) → no run of its own.
if (!globalThis.__a11yKitLibrary) await main();
