#!/usr/bin/env node
/**
 * a11y-kit · states
 *
 * Most ARIA defects appear only after an action: a list opens, a value is typed,
 * a key is pressed. For every story of a built Storybook this script finds the
 * widgets (popup buttons, comboboxes, tab lists, radio groups, an open dialog,
 * tooltip triggers, fields and toggles), drives each one through its WAI-ARIA
 * APG keyboard pattern on a fresh load of the story, and checks ARIA state after
 * every step. Criteria: 4.1.2, 2.1.1, 2.4.3, 1.4.13, 3.2.2.
 *
 * It also writes a screen-reader checklist per component (checklist/<C>.md):
 * what a screen reader should announce at each step, read from Chromium's tree,
 * for a person with VoiceOver / NVDA to confirm.
 *
 * Output: <outDir>/states.json, <outDir>/checklist/<Component>.md
 * Flags: --url  --only  --workers  --ci  --shard i/n  --fixtures  --group title  --story-timeout ms
 * Story parameters: a11y.states = { skip: [<rule> | 'keyboard'], reason }
 *                   a11y.expect.states = [<expected finding substrings>]  (calibration)
 *
 * Written from a behaviour description (clean-room rewrite, 2026-12).
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { context } from './context.mjs';

export const STATES_CRITERIA = ['4.1.2', '2.1.1', '2.4.3', '1.4.13', '3.2.2'];

export function criterionOf(rule) {
  if (rule.startsWith('keyboard-')) return '2.1.1';
  if (rule.startsWith('focus-')) return '2.4.3';
  if (rule.startsWith('hover-')) return '1.4.13';
  if (rule.startsWith('input-')) return '3.2.2';
  return '4.1.2';
}

const NO_MATCH_TEXT = 'zqxjv';
const TOAST_REGION = /^\s*- region "Notifications/;

// ---------------------------------------------------------------------------
// In-page helpers (serialised into the page with page.evaluate)
// ---------------------------------------------------------------------------

/** Installs window.__a11yStates with helpers used by the rules and the drivers. */
function installHelpers() {
  if (window.__a11yStates) return;
  const POPUP_ROLES = ['listbox', 'menu', 'dialog', 'alertdialog', 'grid', 'tree'];
  const hiddenByAttr = (el) => !!el.closest('[hidden], [inert]');
  const isVisible = (el) => {
    if (!el || !el.isConnected || hiddenByAttr(el)) return false;
    const s = getComputedStyle(el);
    if (s.display === 'contents') return [...el.children].some(isVisible);
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const hasBox = (el) => {
    if (!el || !el.isConnected || hiddenByAttr(el)) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false;
    if (s.display === 'contents') return [...el.children].some(hasBox);
    const r = el.getBoundingClientRect();
    return r.width > 1 || r.height > 1;
  };
  const inAriaHidden = (el) => !!el.closest('[aria-hidden="true"]');
  const ids = (el, attr) => (el.getAttribute(attr) || '').split(/\s+/).filter(Boolean);
  const byIds = (el, attr) => ids(el, attr).map((id) => document.getElementById(id)).filter(Boolean);
  const roleOf = (el) => {
    const explicit = el.getAttribute('role');
    if (explicit) return explicit.split(/\s+/)[0];
    const tag = el.tagName.toLowerCase();
    if (tag === 'button') return 'button';
    if (tag === 'a' && el.hasAttribute('href')) return 'link';
    if (tag === 'select') return el.multiple || el.size > 1 ? 'listbox' : 'combobox';
    if (tag === 'textarea') return 'textbox';
    if (tag === 'dialog') return 'dialog';
    if (tag === 'summary') return 'button';
    if (tag === 'input') {
      const t = (el.getAttribute('type') || 'text').toLowerCase();
      return { checkbox: 'checkbox', radio: 'radio', range: 'slider', number: 'spinbutton', search: 'searchbox', button: 'button', submit: 'button', reset: 'button' }[t] || 'textbox';
    }
    return '';
  };
  const accName = (el) => {
    const label = el.getAttribute('aria-label');
    if (label && label.trim()) return label.trim();
    const labelled = byIds(el, 'aria-labelledby').map((t) => (t.getAttribute('aria-label') || t.textContent || '').trim()).filter(Boolean).join(' ');
    if (labelled) return labelled;
    if (el.labels && el.labels.length) return [...el.labels].map((l) => l.textContent.trim()).join(' ');
    const title = el.getAttribute('title');
    if (title) return title.trim();
    return '';
  };
  const describe = (el) => {
    const role = roleOf(el) || el.tagName.toLowerCase();
    const name = (accName(el) || el.textContent || el.id || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return name ? `${role} "${name}"` : role;
  };
  const openPopups = () => [...document.querySelectorAll(POPUP_ROLES.map((r) => `[role="${r}"]`).join(', '))]
    .filter((p) => isVisible(p) && !inAriaHidden(p) && (p.closest('[data-radix-popper-content-wrapper], [data-radix-portal]') || ['dialog', 'alertdialog', 'menu', 'listbox'].includes(p.getAttribute('role'))));
  const inOpenPopup = (el) => openPopups().some((p) => p.contains(el) && p !== el);
  const disabled = (el) => el.disabled || el.getAttribute('aria-disabled') === 'true' || el.readOnly || el.getAttribute('aria-readonly') === 'true' || !!el.closest('fieldset[disabled]');
  const handlesKeys = (el) => {
    if (el.hasAttribute('onkeydown') || el.hasAttribute('onkeyup')) return true;
    const key = Object.keys(el).find((k) => k.startsWith('__reactProps$'));
    const props = key ? el[key] : null;
    return !!(props && (props.onKeyDown || props.onKeyUp || props.onKeyPress));
  };
  const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"]';
  const INTERACTIVE = 'button, a[href], input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="treeitem"], [role="combobox"], [role="slider"], [role="spinbutton"], [role="textbox"], [role="searchbox"]';

  /** ARIA state rules (4.1.2). Returns [{rule, text}]. */
  function ariaRules() {
    const out = [];
    const all = (sel) => [...document.querySelectorAll(sel)];

    for (const el of all('[role="combobox"][aria-expanded="true"]')) {
      if (isVisible(el) && !el.hasAttribute('aria-controls')) out.push({ rule: 'expanded-without-controls', text: `${describe(el)} is expanded but has no aria-controls` });
    }
    for (const el of all('[aria-expanded="true"][aria-controls]')) {
      if (!isVisible(el)) continue;
      const targets = byIds(el, 'aria-controls');
      if (targets.length && !targets.some(hasBox)) out.push({ rule: 'expanded-but-hidden', text: `${describe(el)} is aria-expanded="true" but its ${roleOf(targets[0]) || 'popup'} is hidden` });
    }
    for (const el of all('[aria-expanded="false"][aria-controls]')) {
      if (!isVisible(el)) continue;
      const targets = byIds(el, 'aria-controls');
      const popupLike = roleOf(el) === 'combobox' || (el.hasAttribute('aria-haspopup') && el.getAttribute('aria-haspopup') !== 'false')
        || targets.some((t) => POPUP_ROLES.includes(t.getAttribute('role')));
      if (popupLike && targets.some(isVisible)) out.push({ rule: 'collapsed-but-shown', text: `${describe(el)} is aria-expanded="false" but its popup is shown` });
    }
    for (const el of all('[aria-haspopup][aria-expanded="true"]')) {
      const v = el.getAttribute('aria-haspopup');
      if (v === 'false' || !isVisible(el)) continue;
      const want = v === 'true' ? 'menu' : v;
      const popups = byIds(el, 'aria-controls').filter(isVisible);
      if (!popups.length) continue;
      const ok = popups.some((p) => {
        const r = p.getAttribute('role');
        if (r === want || (want === 'dialog' && r === 'alertdialog')) return true;
        return !!p.querySelector(`[role="${want}"]${want === 'dialog' ? ', [role="alertdialog"]' : ''}`);
      });
      if (!ok) out.push({ rule: 'haspopup-role', text: `${describe(el)} has aria-haspopup="${v}" but its popup is a ${popups.map((p) => p.getAttribute('role') || p.tagName.toLowerCase()).join(', ')}` });
    }
    for (const el of all('[aria-labelledby], [aria-describedby], [aria-errormessage], [aria-activedescendant], [aria-controls]')) {
      if (!isVisible(el) || inAriaHidden(el)) continue;
      for (const attr of ['aria-labelledby', 'aria-describedby', 'aria-errormessage', 'aria-activedescendant', 'aria-controls']) {
        if (attr === 'aria-controls' && el.getAttribute('aria-expanded') !== 'true') continue;
        if (ids(el, attr).some((id) => !document.getElementById(id))) out.push({ rule: 'idref', text: `${describe(el)}: ${attr}="${el.getAttribute(attr)}" points to nothing` });
      }
    }
    for (const el of all(POPUP_ROLES.map((r) => `[role="${r}"]`).join(', '))) {
      if (!isVisible(el) || inAriaHidden(el)) continue;
      if (!accName(el)) out.push({ rule: 'unnamed-popup', text: `shown ${el.getAttribute('role')} has no name` });
    }
    for (const el of all('div[aria-label], div[aria-labelledby], span[aria-label], span[aria-labelledby]')) {
      if (el.hasAttribute('role') || !isVisible(el) || inAriaHidden(el)) continue;
      out.push({ rule: 'name-on-generic', text: `${el.tagName.toLowerCase()} "${accName(el).slice(0, 40)}" has aria-label/aria-labelledby but no role, so screen readers drop the name` });
    }
    for (const el of all('div[tabindex], span[tabindex], li[tabindex], p[tabindex]')) {
      if (el.hasAttribute('role') || el.id === 'theya-tab-start' || !isVisible(el)) continue;
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflow + s.overflowX + s.overflowY)) continue;
      if (!handlesKeys(el)) continue;
      out.push({ rule: 'focusable-generic', text: `focusable ${el.tagName.toLowerCase()} "${(el.textContent || '').trim().slice(0, 40)}" handles keys but has no role` });
    }
    const focused = document.activeElement;
    const popupHoldsFocus = focused && openPopups().some((p) => p.contains(focused));
    // A focus trap (guards around a modal layer) keeps Tab inside the layer that holds focus,
    // so the aria-hidden page behind it is out of reach for keyboard users too.
    const trapped = focused && focused !== document.body && !inAriaHidden(focused) && !!document.querySelector('[data-radix-focus-guard], [data-focus-guard]');
    // A modal popup shown on load takes focus when it opens; a harness that grabs focus
    // after render (a skip link, a tab-start marker) must not turn the page it hides into
    // a finding. Focus resting nowhere in particular + an open popup that can hold focus
    // counts as the popup holding it.
    const restingFocus = !focused || focused === document.body || focused.id === 'theya-tab-start';
    const modalPopup = restingFocus && openPopups().some((p) => p.tabIndex >= 0 || [...p.querySelectorAll(FOCUSABLE)].some((e) => e.tabIndex >= 0 && isVisible(e)));
    if (!popupHoldsFocus && !trapped && !modalPopup) {
      const dialogs = all('[role="dialog"], [role="alertdialog"], dialog[open]').filter((d) => isVisible(d) && !inAriaHidden(d));
      for (const el of all(FOCUSABLE)) {
        if (el.tabIndex < 0 || el.disabled || !!el.closest('fieldset[disabled]') || !isVisible(el)) continue;
        const hiddenAncestor = el.closest('[aria-hidden="true"]');
        if (!hiddenAncestor) continue;
        if (dialogs.length && !dialogs.some((d) => d.contains(el))) continue;
        if (hiddenAncestor.hasAttribute('data-aria-hidden') && openPopups().length) continue;
        out.push({ rule: 'focusable-in-hidden', text: `${describe(el)} is focusable inside aria-hidden` });
      }
    }
    for (const el of all(INTERACTIVE)) {
      if (!isVisible(el)) continue;
      const outer = el.parentElement && el.parentElement.closest(INTERACTIVE);
      if (!outer || !isVisible(outer)) continue;
      const outerRole = roleOf(outer);
      if (['textbox', 'searchbox'].includes(outerRole) || outer.tagName === 'INPUT' || outer.tagName === 'TEXTAREA' || outer.isContentEditable) continue;
      if (outerRole === 'treeitem' && roleOf(el) === 'treeitem') continue;
      out.push({ rule: 'nested-control', text: `${describe(el)} sits inside ${describe(outer)}; screen readers lose the inner control` });
    }
    return out;
  }

  const inOpenLayer = (el) => inOpenPopup(el) || !!el.closest('[role="dialog"], [role="alertdialog"], dialog[open]');
  const usableControl = (el) => isVisible(el) && !inAriaHidden(el) && !disabled(el) && !inOpenLayer(el);
  // A plain text field: an input whose own role is a widget (combobox, spinbutton) is driven as that widget instead.
  const isPlainField = (el) => {
    if (!usableControl(el)) return false;
    const explicit = el.getAttribute('role');
    if (explicit && !['textbox', 'searchbox'].includes(explicit)) return false;
    return el.tagName === 'TEXTAREA' || ['', 'text', 'search', 'email', 'number', 'tel', 'url'].includes((el.getAttribute('type') || '').toLowerCase());
  };
  const isPlainToggle = (el) => usableControl(el);

  /** Candidate widgets in a stable order: [{kind, idx, label, ...}]. */
  function discover() {
    const usable = (el) => isVisible(el) && !inAriaHidden(el) && !disabled(el);
    const take = (list, n) => list.slice(0, n);
    const found = [];
    const combos = take([...document.querySelectorAll('[role="combobox"]')].filter((el) => usable(el) && el.getAttribute('aria-expanded') !== 'true' && !inOpenPopup(el)), 2);
    combos.forEach((el, idx) => found.push({ kind: 'combobox', idx, label: describe(el), editable: el.tagName === 'INPUT' || el.isContentEditable || el.hasAttribute('aria-autocomplete') }));
    const popupButtons = take([...document.querySelectorAll('[aria-haspopup]:not([aria-haspopup="false"])')].filter((el) => {
      if (!usable(el) || roleOf(el) === 'combobox' || el.getAttribute('aria-expanded') === 'true' || inOpenPopup(el)) return false;
      const parent = el.parentElement;
      return !(parent && parent.querySelector('[role="combobox"]'));
    }), 2);
    popupButtons.forEach((el, idx) => found.push({ kind: 'popup', idx, label: describe(el), haspopup: el.getAttribute('aria-haspopup') }));
    for (const [kind, sel, item] of [['tablist', '[role="tablist"]', '[role="tab"]'], ['radiogroup', '[role="radiogroup"]', '[role="radio"], input[type="radio"]']]) {
      const group = [...document.querySelectorAll(sel)].find((g) => usable(g) && [...g.querySelectorAll(item)].filter(usable).length > 1);
      if (group) found.push({ kind, idx: [...document.querySelectorAll(sel)].indexOf(group), label: describe(group) });
    }
    const dialog = [...document.querySelectorAll('[role="dialog"], [role="alertdialog"], dialog[open]')].find((d) => isVisible(d) && !inAriaHidden(d));
    if (dialog) found.push({ kind: 'dialog', idx: 0, label: describe(dialog) });
    const tipTrigger = [...document.querySelectorAll('[data-state="closed"]')].find((el) => el.matches(FOCUSABLE) && el.tabIndex >= 0 && usable(el)
      && !el.hasAttribute('aria-expanded') && !el.hasAttribute('aria-haspopup') && !inOpenPopup(el));
    if (tipTrigger) found.push({ kind: 'hover', idx: 0, label: describe(tipTrigger) });
    const textTypes = ['', 'text', 'search', 'email', 'number', 'tel', 'url'];
    const field = [...document.querySelectorAll('input, textarea')].find(isPlainField);
    if (field) found.push({ kind: 'field', idx: 0, label: describe(field) });
    const toggle = [...document.querySelectorAll('input[type="checkbox"], [role="checkbox"], [role="switch"]')].find(isPlainToggle);
    if (toggle) found.push({ kind: 'toggle', idx: 0, label: describe(toggle) });
    return found;
  }

  /** Mark the element of a discovered widget with data-a11y-target and return true if found. */
  function mark(kind, idx) {
    document.querySelectorAll('[data-a11y-target]').forEach((el) => el.removeAttribute('data-a11y-target'));
    const usable = (el) => isVisible(el) && !inAriaHidden(el) && !disabled(el);
    let el = null;
    if (kind === 'combobox') el = [...document.querySelectorAll('[role="combobox"]')].filter((e) => usable(e) && e.getAttribute('aria-expanded') !== 'true' && !inOpenPopup(e))[idx];
    else if (kind === 'popup') el = [...document.querySelectorAll('[aria-haspopup]:not([aria-haspopup="false"])')].filter((e) => {
      if (!usable(e) || roleOf(e) === 'combobox' || e.getAttribute('aria-expanded') === 'true' || inOpenPopup(e)) return false;
      const parent = e.parentElement;
      return !(parent && parent.querySelector('[role="combobox"]'));
    })[idx];
    else if (kind === 'tablist') el = document.querySelectorAll('[role="tablist"]')[idx];
    else if (kind === 'radiogroup') el = document.querySelectorAll('[role="radiogroup"]')[idx];
    else if (kind === 'dialog') el = [...document.querySelectorAll('[role="dialog"], [role="alertdialog"], dialog[open]')].find((d) => isVisible(d) && !inAriaHidden(d));
    else if (kind === 'hover') el = [...document.querySelectorAll('[data-state="closed"]')].find((e) => e.matches(FOCUSABLE) && e.tabIndex >= 0 && usable(e) && !e.hasAttribute('aria-expanded') && !e.hasAttribute('aria-haspopup') && !inOpenPopup(e));
    else if (kind === 'field') el = [...document.querySelectorAll('input, textarea')].find(isPlainField);
    else if (kind === 'toggle') el = [...document.querySelectorAll('input[type="checkbox"], [role="checkbox"], [role="switch"]')].find(isPlainToggle);
    if (!el) return false;
    el.setAttribute('data-a11y-target', '');
    return true;
  }

  const target = () => document.querySelector('[data-a11y-target]');
  const state = () => {
    const el = target();
    const active = document.activeElement;
    const popups = el ? byIds(el, 'aria-controls') : [];
    return {
      expanded: el ? el.getAttribute('aria-expanded') : null,
      focusOnTarget: !!el && active === el,
      activeRole: active ? roleOf(active) : '',
      activeLabel: !active || active === document.body ? 'the page' : describe(active),
      ownPopups: el ? [...document.querySelectorAll('[role="dialog"], [role="alertdialog"], dialog[open]')].filter((d) => isVisible(d) && (popups.some((p) => d === p || d.contains(p) || p.contains(d)) || ids(el, 'aria-owns').includes(d.id))).length : 0,
      popupRole: popups.map((p) => roleOf(p)).find(Boolean) || '',
      activeDescendant: el ? !!el.getAttribute('aria-activedescendant') : false,
      optionsVisible: [...document.querySelectorAll('[role="option"]')].some(isVisible),
      inDialog: !!(el && el.closest('[role="dialog"], [role="alertdialog"], dialog')),
      focusInsidePopup: !!active && active !== el && (popups.some((p) => p.contains(active))
        || ids(active, 'aria-controls').some((id) => popups.some((p) => p.id === id || p.querySelector(`#${CSS.escape(id)}`)))
        || openPopups().some((p) => p.contains(active))),
      openPopups: openPopups().length,
      visibleDialogs: [...document.querySelectorAll('[role="dialog"], [role="alertdialog"], dialog[open]')].filter(isVisible).length,
      url: location.href,
    };
  };
  const groupInfo = (kind) => {
    const group = target();
    const itemSel = kind === 'tablist' ? '[role="tab"]' : '[role="radio"], input[type="radio"]';
    const items = [...group.querySelectorAll(itemSel)].filter((e) => isVisible(e) && !disabled(e));
    const selected = items.findIndex((e) => e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-checked') === 'true' || e.checked);
    const start = selected === -1 || selected === items.length - 1 ? 0 : selected;
    items.forEach((e) => e.removeAttribute('data-a11y-item'));
    items[start].setAttribute('data-a11y-item', '');
    const orientation = group.getAttribute('aria-orientation') || (kind === 'tablist' ? 'horizontal' : 'vertical');
    const rtl = getComputedStyle(group).direction === 'rtl';
    return { orientation, rtl };
  };
  const focusMovedInGroup = () => {
    const start = document.querySelector('[data-a11y-item]');
    const active = document.activeElement;
    return !!start && active !== start && target().contains(active);
  };
  const hoverContent = () => {
    const trigger = target();
    const described = trigger ? byIds(trigger, 'aria-describedby') : [];
    for (const d of described) {
      const wrapper = d.closest('[data-radix-popper-content-wrapper]');
      if (isVisible(wrapper || d)) return wrapper || d;
    }
    const poppers = [...document.querySelectorAll('[data-radix-popper-content-wrapper], [role="tooltip"]')].filter(isVisible);
    return poppers[poppers.length - 1] || null;
  };
  const hoverState = () => {
    const c = hoverContent();
    if (!c) return { shown: false };
    const r = c.getBoundingClientRect();
    return { shown: true, x: r.left + r.width / 2, y: r.top + r.height / 2, focusOnTrigger: document.activeElement === target() };
  };
  const targetCenter = () => {
    const r = target().getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  window.__a11yStates = { ariaRules, discover, mark, state, groupInfo, focusMovedInGroup, hoverState, targetCenter };
}

// ---------------------------------------------------------------------------
// Screen-reader checklist from an aria snapshot
// ---------------------------------------------------------------------------

const ROLE_WORDS = {
  button: 'button', link: 'link', textbox: 'edit text', searchbox: 'search text field', checkbox: 'checkbox',
  radio: 'radio button', switch: 'switch', combobox: 'combo box', slider: 'slider', spinbutton: 'stepper',
  tab: 'tab', menuitem: 'menu item', menuitemcheckbox: 'menu item checkbox', menuitemradio: 'menu item radio',
  option: 'option', listbox: 'list box', dialog: 'dialog', alertdialog: 'alert dialog', grid: 'grid', tree: 'tree',
  treeitem: 'tree item', radiogroup: 'radio group', tablist: 'tab list', toolbar: 'toolbar', group: 'group',
  menu: 'menu', menubar: 'menu bar', heading: 'heading', img: 'image', list: 'list', listitem: 'list item',
  table: 'table', row: 'row', cell: 'cell', columnheader: 'column header', rowheader: 'row header', navigation: 'navigation',
  region: 'region', main: 'main', banner: 'banner', contentinfo: 'content info', form: 'form', separator: 'separator',
  progressbar: 'progress bar', meter: 'meter', status: 'polite announcement', alert: 'announced at once', tooltip: 'tooltip',
  article: 'article', complementary: 'complementary', search: 'search', figure: 'figure', paragraph: 'text', code: 'code',
};
const NEEDS_NAME = new Set(['button', 'link', 'textbox', 'searchbox', 'checkbox', 'radio', 'switch', 'combobox', 'slider', 'spinbutton', 'tab', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'treeitem', 'img', 'dialog', 'alertdialog', 'listbox', 'tree', 'grid']);
const TEXTUAL = new Set(['text', 'paragraph', 'strong', 'emphasis', 'code', 'time', 'mark', 'deletion', 'insertion', 'subscript', 'superscript', 'term', 'definition', 'blockquote', 'caption', 'note']);

export function announcements(snapshot) {
  const out = [];
  const seen = new Set();
  const push = (s) => { if (!seen.has(s)) { seen.add(s); out.push(s); } };
  const lines = snapshot.split('\n');
  for (let k = 0; k < lines.length; k++) {
    const line = lines[k];
    if (TOAST_REGION.test(line)) continue;
    const m = /^(\s*)- ([a-z]+)(?: "((?:[^"\\]|\\.)*)")?((?: \[[^\]]*\])*)(?::\s*(.*))?$/.exec(line);
    if (!m) continue;
    const [, indent, role, quoted, attrs, inline] = m;
    const name = (quoted ?? (inline && !inline.endsWith(':') ? inline.replace(/^"|"$/g, '') : '') ?? '').trim();
    const hasChildren = (lines[k + 1] || '').match(/^(\s*)-/)?.[1]?.length > indent.length;
    if (TEXTUAL.has(role)) {
      if (name) push(`"${name}" — plain text (no role)`);
      continue;
    }
    if ((role === 'generic' || role === 'group' || role === 'toolbar' || role === 'none' || role === 'presentation') && !name) continue;
    if ((role === 'status' || role === 'alert' || role === 'log') && !name && !hasChildren) continue;
    const states = [...(attrs || '').matchAll(/\[([^\]]+)\]/g)].map((a) => a[1]).map((s) => {
      if (s === 'expanded') return 'expanded';
      if (s === 'expanded=false') return 'collapsed';
      if (s === 'checked' || s === 'checked=true') return 'checked';
      if (s === 'checked=false') return 'not checked';
      if (s === 'checked=mixed') return 'mixed';
      if (s === 'pressed' || s === 'pressed=true') return 'pressed';
      if (s === 'selected' || s === 'selected=true') return 'selected';
      if (s === 'disabled') return 'dimmed';
      if (s.startsWith('level=')) return `level ${s.slice(6)}`;
      return s;
    });
    if (role === 'combobox' && !states.includes('expanded') && !states.includes('collapsed')) states.push('collapsed');
    const word = ROLE_WORDS[role] || role;
    const label = name ? `**${name}**` : '(no name)';
    const flag = !name && NEEDS_NAME.has(role) ? ' — **no name: check**' : '';
    push(`${label}, ${word}${states.length ? `, ${states.join(', ')}` : ''}${flag}`);
  }
  return out.length ? out : ['(nothing announced)'];
}

// ---------------------------------------------------------------------------
// Story driving
// ---------------------------------------------------------------------------

async function load(page, url, id) {
  await page.goto(`${url}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`, { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction(() => {
    const root = document.querySelector('#storybook-root') || document.querySelector('#root');
    return root && root.childElementCount > 0;
  }, null, { timeout: 10000 }).catch(() => {});
  await page.waitForFunction(() => {
    const r = window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.currentRender;
    return r && ['completed', 'played', 'finished', 'errored', 'aborted'].includes(r.phase);
  }, null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(300);
  await page.evaluate(installHelpers);
}

/** Poll in-page state every ~100 ms for up to 1.5 s until `predicate(state)` holds. */
async function until(page, predicate, fn = 'state', arg = null, timeout = 1500) {
  const end = Date.now() + timeout;
  let last;
  while (Date.now() < end) {
    last = await page.evaluate(([f, a]) => window.__a11yStates[f](a), [fn, arg]);
    if (predicate(last)) return { ok: true, value: last };
    await page.waitForTimeout(100);
  }
  return { ok: false, value: last };
}

const snap = async (page) => (await page.locator('body').ariaSnapshot()).split('\n').filter((l) => !TOAST_REGION.test(l)).join('\n');

async function storyParams(page) {
  return page.evaluate(() => {
    const r = window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.currentRender;
    const p = r && r.story && r.story.parameters;
    return p ? JSON.parse(JSON.stringify(p.a11y || {})) : {};
  }).catch(() => ({}));
}

/**
 * Run one story: rules as rendered, then every widget's pattern on a fresh load.
 * Returns { findings: [{rule, where, text}], hovered, inputs, steps: [{title, lines}], params }.
 */
async function runStory(page, url, story) {
  const findings = [];
  const steps = [];
  let hovered = false;
  let inputs = false;

  await load(page, url, story.id);
  const params = await storyParams(page);
  const skip = new Set((params.states && params.states.skip) || []);
  const add = (rule, where, text) => { if (!skip.has(rule)) findings.push({ rule, where, text }); };
  const rules = async (where) => {
    for (const f of await page.evaluate(() => window.__a11yStates.ariaRules())) add(f.rule, where, f.text);
  };

  await rules('as rendered');
  steps.push({ title: 'As rendered', lines: announcements(await snap(page)) });
  const widgets = await page.evaluate(() => window.__a11yStates.discover());
  if (skip.has('keyboard')) return { findings, hovered, inputs, steps, params };

  for (const w of widgets) {
    await load(page, url, story.id);
    const marked = await page.evaluate(([k, i]) => window.__a11yStates.mark(k, i), [w.kind, w.idx]);
    if (!marked) continue;
    const t = page.locator('[data-a11y-target]').first();

    if (w.kind === 'combobox') {
      await t.focus();
      await page.keyboard.press('ArrowDown');
      let open = await until(page, (s) => s.expanded === 'true');
      if (!open.ok && w.editable) {
        await page.keyboard.type('a');
        open = await until(page, (s) => s.expanded === 'true');
        if (!open.ok) continue;
      } else if (!open.ok) {
        add('keyboard-open', w.label, "doesn't open with ArrowDown");
        continue;
      }
      await rules(`${w.label} open`);
      steps.push({ title: `Focus ${w.label}, press ArrowDown`, lines: announcements(await snap(page)) });
      const s1 = open.value;
      if (s1.optionsVisible && !s1.activeDescendant && s1.activeRole !== 'option') {
        await page.keyboard.press('ArrowDown');
        const moved = await until(page, (s) => s.activeDescendant || s.activeRole === 'option');
        if (!moved.ok) add('keyboard-option', w.label, "ArrowDown doesn't move to an option");
      }
      await page.keyboard.press('Escape');
      const closed = await until(page, (s) => s.expanded !== 'true');
      const returned = closed.ok ? await until(page, (s) => s.focusOnTarget) : closed;
      if (!closed.ok) add('keyboard-escape', w.label, "Escape doesn't close the popup");
      else if (!returned.ok) add('focus-return', w.label, `after Escape focus is on ${returned.value.activeLabel}, not back on the trigger`);
      else {
        await rules(`${w.label} after Escape`);
        if (!closed.value.inDialog) {
          await page.keyboard.press('Escape');
          const still = await until(page, (s) => s.focusOnTarget, 'state', null, 400);
          if (!still.ok) add('focus-return', w.label, 'a second Escape moves focus away from it');
        }
      }
      if (w.editable) {
        await t.focus();
        await page.keyboard.press('ControlOrMeta+a').catch(() => {});
        await page.keyboard.type(NO_MATCH_TEXT);
        await page.waitForTimeout(400);
        await rules(`${w.label} after typing "${NO_MATCH_TEXT}" (no match)`);
        steps.push({ title: `Type "${NO_MATCH_TEXT}"`, lines: announcements(await snap(page)) });
      }
    } else if (w.kind === 'popup') {
      const before = await page.evaluate(() => window.__a11yStates.state());
      if (before.openPopups) continue;
      await t.focus();
      await page.keyboard.press('Enter');
      let open = await until(page, (s) => s.expanded === 'true');
      if (!open.ok) {
        await t.click().catch(() => {});
        const clicked = await until(page, (s) => s.expanded === 'true');
        if (clicked.ok) add('keyboard-open', w.label, 'opens on click but not on Enter');
        continue;
      }
      await rules(`${w.label} open`);
      steps.push({ title: `Focus ${w.label}, press Enter`, lines: announcements(await snap(page)) });
      if (['menu', 'true', 'dialog'].includes(w.haspopup)) {
        const inside = await until(page, (s) => s.focusInsidePopup || s.activeDescendant);
        if (!inside.ok) add('focus-into-popup', w.label, `focus stays on ${inside.value.activeLabel}, not in the ${inside.value.popupRole || (w.haspopup === 'true' ? 'menu' : w.haspopup)} it opens`);
      }
      await page.keyboard.press('Escape');
      const closed = await until(page, (s) => s.expanded !== 'true');
      if (!closed.ok) add('keyboard-escape', w.label, "Escape doesn't close the popup");
      else {
        const back = await until(page, (s) => s.focusOnTarget || s.focusInsidePopup);
        if (!back.ok) add('focus-return', w.label, `after Escape focus is on ${back.value.activeLabel}, not back on the trigger`);
      }
    } else if (w.kind === 'tablist' || w.kind === 'radiogroup') {
      const info = await page.evaluate((k) => window.__a11yStates.groupInfo(k), w.kind);
      await page.locator('[data-a11y-item]').first().focus();
      const key = info.orientation === 'vertical' ? 'ArrowDown' : info.rtl ? 'ArrowLeft' : 'ArrowRight';
      await page.keyboard.press(key);
      const moved = await until(page, (v) => v, 'focusMovedInGroup');
      if (!moved.ok) add('keyboard-arrows', w.label, `${key} doesn't move focus to another ${w.kind === 'tablist' ? 'tab' : 'radio'}`);
    } else if (w.kind === 'dialog') {
      await page.keyboard.press('Escape');
      const gone = await until(page, () => true, 'state', null, 100);
      const closed = await until(page, (s) => s.visibleDialogs < (gone.value?.visibleDialogs ?? 1) || s.visibleDialogs === 0);
      if (!closed.ok) add('keyboard-escape', w.label, "Escape doesn't close it");
    } else if (w.kind === 'hover') {
      await t.focus();
      const byFocus = await until(page, (h) => h.shown, 'hoverState', null, 1000);
      if (byFocus.ok) {
        hovered = true;
        await page.keyboard.press('Escape');
        const dismissed = await until(page, (h) => !h.shown && h.focusOnTrigger !== false, 'hoverState');
        const focusKept = await page.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-a11y-target'));
        if (!dismissed.ok || !focusKept) add('hover-dismiss', w.label, "Escape doesn't close the content it shows on focus");
      }
      await page.evaluate(() => document.activeElement && document.activeElement.blur());
      await page.mouse.move(1, 1);
      await page.waitForTimeout(300);
      const c = await page.evaluate(() => window.__a11yStates.targetCenter());
      await page.mouse.move(c.x, c.y, { steps: 4 });
      const byHover = await until(page, (h) => h.shown, 'hoverState', null, 1500);
      if (byHover.ok) {
        hovered = true;
        await page.mouse.move(byHover.value.x, byHover.value.y, { steps: 6 });
        await page.waitForTimeout(300);
        const onContent = await page.evaluate(() => window.__a11yStates.hoverState());
        if (!onContent.shown) add('hover-hoverable', w.label, 'its content closes when the pointer moves onto it');
        else {
          await page.waitForTimeout(1500);
          const later = await page.evaluate(() => window.__a11yStates.hoverState());
          if (!later.shown) add('hover-persistent', w.label, 'its content closes by itself while the pointer is on it');
          else {
            await page.keyboard.press('Escape');
            const dismissed = await until(page, (h) => !h.shown, 'hoverState');
            if (!dismissed.ok) add('hover-dismiss', w.label, "Escape doesn't close the content it shows on hover");
          }
        }
      }
    } else if (w.kind === 'field' || w.kind === 'toggle') {
      await t.focus();
      await page.waitForTimeout(300);
      const before = await page.evaluate(() => window.__a11yStates.state());
      const focused = await page.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-a11y-target'));
      if (!focused) continue;
      if (w.kind === 'field') await page.keyboard.type('12');
      else if (focused) await page.keyboard.press('Space');
      else continue;
      await page.waitForTimeout(300);
      inputs = true;
      const after = await page.evaluate(() => window.__a11yStates.state());
      const stillFocused = (await page.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-a11y-target'))) || after.activeLabel === w.label;
      const doing = w.kind === 'field' ? 'typing in it' : 'toggling it';
      if (after.url !== before.url) add('input-change', w.label, `${doing} navigates to another page`);
      else if (after.visibleDialogs - after.ownPopups > before.visibleDialogs - before.ownPopups && !(stillFocused && after.expanded === 'true')) add('input-change', w.label, `${doing} opens a dialog`);
      else if (!stillFocused) add('input-change', w.label, `${doing} moves focus to ${after.activeLabel}`);
    }
  }
  return { findings: condenseFindings(findings), hovered, inputs, steps, params };
}

const likeKey = (text) => text.replace(/"[^"]*"/g, '"…"');
const moreLike = (n) => ` (and ${n} more like it)`;

/** Merge one story's findings that differ only in quoted text, keeping the first. */
function condenseFindings(findings) {
  const groups = new Map();
  for (const f of findings) {
    const key = `${f.rule}|${likeKey(f.where || '')}|${likeKey(f.text)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(f);
  }
  return [...groups.values()].map((g) => (g.length > 1 ? { ...g[0], text: g[0].text + moreLike(g.length - 1) } : g[0]));
}

/** The same merge for report lines (across stories of one component). */
function condense(lines) {
  const groups = new Map();
  for (const line of lines) {
    const key = likeKey(line);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(line);
  }
  return [...groups.values()].map((g) => (g.length > 1 ? g[0] + moreLike(g.length - 1) : g[0]));
}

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

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

function argValue(name) {
  const k = process.argv.indexOf(name);
  return k !== -1 ? process.argv[k + 1] : undefined;
}
const has = (name) => process.argv.includes(name);
const today = () => new Date().toISOString().slice(0, 10);
const byName = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }) || (a < b ? -1 : a > b ? 1 : 0);
const lineOf = (f) => `${f.rule}: ${f.where ? `${f.where}: ` : ''}${f.text}`;

function checklist(component, items) {
  const out = [
    `# ${component}: screen-reader checklist`,
    '',
    'Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.',
    '',
    'Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:',
    '',
    '1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).',
    '2. The name is what a person needs — not the value, not an icon caption.',
    '3. Changes are announced: opening, closing, selection, errors, loading.',
    '4. Nothing extra is announced: hidden content, repeated names, decorative text.',
    '',
    'Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).',
    '',
  ];
  for (const { story, result } of items) {
    out.push(`## ${story.name} (\`${story.id}\`)`, '');
    if (result.findings.length) {
      out.push('Script findings in this story — fix first or confirm with a screen reader:', '');
      for (const f of condense(result.findings.map(lineOf))) out.push(`- ${f}`);
      out.push('');
    }
    for (const step of result.steps) {
      out.push(`### ${step.title}`, '');
      for (const l of step.lines) out.push(`- ${l}`);
      out.push('');
    }
  }
  return out.join('\n');
}

async function main() {
  const url = (argValue('--url') || 'http://localhost:6008').replace(/\/+$/, '');
  const only = argValue('--only');
  const workers = Number(argValue('--workers') || 4);
  const ci = has('--ci');
  const fixtures = has('--fixtures');
  const shard = argValue('--shard');
  const groupByTitle = argValue('--group') === 'title';
  if (shard && !ci) throw new Error('a11y-kit states: --shard only works with --ci (a partial run would overwrite the report).');

  const ctx = await context();
  const { root, config, outDir } = ctx;
  const { chromium } = ctx.require('@playwright/test');

  const index = await (await fetch(`${url}/index.json`)).json();
  let stories = Object.values(index.entries || index.stories || {}).filter((e) => (e.type ?? 'story') === 'story');
  const isFixture = (s) => (s.tags || []).includes('a11y-fixture');
  stories = fixtures ? stories.filter(isFixture) : stories.filter((s) => !isFixture(s));
  if (only) stories = stories.filter((s) => s.title.toLowerCase().includes(only.toLowerCase()));

  let componentOf;
  if (fixtures) componentOf = (s) => s.id;
  else if (groupByTitle) componentOf = (s) => s.title.split('/').pop();
  else {
    const map = await config.componentTitles(root);
    componentOf = (s) => (map instanceof Map ? map.get(s.title) : map[s.title]);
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
  const bctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  // One story must never stall the whole run: a story that takes longer than
  // this is cut off (its page is closed, which rejects whatever it was awaiting)
  // and retried once, then reported as an error.
  const STORY_TIMEOUT = Number(argValue('--story-timeout') || 300000);
  let done = 0;
  const progress = (id) => {
    done++;
    if (ci) return;
    if (process.stderr.isTTY) process.stderr.write(`\r\x1b[K  states ${done}/${stories.length}  ${id}`);
    else process.stderr.write(`  states ${done}/${stories.length}  ${id}\n`);
  };
  const results = await pool(stories, workers, async (story) => {
    for (let attempt = 0; attempt < 2; attempt++) {
      const page = await bctx.newPage();
      let timer;
      try {
        const r = await Promise.race([
          runStory(page, url, story),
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
        if (attempt === 1) progress(story.id);
        await page.close().catch(() => {});
        if (attempt === 1) return { error: String(err && err.message ? err.message.split('\n')[0] : err) };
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
      if (r.error) { console.log(`✗ ${label}: did not load (${r.error})`); return; }
      const expected = r.params && r.params.expect && r.params.expect.states;
      if (!Array.isArray(expected)) { console.log(`✗ ${label}: no parameters.a11y.expect.states`); return; }
      const got = r.findings.map((f) => `${criterionOf(f.rule)}: ${lineOf(f)}`);
      const missed = expected.filter((e) => !got.some((g) => g.includes(e)));
      const unexpected = got.filter((g) => !expected.some((e) => g.includes(e)));
      if (!missed.length && !unexpected.length) { ok++; console.log(`✓ ${label}`); return; }
      console.log(`✗ ${label}`);
      for (const m of missed) console.log(`    missed: ${m}`);
      for (const u of unexpected) console.log(`    unexpected: ${u}`);
    });
    console.log(`\n${ok}/${stories.length} as expected`);
    process.exitCode = stories.length && ok === stories.length ? 0 : 1;
    return;
  }

  const components = {};
  const perComponent = {};
  stories.forEach((s, k) => {
    const name = componentOf(s);
    const row = (components[name] ??= { stories: 0, errors: 0, hovered: 0, inputs: 0, '4.1.2': [], '2.1.1': [], '2.4.3': [], '1.4.13': [], '3.2.2': [] });
    row.stories++;
    const r = results[k];
    if (r.error) { row.errors++; console.error(`✗ ${s.title} › ${s.name}: ${r.error}`); return; }
    if (r.hovered) row.hovered++;
    if (r.inputs) row.inputs++;
    const byCriterion = {};
    for (const f of r.findings) (byCriterion[criterionOf(f.rule)] ??= []).push(lineOf(f));
    for (const [sc, lines] of Object.entries(byCriterion)) {
      for (const l of condense(lines)) {
        const line = `${s.name}: ${l}`;
        if (!row[sc].includes(line)) row[sc].push(line);
      }
    }
    (perComponent[name] ??= []).push({ story: s, result: r });
  });

  const names = Object.keys(components).sort(byName);
  const hits = names.flatMap((n) => STATES_CRITERIA.flatMap((sc) => components[n][sc].map((line) => ({ n, sc, line }))));
  const errors = names.reduce((sum, n) => sum + components[n].errors, 0);
  console.log(`a11y-kit states: ${stories.length} stories, ${names.length} components, ${names.filter((n) => STATES_CRITERIA.some((sc) => components[n][sc].length)).length} with findings`);
  for (const h of hits) console.log(`  ${h.n} ${h.sc}: ${h.line}`);

  if (ci) {
    for (const h of hits) console.log(`::error title=a11y-states::${h.n} ${h.sc}: ${h.line}`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      const lines = [`### a11y states: ${hits.length} finding(s), ${errors} story load error(s)`, '', ...hits.map((h) => `- ${h.n} ${h.sc}: ${h.line}`), ''];
      await writeFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'), { flag: 'a' });
    }
    process.exitCode = hits.length || errors ? 1 : 0;
    return;
  }

  const outFile = path.join(outDir, 'states.json');
  let merged = components;
  if (only && existsSync(outFile)) merged = { ...(JSON.parse(await readFile(outFile, 'utf8')).components ?? {}), ...components };
  const sorted = Object.fromEntries(Object.keys(merged).sort(byName).map((k) => [k, merged[k]]));
  await writeFile(outFile, JSON.stringify({ $comment: 'Generated by scripts/a11y-states.mjs. Do not edit.', date: today(), components: sorted }, null, 2) + '\n');
  const dir = path.join(outDir, 'checklist');
  await mkdir(dir, { recursive: true });
  for (const [name, items] of Object.entries(perComponent)) await writeFile(path.join(dir, `${name}.md`), checklist(name, items));
  console.log(`wrote ${path.relative(process.cwd(), outFile)} and ${Object.keys(perComponent).length} checklist(s)`);
}

await main();
