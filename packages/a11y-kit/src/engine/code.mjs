#!/usr/bin/env node
/**
 * a11y-kit · code
 *
 * Static, browser-free check of component source and global styles for WCAG
 * criteria that show up in code rather than in a rendered story:
 *   2.1.4 single-key shortcuts      2.5.1 pointer gestures
 *   2.5.2 pointer cancellation      2.5.7 dragging movements
 *   3.3.8 accessible authentication 2.3.1 three flashes
 *   2.2.1 timing adjustable         2.2.2 pause, stop, hide
 *   1.3.5 identify input purpose
 *
 * Output: <outDir>/code.json — evidence for the matrix builder ("code" source for
 * 2.1.4 / 2.5.1 / 2.5.7 / 3.3.8, gate for 2.2.1 / 2.2.2 / 1.3.5). Library-level
 * findings (2.5.2, 2.3.1) go to the "$library" row and never fail a component.
 *
 * Flags: --only <substring>  --ci  --fixtures
 * Skip a criterion in one file with a comment:  a11y-code-skip: 2.5.7 <reason>
 *
 * Written from a behaviour description (clean-room rewrite, 2026-12).
 */
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { context } from './context.mjs';

export const CRITERIA = ['2.1.4', '2.5.1', '2.5.2', '2.5.7', '3.3.8', '2.3.1', '2.2.1', '2.2.2', '1.3.5'];
export const COMPONENT_CRITERIA = ['2.1.4', '2.5.1', '2.5.7', '3.3.8', '2.2.1', '2.2.2', '1.3.5'];
export const LIBRARY_CRITERIA = ['2.5.2', '2.3.1'];

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CALIBRATION_DIR = path.resolve(HERE, '../../calibration/code');

// ---------------------------------------------------------------------------
// Source preparation
// ---------------------------------------------------------------------------

const LONG_STRING = 20; // string literals longer than this are blanked out

/**
 * Remove comments and blank the content of long string literals, keeping every
 * newline so line numbers still match the file. Short strings stay (a key
 * comparison against one character must remain visible).
 */
export function prepareSource(text) {
  const out = text.split('');
  const blank = (from, to) => {
    for (let k = from; k < to; k++) if (out[k] !== '\n') out[k] = ' ';
  };
  let i = 0;
  const n = text.length;
  while (i < n) {
    const c = text[i];
    const next = text[i + 1];
    if (c === '/' && next === '/') {
      const end = text.indexOf('\n', i);
      const stop = end === -1 ? n : end;
      blank(i, stop);
      i = stop;
    } else if (c === '/' && next === '*') {
      const end = text.indexOf('*/', i + 2);
      const stop = end === -1 ? n : end + 2;
      blank(i, stop);
      i = stop;
    } else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && text[j] !== c) {
        if (text[j] === '\\') j++;
        else if (c !== '`' && text[j] === '\n') break; // unterminated plain string
        j++;
      }
      if (j - i - 1 > LONG_STRING && !(c === '`' && text.slice(i, j).includes('${'))) blank(i + 1, j);
      i = j + 1;
    } else {
      i++;
    }
  }
  return out.join('');
}

function lineAt(text, index) {
  let line = 1;
  for (let k = 0; k < index && k < text.length; k++) if (text[k] === '\n') line++;
  return line;
}

const OPEN = { '(': ')', '{': '}', '[': ']' };

/** Index of the bracket that closes the one at `start`, or -1. */
function matchBracket(text, start) {
  const stack = [OPEN[text[start]]];
  for (let k = start + 1; k < text.length; k++) {
    const ch = text[k];
    if (ch === '"' || ch === "'" || ch === '`') {
      let j = k + 1;
      while (j < text.length && text[j] !== ch) j += text[j] === '\\' ? 2 : 1;
      k = j;
      continue;
    }
    if (OPEN[ch]) stack.push(OPEN[ch]);
    else if (ch === stack[stack.length - 1]) {
      stack.pop();
      if (!stack.length) return k;
    }
  }
  return -1;
}

/** Split an argument list "a, (b, c) => {...}, 300" at top-level commas. */
function splitArgs(inner) {
  const parts = [];
  let depth = 0;
  let last = 0;
  for (let k = 0; k < inner.length; k++) {
    const ch = inner[k];
    if (ch === '(' || ch === '{' || ch === '[') depth++;
    else if (ch === ')' || ch === '}' || ch === ']') depth--;
    else if (ch === ',' && depth === 0) {
      parts.push(inner.slice(last, k));
      last = k + 1;
    }
  }
  parts.push(inner.slice(last));
  return parts.map((s) => s.trim());
}

/** Find the body of a function declared in this file by name. */
function functionBody(text, name) {
  const decl = [
    new RegExp(`function\\s+${name}\\s*\\(`),
    new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*(?:useCallback\\s*\\()?\\s*(?:async\\s*)?(?:\\([^)]*\\)|\\w+)\\s*(?::[^=]+)?=>`),
  ];
  for (const re of decl) {
    const m = re.exec(text);
    if (!m) continue;
    const brace = text.indexOf('{', m.index + m[0].length - 1);
    const arrowExpr = text.slice(m.index + m[0].length).match(/^\s*([^{\s][^\n;]*)/);
    if (arrowExpr && (brace === -1 || brace > m.index + m[0].length + arrowExpr[0].length)) return arrowExpr[1];
    if (brace === -1) continue;
    const end = matchBracket(text, brace);
    if (end !== -1) return text.slice(brace, end + 1);
  }
  return null;
}

/**
 * Resolve a handler expression to something searchable:
 *   inline arrow/function → its text; bare identifier → its declaration body;
 *   bare `onSomething` prop → marked as an action call.
 */
function resolveHandler(text, expr) {
  const e = expr.trim();
  if (/^[A-Za-z_$][\w$]*$/.test(e)) {
    const body = functionBody(text, e);
    if (body !== null) return { body, isPropAction: false };
    // Not declared here: an `onSomething` name is the caller's action prop.
    return { body: e, isPropAction: /^on[A-Z]\w*$/.test(e) };
  }
  if (/^props\.on[A-Z]\w*$/.test(e)) return { body: e, isPropAction: true };
  return { body: e, isPropAction: false };
}

/** JSX attribute expressions: attr={...}. Returns [{index, expr}]. */
function jsxAttrs(text, names) {
  const out = [];
  const re = new RegExp(`\\b(${names.join('|')})\\s*=\\s*\\{`, 'g');
  let m;
  while ((m = re.exec(text))) {
    const open = m.index + m[0].length - 1;
    const close = matchBracket(text, open);
    if (close === -1) continue;
    out.push({ index: m.index, name: m[1], expr: text.slice(open + 1, close) });
  }
  return out;
}

/** addEventListener('type', handler) calls. target: optional regex source for the receiver. */
function listeners(text, types, target = null) {
  const out = [];
  const recv = target ? `(?:${target})\\s*\\??\\.\\s*` : '(?:[\\w$.\\]\\)]+\\s*\\??\\.\\s*)?';
  const re = new RegExp(`${recv}addEventListener\\s*\\(`, 'g');
  let m;
  while ((m = re.exec(text))) {
    const open = m.index + m[0].length - 1;
    const close = matchBracket(text, open);
    if (close === -1) continue;
    const args = splitArgs(text.slice(open + 1, close));
    const type = (args[0] || '').replace(/['"`]/g, '').trim();
    if (!types.includes(type)) continue;
    out.push({ index: m.index, type, expr: args[1] || '' });
  }
  return out;
}

/** Calls like setTimeout(cb, delay). */
function timerCalls(text, fn) {
  const out = [];
  const re = new RegExp(`\\b${fn}\\s*\\(`, 'g');
  let m;
  while ((m = re.exec(text))) {
    const open = m.index + m[0].length - 1;
    const close = matchBracket(text, open);
    if (close === -1) continue;
    const args = splitArgs(text.slice(open + 1, close));
    const delayRaw = args[1] ?? '';
    const num = /^\d[\d_]*$/.test(delayRaw) ? Number(delayRaw.replace(/_/g, '')) : null;
    out.push({ index: m.index, callback: args[0] || '', delay: num, delayRaw });
  }
  return out;
}

/** JSX opening tags of the given element names: [{index, tag, attrs}]. */
function jsxTags(text, names) {
  const out = [];
  const re = new RegExp(`<(${names.join('|')})(?=[\\s/>])`, 'g');
  let m;
  while ((m = re.exec(text))) {
    let k = m.index + m[0].length;
    let depth = 0;
    for (; k < text.length; k++) {
      const ch = text[k];
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      else if (ch === '>' && depth === 0) break;
    }
    out.push({ index: m.index, tag: m[1], attrs: text.slice(m.index + m[0].length, k) });
  }
  return out;
}

/** Value of a JSX attribute: {kind:'literal', value} | {kind:'dynamic'} | null when absent. */
function attr(attrs, names) {
  for (const name of names) {
    const lit = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*["'\`]([^"'\`]*)["'\`]\\s*\\})`).exec(attrs);
    if (lit) return { kind: 'literal', value: (lit[1] ?? lit[2] ?? lit[3] ?? '').trim() };
    const dyn = new RegExp(`\\b${name}\\s*=\\s*\\{`).exec(attrs);
    if (dyn) return { kind: 'dynamic' };
    if (new RegExp(`\\b${name}(?=[\\s/>]|$)`).test(attrs)) return { kind: 'literal', value: 'true' };
  }
  return null;
}

// ---------------------------------------------------------------------------
// Skip comments
// ---------------------------------------------------------------------------

/** Criteria a file disables with `a11y-code-skip: <criteria> <reason>`. */
export function skippedCriteria(raw) {
  const skipped = new Set();
  const re = /a11y-code-skip:\s*([0-9.,\s]+)/g;
  let m;
  while ((m = re.exec(raw))) {
    for (const sc of m[1].split(/[\s,]+/)) if (CRITERIA.includes(sc)) skipped.add(sc);
  }
  return skipped;
}

// ---------------------------------------------------------------------------
// Checks. Each takes {raw, src, file, isCss} and returns [{index, msg}].
// ---------------------------------------------------------------------------

const MODIFIER = /\b(?:ctrlKey|metaKey|altKey)\b/;
const IN_FIELD = /\b(?:isContentEditable|contentEditable)\b|tagName|\b(?:INPUT|TEXTAREA)\b|closest\s*\(\s*['"`](?:input|textarea)/i;
const SINGLE_KEY_CMP = /\.key(?:\s*\.\s*toLowerCase\s*\(\s*\)|\s*\.\s*toUpperCase\s*\(\s*\))?\s*[!=]==?\s*['"`]([^'"`\s])['"`]|['"`]([^'"`\s])['"`]\s*[!=]==?\s*\w+\.key\b|case\s+['"`]([^'"`\s])['"`]\s*:/;

function check214({ src }) {
  const found = [];
  const global = [
    ...listeners(src, ['keydown', 'keyup', 'keypress'], 'document|window|globalThis'),
    ...[...src.matchAll(/\b(?:document|window)\s*\.\s*on(?:keydown|keyup|keypress)\s*=\s*/g)].map((m) => ({
      index: m.index,
      expr: src.slice(m.index + m[0].length).split('\n')[0],
    })),
  ];
  for (const l of global) {
    const { body } = resolveHandler(src, l.expr);
    const m = SINGLE_KEY_CMP.exec(body);
    if (!m) continue;
    if (MODIFIER.test(body) || IN_FIELD.test(body)) continue;
    const key = m[1] ?? m[2] ?? m[3];
    found.push({
      index: l.index,
      msg: `document/window key handler reacts to the single character "${key}" without Ctrl/Alt/Meta; it fires wherever focus is and cannot be turned off. Require a modifier, scope it to the focused component, or use the shared hotkey helper in src/lib`,
    });
  }
  for (const m of src.matchAll(/\buseHotkeys?\s*\(\s*['"`]([^'"`]+)['"`]/g)) {
    const keys = m[1].split(/[,\s]+/).filter(Boolean);
    for (const k of keys) {
      if (/[+]/.test(k)) continue;
      if (k.length !== 1) continue;
      found.push({ index: m.index, msg: `hotkey hook bound to the single key "${k}" without a modifier; add Ctrl/⌘ or Alt` });
    }
  }
  return found;
}

const HAS_CLICK_OR_KEYS = /\bon(?:Click|KeyDown|KeyUp)\b|<button\b|<Button\b|role\s*=\s*["'{]\s*["'`]?button/;

function check251({ src }) {
  if (HAS_CLICK_OR_KEYS.test(src)) return [];
  const found = [];
  for (const m of src.matchAll(/\btouches\s*\.\s*length\s*(?:>\s*1|>=\s*2|===?\s*2)/g)) {
    found.push({ index: m.index, msg: 'multi-point gesture (two or more touches) with no click or keyboard way to do the same thing' });
  }
  for (const m of src.matchAll(/from\s+['"`](hammerjs|@use-gesture\/[\w-]+|react-swipeable)['"`]/g)) {
    found.push({ index: m.index, msg: `gesture library "${m[1]}" with no click or keyboard alternative in this file` });
  }
  const tracksPath = /\b(?:clientX|clientY|pageX|pageY|deltaX|deltaY|screenX|screenY)\b|swipe/i.test(src);
  if (tracksPath) {
    const moves = [...src.matchAll(/\bonTouchMove\b|['"`]touchmove['"`]/g)];
    if (moves.length) {
      found.push({ index: moves[0].index, msg: 'path-based touch gesture (touchmove with coordinate deltas / swipe) with no single-pointer click or keyboard alternative' });
    }
  }
  return found;
}

const ACTION_CALL = /\bon(?:Change|Select|Click|Submit|Toggle|Open|Close|Delete|Remove|Clear|Confirm|Commit|Action)\w*\s*(?:\?\.)?\s*\(|\b(?:router|history)\s*\.\s*(?:push|replace)\s*\(|\bnavigate\s*\(|\blocation\s*\.\s*(?:href\s*=|assign\s*\(|replace\s*\()|\bwindow\s*\.\s*location\s*=|\.\s*(?:submit|requestSubmit)\s*\(/;

function check252({ src }) {
  const found = [];
  const downs = [
    ...jsxAttrs(src, ['onPointerDown', 'onMouseDown', 'onTouchStart']).map((a) => ({ index: a.index, expr: a.expr, ev: a.name })),
    ...listeners(src, ['pointerdown', 'mousedown', 'touchstart']).map((l) => ({ index: l.index, expr: l.expr, ev: l.type })),
  ];
  for (const d of downs) {
    const { body, isPropAction } = resolveHandler(src, d.expr);
    if (!isPropAction && !ACTION_CALL.test(body)) continue; // visual-only or unclear: do not flag
    found.push({
      index: d.index,
      msg: `action fires on ${d.ev} (press), so it cannot be cancelled by moving the pointer away; run it on click / pointerup and keep only focus or visual state on press`,
    });
  }
  return found;
}

function check257({ src }) {
  const dragSignals = [];
  for (const m of src.matchAll(/from\s+['"`](@dnd-kit\/[\w-]+|react-dnd|react-draggable|sortablejs|react-beautiful-dnd)['"`]/g)) {
    dragSignals.push({ index: m.index, what: `drag-and-drop library "${m[1]}"` });
  }
  const capture = /setPointerCapture/.exec(src);
  if (capture && /\bonPointerMove\b|['"`]pointermove['"`]/.test(src)) dragSignals.push({ index: capture.index, what: 'pointer capture with pointermove dragging' });
  for (const m of src.matchAll(/\bdraggable\s*(?:=\s*(?:\{\s*true\s*\}|["']true["'])|(?=[\s/>]))/g)) {
    dragSignals.push({ index: m.index, what: 'draggable element' });
  }
  if (!dragSignals.length) return [];
  const keyboardPath = /\bArrow(?:Up|Down|Left|Right)\b|\bKeyboardSensor\b|\bonKeyDown\b/.test(src);
  const inputPath = /<input\b|<Input\b|<NumberField\b|type\s*=\s*["']number["']/.test(src);
  if (keyboardPath || inputPath) return [];
  return dragSignals.map((d) => ({
    index: d.index,
    msg: `${d.what} with no single-pointer or keyboard alternative (arrow keys, KeyboardSensor or a position field)`,
  }));
}

const PASSWORD_OK = new Set(['current-password', 'new-password', 'off']);

function check338({ src, file }) {
  const isAuth = /type\s*=\s*(?:["']password["']|\{\s*["'`]password["'`]\s*\})/.test(src) || /login|signin|sign-in|auth/i.test(path.basename(file));
  if (!isAuth) return [];
  const found = [];
  for (const t of jsxTags(src, ['input', 'Input', 'TextField', 'PasswordInput', 'Password'])) {
    const type = attr(t.attrs, ['type']);
    if (!(type && type.kind === 'literal' && type.value === 'password')) continue;
    const ac = attr(t.attrs, ['autoComplete', 'autocomplete']);
    if (!ac) {
      found.push({ index: t.index, msg: 'password field without autocomplete; password managers cannot fill it. Use autoComplete="current-password" (sign in) or "new-password" (sign up / change)' });
    } else if (ac.kind === 'literal' && !PASSWORD_OK.has(ac.value)) {
      found.push({ index: t.index, msg: `password field with autocomplete="${ac.value}"; use "current-password" or "new-password" so password managers can fill it` });
    }
  }
  for (const a of jsxAttrs(src, ['onPaste'])) {
    const { body } = resolveHandler(src, a.expr);
    if (/preventDefault\s*\(/.test(body)) {
      found.push({ index: a.index, msg: 'paste is cancelled in an authentication form; this blocks password managers and copy-paste of one-time codes' });
    }
  }
  return found;
}

/** Duration token → milliseconds. */
function ms(token) {
  const m = /^(\d*\.?\d+)(ms|s)$/.exec(token);
  if (!m) return null;
  return m[2] === 's' ? Number(m[1]) * 1000 : Number(m[1]);
}

function keyframesFlash(raw, name) {
  const re = new RegExp(`@keyframes\\s+${name.replace(/[-]/g, '\\-')}\\s*\\{`);
  const m = re.exec(raw);
  if (!m) return null;
  const open = raw.indexOf('{', m.index);
  const close = matchBracket(raw, open);
  if (close === -1) return null;
  const body = raw.slice(open, close);
  const opacities = [...body.matchAll(/opacity\s*:\s*(\d*\.?\d+)/g)].map((x) => Number(x[1]));
  if (opacities.length >= 2 && Math.max(...opacities) - Math.min(...opacities) >= 0.8) return 'opacity swings';
  if (/visibility\s*:\s*hidden/.test(body)) return 'visibility toggles';
  const bgs = new Set([...body.matchAll(/background(?:-color)?\s*:\s*([^;}\n]+)/g)].map((x) => x[1].trim()));
  if (bgs.size >= 2) return 'background changes';
  return null;
}

function check231({ raw, src, isCss }) {
  const found = [];
  if (isCss) {
    for (const rule of raw.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const decl = rule[2];
      const animations = [];
      for (const a of decl.matchAll(/(?:^|[;\s])animation\s*:\s*([^;]+)/g)) {
        for (const one of a[1].split(',')) {
          const parts = one.trim().split(/\s+/);
          const duration = parts.map(ms).find((v) => v !== null);
          const infinite = parts.includes('infinite');
          const name = parts.find((p) => ms(p) === null && !/^(infinite|linear|ease|ease-in|ease-out|ease-in-out|alternate|reverse|normal|forwards|backwards|both|none|running|paused|\d+|steps\(.*|cubic-bezier\(.*)$/.test(p));
          animations.push({ name, duration, infinite });
        }
      }
      const longName = /animation-name\s*:\s*([\w-]+)/.exec(decl);
      if (longName) {
        const d = /animation-duration\s*:\s*([\d.]+m?s)/.exec(decl);
        animations.push({ name: longName[1], duration: d ? ms(d[1]) : null, infinite: /animation-iteration-count\s*:\s*infinite/.test(decl) });
      }
      for (const a of animations) {
        if (!a.infinite || a.duration === null || a.duration >= 334 || !a.name) continue;
        const why = keyframesFlash(raw, a.name);
        if (!why) continue;
        found.push({
          index: rule.index + rule[1].length,
          msg: `infinite animation "${a.name}" cycles every ${a.duration}ms (more than three times a second) and its keyframes flash (${why}); slow it to 334ms or more, make the change gradual, or drop it under prefers-reduced-motion`,
        });
      }
    }
    return found;
  }
  for (const t of timerCalls(src, 'setInterval')) {
    if (t.delay === null || t.delay >= 167) continue;
    const { body } = resolveHandler(src, t.callback);
    if (!/\bopacity\b|\bvisibility\b|\bdisplay\b|\bhidden\b|classList\s*\.\s*toggle|className/.test(body)) continue;
    found.push({ index: t.index, msg: `setInterval every ${t.delay}ms toggles visibility (a full flash is two toggles, so more than three flashes a second)` });
  }
  return found;
}

const DISMISS_CALL = /\b(?:close|hide|remove|dismiss|onClose|onDismiss|onExpire|onTimeout)\w*\s*(?:\?\.)?\s*\(|\bset(?:Open|Visible|Show|Shown|IsOpen)\s*\(\s*false\s*\)|\bnavigate\s*\(|\b(?:router|history)\s*\.\s*(?:push|replace)\s*\(|\blocation\s*\.\s*(?:href|assign|replace)/;

function check221({ src }) {
  if (/from\s+['"`]sonner['"`]/.test(src)) return []; // sonner pauses on hover, focus and hidden tab
  const canAdjust = /\b(?:pause|resume|extend|snooze|keepAlive)/i.test(src)
    || (/\bon(?:MouseEnter|Focus|PointerEnter)\b|['"`](?:mouseenter|focusin|pointerenter)['"`]/.test(src) && /\bclearTimeout\s*\(/.test(src));
  if (canAdjust) return [];
  const found = [];
  for (const t of timerCalls(src, 'setTimeout')) {
    if (t.delay !== null && t.delay < 1000) continue; // animation sequencing, not a time limit
    const { body } = resolveHandler(src, t.callback);
    if (!DISMISS_CALL.test(body)) continue;
    const when = t.delay !== null ? `after ${t.delay / 1000}s` : `after a delay (${t.delayRaw || 'computed'})`;
    found.push({ index: t.index, msg: `content closes, hides or leaves ${when} with no way to pause, extend or turn the limit off (hover/focus pause, "extend" action)` });
  }
  return found;
}

const ADVANCE = /\b(?:next\w*|step|index|page|slide\w*|scroll(?:To|By|Left|Top|IntoView)?|set(?:Current|Active|Index|Step|Page|Slide)\w*)\b/i;
const CLOCK_ONLY = /new\s+Date|Date\s*\.\s*now|\bsetNow\b|\bsetTime\b|\bsetClock\b/;

function check222({ src }) {
  const scan = src.replace(/stopPropagation/g, '');
  if (/\b(?:pause|stop|isPlaying|playing)/i.test(scan)) return [];
  const found = [];
  for (const t of timerCalls(src, 'setInterval')) {
    const { body } = resolveHandler(src, t.callback);
    if (!ADVANCE.test(body)) continue;
    if (CLOCK_ONLY.test(body) && !/\b(?:next|slide|page|step|index|scroll)/i.test(body)) continue;
    found.push({ index: t.index, msg: 'setInterval moves content on by itself (next slide / step / scroll) with no pause or stop control' });
  }
  const auto = [
    ...src.matchAll(/\bAutoplay\s*\(|from\s+['"`]embla-carousel-autoplay['"`]/g),
    ...src.matchAll(/\bautoPlay(?:\s*=\s*\{\s*true\s*\}|(?=[\s/>]))/g),
    ...src.matchAll(/\bautoplay\s*:\s*true\b/g),
  ];
  if (auto.length) found.push({ index: auto[0].index, msg: 'content plays automatically (autoplay) with no pause or stop control' });
  return found;
}

const PURPOSES = [
  { re: /^e-?mail$/i, token: 'email' },
  { re: /^(?:phone|tel|telephone|mobile)$/i, token: 'tel' },
  { re: /^(?:first-?name|given-?name|fname)$/i, token: 'given-name' },
  { re: /^(?:last-?name|family-?name|surname|lname)$/i, token: 'family-name' },
  { re: /^(?:full-?name|name)$/i, token: 'name' },
  { re: /^(?:user-?name|login)$/i, token: 'username' },
  { re: /^(?:address|street|street-?address|address-?line-?1?)$/i, token: 'street-address' },
  { re: /^(?:city|town)$/i, token: 'address-level2' },
  { re: /^(?:zip|zip-?code|postal|postal-?code|postcode)$/i, token: 'postal-code' },
  { re: /^country$/i, token: 'country-name' },
  { re: /^(?:org|organization|organisation|company)$/i, token: 'organization' },
  { re: /^(?:bday|birthday|birth-?date|date-?of-?birth|dob)$/i, token: 'bday' },
];
const NO_PURPOSE_TYPES = new Set(['hidden', 'checkbox', 'radio', 'range', 'file', 'button', 'submit', 'reset', 'search', 'password', 'color', 'image']);

function check135({ src }) {
  const found = [];
  for (const t of jsxTags(src, ['input', 'Input', 'TextField', 'InputGroupInput', 'InlineEdit'])) {
    const type = attr(t.attrs, ['type']);
    const typeValue = type && type.kind === 'literal' ? type.value.toLowerCase() : null;
    if (typeValue && NO_PURPOSE_TYPES.has(typeValue)) continue;
    let token = null;
    if (typeValue === 'email') token = 'email';
    else if (typeValue === 'tel') token = 'tel';
    else {
      for (const key of ['name', 'id']) {
        const v = attr(t.attrs, [key]);
        if (!v || v.kind !== 'literal') continue;
        const hit = PURPOSES.find((p) => p.re.test(v.value));
        if (hit) { token = hit.token; break; }
      }
    }
    if (!token) continue;
    const ac = attr(t.attrs, ['autoComplete', 'autocomplete']);
    if (!ac) {
      found.push({ index: t.index, msg: `<${t.tag}> collects a WCAG input purpose but has no autoComplete; add autoComplete="${token}"` });
    } else if (ac.kind === 'literal' && ac.value === 'off' && (typeValue === 'email' || typeValue === 'tel')) {
      found.push({ index: t.index, msg: `<${t.tag} type="${typeValue}"> turns autofill off; use autoComplete="${token}"` });
    }
  }
  return found;
}

export const CHECKS = {
  '2.1.4': check214,
  '2.5.1': check251,
  '2.5.2': check252,
  '2.5.7': check257,
  '3.3.8': check338,
  '2.3.1': check231,
  '2.2.1': check221,
  '2.2.2': check222,
  '1.3.5': check135,
};

/**
 * Check one file. Returns { [criterion]: [{line, msg}] } for every criterion
 * (CSS files: only 2.3.1). Criteria skipped by an a11y-code-skip comment are empty.
 */
export function checkFile(raw, file) {
  const isCss = /\.s?css$/i.test(file);
  const src = isCss ? raw : prepareSource(raw);
  const skipped = skippedCriteria(raw);
  const result = Object.fromEntries(CRITERIA.map((sc) => [sc, []]));
  for (const sc of CRITERIA) {
    if (skipped.has(sc)) continue;
    if (isCss && sc !== '2.3.1') continue;
    const text = sc === '2.3.1' ? (isCss ? raw : src) : src;
    for (const f of CHECKS[sc]({ raw, src, file, isCss })) {
      result[sc].push({ line: lineAt(text, f.index), msg: f.msg });
    }
  }
  return result;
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
const rel = (root, file) => path.relative(root, file).split(path.sep).join('/');
const finding = (root, file, f, sc) => `${rel(root, file)}:${f.line} ${f.msg} (${sc})`;

async function listStyles(root, dirs) {
  const files = [];
  async function walk(dir) {
    let entries;
    try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await walk(full);
      else if (/\.s?css$/i.test(e.name)) files.push(full);
    }
  }
  for (const d of dirs ?? []) {
    const abs = path.resolve(root, d);
    if (existsSync(abs) && (await stat(abs)).isDirectory()) await walk(abs);
  }
  return files.sort();
}

async function runFixtures() {
  let ok = 0;
  let total = 0;
  const entries = existsSync(CALIBRATION_DIR) ? await readdir(CALIBRATION_DIR) : [];
  for (const sc of CRITERIA) {
    for (const kind of ['fail', 'pass']) {
      total++;
      const name = entries.find((f) => f.startsWith(`${sc}-${kind}.`));
      if (!name) {
        console.log(`✗ ${sc} ${kind}: calibration file missing`);
        continue;
      }
      const file = path.join(CALIBRATION_DIR, name);
      const res = checkFile(await readFile(file, 'utf8'), file);
      const own = res[sc].length;
      const good = kind === 'fail' ? own > 0 : own === 0;
      if (good) ok++;
      console.log(`${good ? '✓' : '✗'} ${sc} ${kind}: ${own} finding(s) for ${sc}`);
      for (const other of CRITERIA) {
        if (other !== sc && res[other].length) console.log(`    note: ${res[other].length} finding(s) for ${other}`);
      }
    }
  }
  console.log(`\n${ok}/${total} as expected`);
  process.exitCode = ok === total ? 0 : 1;
}

async function main() {
  if (has('--fixtures')) return runFixtures();

  const ctx = await context();
  const { root, config, outDir } = ctx;
  const codeConfig = config?.code ?? {};
  if (typeof codeConfig.targets !== 'function') {
    throw new Error('a11y-kit code: set config.code.targets(root) in the design-system config — it must return [{ name, file }] for every component source file.');
  }

  const only = argValue('--only');
  const ci = has('--ci');

  const targets = (await codeConfig.targets(root)).filter((t) => existsSync(t.file));
  const chosen = only ? targets.filter((t) => t.name.toLowerCase().includes(only.toLowerCase())) : targets;
  const styles = await listStyles(root, codeConfig.styles);

  const empty = () => Object.fromEntries(CRITERIA.map((sc) => [sc, []]));
  const components = {};
  const library = { files: styles.length, ...empty() };

  for (const t of chosen) {
    const row = (components[t.name] ??= { files: 0, ...empty() });
    row.files++;
    const res = checkFile(await readFile(t.file, 'utf8'), t.file);
    for (const sc of CRITERIA) {
      for (const f of res[sc]) {
        const line = finding(root, t.file, f, sc);
        if (LIBRARY_CRITERIA.includes(sc)) library[sc].push(`${t.name}: ${line}`);
        else row[sc].push(line);
      }
    }
  }
  for (const file of styles) {
    const res = checkFile(await readFile(file, 'utf8'), file);
    for (const f of res['2.3.1']) library['2.3.1'].push(finding(root, file, f, '2.3.1'));
  }

  const componentHits = [];
  for (const [name, row] of Object.entries(components)) {
    for (const sc of COMPONENT_CRITERIA) for (const line of row[sc]) componentHits.push({ name, sc, line });
  }
  const libraryHits = LIBRARY_CRITERIA.flatMap((sc) => library[sc].map((line) => ({ sc, line })));

  console.log(`a11y-kit code: ${chosen.length} file(s), ${Object.keys(components).length} component(s), ${styles.length} global style file(s)`);

  if (ci) {
    for (const h of componentHits) console.log(`::error title=a11y-code::${h.name}: ${h.line}`);
    for (const h of libraryHits) console.log(`::error title=a11y-code::$library: ${h.line}`);
    const total = componentHits.length + libraryHits.length;
    if (process.env.GITHUB_STEP_SUMMARY) {
      const lines = [`### a11y code: ${total} finding(s)`, '', ...componentHits.map((h) => `- ${h.name}: ${h.line}`), ...libraryHits.map((h) => `- $library: ${h.line}`), ''];
      await writeFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'), { flag: 'a' });
    }
    console.log(total ? `${total} finding(s)` : 'no findings');
    process.exitCode = total ? 1 : 0;
    return;
  }

  const outFile = path.join(outDir, 'code.json');
  let merged = components;
  let mergedLibrary = library;
  if (only && existsSync(outFile)) {
    const prev = JSON.parse(await readFile(outFile, 'utf8')).components ?? {};
    const { $library: prevLib, ...prevComponents } = prev;
    merged = { ...prevComponents, ...components };
    if (prevLib) {
      const ran = new Set(Object.keys(components));
      mergedLibrary = { ...library };
      for (const sc of LIBRARY_CRITERIA) {
        const kept = (prevLib[sc] ?? []).filter((line) => !ran.has(line.split(':')[0]) && line.includes(': '));
        const fresh = library[sc];
        mergedLibrary[sc] = [...kept.filter((l) => !fresh.includes(l) && !/^[^:]+\.s?css:/.test(l)), ...fresh];
      }
    }
  }
  const sorted = Object.fromEntries(Object.keys(merged).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }) || (a < b ? -1 : a > b ? 1 : 0)).map((k) => [k, merged[k]]));
  const report = {
    $comment: 'Generated by a11y-kit code from component source. Do not edit.',
    date: today(),
    components: { $library: mergedLibrary, ...sorted },
  };
  await writeFile(outFile, JSON.stringify(report, null, 2) + '\n');
  console.log(`wrote ${rel(process.cwd(), outFile)}`);

  for (const sc of COMPONENT_CRITERIA) {
    const n = Object.values(sorted).filter((row) => row[sc]?.length).length;
    console.log(`  ${sc}: ${n} component(s) with findings`);
  }
  console.log(`  library (2.5.2, 2.3.1): ${libraryHits.length} finding(s)`);
  for (const h of componentHits) console.log(`  ${h.name}: ${h.line}`);
  for (const h of libraryHits) console.log(`  $library: ${h.line}`);
}

await main();
