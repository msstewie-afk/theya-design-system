#!/usr/bin/env node
/**
 * a11y-kit · tree
 *
 * What a screen reader gets from every Storybook story, without a screen reader:
 * takes the accessibility tree (roles, names, states in reading order) of each
 * story, stores it as a per-component text snapshot so a change in "what the
 * screen reader hears" shows up as a diff in review, and checks four criteria:
 *   4.1.2 name, role, value     1.1.1 non-text content
 *   1.3.1 info and relationships 3.3.1 error identification
 *
 * Output: <outDir>/tree.json and <outDir>/tree/<Component>.yml
 * Flags: --url <storybook>  --only <substring>  --workers <n>  --ci  --shard i/n
 *        --fixtures  --group title
 *
 * Written from a behaviour description (clean-room rewrite, 2026-12).
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { context } from './context.mjs';

export const TREE_CRITERIA = ['1.1.1', '1.3.1', '4.1.2', '3.3.1'];

const CONTROL_ROLES = new Set([
  'button', 'link', 'textbox', 'searchbox', 'checkbox', 'radio', 'switch', 'combobox', 'slider',
  'spinbutton', 'tab', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'treeitem',
  'gridcell', 'scrollbar', 'listbox',
]);
const FIELD_ROLES = new Set(['textbox', 'searchbox', 'combobox', 'slider', 'spinbutton']);
// Composite widgets that ARIA does not oblige to carry a name: their items do.
// Not listbox: ARIA requires a listbox to have a name (the A11y fixtures
// "listbox without a name" and "aria-labelledby points to nothing" expect it).
const NAME_OPTIONAL = new Set(['menu', 'menubar', 'tree', 'grid', 'treegrid', 'tablist', 'radiogroup']);
const TOAST_REGION = /^\s*- region "Notifications/;

// ---------------------------------------------------------------------------
// Snapshot parsing and rules
// ---------------------------------------------------------------------------

/** Turn an aria snapshot into [{depth, role, name}] (property lines like "/url:" are dropped). */
export function parseSnapshot(snapshot) {
  const nodes = [];
  for (const raw of snapshot.split('\n')) {
    // YAML single-quotes an entry whose name contains ": " —
    // - 'radiogroup "Color: Navy"': — so unwrap it before matching.
    const quoted = /^(\s*)- '((?:[^']|'')*)'(:?.*)$/.exec(raw);
    const line = quoted ? `${quoted[1]}- ${quoted[2].replace(/''/g, "'")}${quoted[3]}` : raw;
    const m = /^(\s*)- ([a-z]+)(?: "((?:[^"\\]|\\.)*)")?/.exec(line);
    if (!m) continue;
    let name = m[3] ?? '';
    if (!name) {
      // "- button: Save" — inline text is the name
      const inline = /^\s*- [a-z]+(?: \[[^\]]*\])*:\s+(.+)$/.exec(line);
      if (inline && m[2] !== 'text') name = inline[1].replace(/^"|"$/g, '');
    }
    nodes.push({ depth: m[1].length / 2, role: m[2], name: name.trim() });
  }
  return nodes;
}

/** Apply the snapshot rules. Returns [{sc, text}]. */
export function snapshotFindings(snapshot) {
  const nodes = parseSnapshot(snapshot);
  const out = [];
  const stack = []; // ancestors
  for (let k = 0; k < nodes.length; k++) {
    const node = nodes[k];
    while (stack.length && stack[stack.length - 1].depth >= node.depth) stack.pop();
    const ancestors = stack.slice();

    if (CONTROL_ROLES.has(node.role) && !node.name && !NAME_OPTIONAL.has(node.role)) {
      if (node.role !== 'gridcell') out.push({ sc: '4.1.2', text: `unnamed ${node.role}` });
    }
    if (node.role === 'img' && !node.name) {
      const namedParent = ancestors.some((a) => a.name && (CONTROL_ROLES.has(a.role) || a.role === 'link' || a.role === 'img'));
      if (!namedParent) {
        const after = nodes[k + 1];
        const hint = after ? `${after.role}${after.name ? ` "${after.name.slice(0, 30)}"` : ''}` : 'end of story';
        out.push({ sc: '1.1.1', text: `img without a name (before ${hint})` });
      }
    }
    if (FIELD_ROLES.has(node.role) && !node.name) {
      out.push({ sc: '1.3.1', text: `${node.role} without a label` });
    }
    if (node.role === 'radio' && !ancestors.some((a) => a.role === 'radiogroup' || a.role === 'group')) {
      out.push({ sc: '1.3.1', text: `radio${node.name ? ` "${node.name}"` : ''} outside a radiogroup or group` });
    }
    if (node.role === 'table') {
      let cells = false;
      let headers = false;
      for (let j = k + 1; j < nodes.length && nodes[j].depth > node.depth; j++) {
        if (nodes[j].role === 'cell' || nodes[j].role === 'gridcell') cells = true;
        if (nodes[j].role === 'columnheader' || nodes[j].role === 'rowheader') headers = true;
      }
      if (cells && !headers) out.push({ sc: '1.3.1', text: `table${node.name ? ` "${node.name}"` : ''} has cells but no column or row headers` });
    }
    stack.push(node);
  }
  return out;
}

/** DOM rules evaluated in the page: svg icons inside controls (1.1.1) and error linking (3.3.1). */
function domRules() {
  const findings = [];
  let errorsShown = 0;
  const hiddenUp = (el) => el.closest('[aria-hidden="true"], [hidden], [inert]');
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const label = (el) => (el.getAttribute('aria-label') || el.textContent || el.id || el.getAttribute('name') || '').trim().replace(/\s+/g, ' ').slice(0, 40);

  // 1.1.1 — svg inside a control that is neither hidden nor meaningful.
  const controls = document.querySelectorAll(
    'button, a[href], summary, [role="button"], [role="link"], [role="tab"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="treeitem"]',
  );
  for (const control of controls) {
    if (hiddenUp(control)) continue;
    for (const svg of control.querySelectorAll('svg')) {
      if (svg.parentElement && svg.parentElement.closest('svg')) continue; // nested svg: judged by the outer one
      let hidden = false;
      for (let el = svg; el && el !== control.parentElement; el = el.parentElement) {
        const role = el.getAttribute && el.getAttribute('role');
        if (el.getAttribute && (el.getAttribute('aria-hidden') === 'true' || role === 'presentation' || role === 'none')) { hidden = true; break; }
        if (el === control) break;
      }
      if (hidden) continue;
      const meaningful = svg.hasAttribute('aria-label') || svg.hasAttribute('aria-labelledby') || svg.querySelector(':scope > title');
      if (meaningful) continue;
      const tag = control.getAttribute('role') || control.tagName.toLowerCase();
      findings.push({ sc: '1.1.1', text: `${tag} "${label(control)}" contains an svg icon that is not hidden from assistive technology (add aria-hidden="true")` });
      break; // one finding per control
    }
  }

  // 3.3.1 — invalid fields must point at visible error text.
  const describedText = (el) => {
    const ids = `${el.getAttribute('aria-describedby') || ''} ${el.getAttribute('aria-errormessage') || ''}`.split(/\s+/).filter(Boolean);
    return ids.map((id) => document.getElementById(id)).filter((t) => t && t.textContent.trim());
  };
  const fields = document.querySelectorAll('input, select, textarea, [role="textbox"], [role="combobox"], [role="checkbox"], [role="radio"], [role="radiogroup"], [role="switch"], [role="listbox"], [role="spinbutton"], [role="slider"], [aria-invalid="true"]');
  for (const field of fields) {
    if (field.closest('[aria-hidden="true"]')) continue;
    if (!visible(field)) continue;
    const group = field.closest('fieldset, [role="group"], [role="radiogroup"]');
    const linked = [...describedText(field), ...(group ? describedText(group) : [])];
    if (field.getAttribute('aria-invalid') === 'true') {
      if (linked.length) errorsShown++;
      else findings.push({ sc: '3.3.1', text: `${field.tagName.toLowerCase()} "${label(field)}" has aria-invalid="true" but no linked error message (aria-describedby / aria-errormessage)` });
    } else if (linked.some((t) => t.getAttribute('role') === 'alert' && visible(t))) {
      errorsShown++;
    }
  }
  return { findings, errorsShown };
}

// ---------------------------------------------------------------------------
// Story loading
// ---------------------------------------------------------------------------

async function waitForStory(page, storyId) {
  // First the story root gets content (up to 10 s), then the render and
  // play function finish (up to 15 s), then a short settle.
  await page.waitForFunction(() => {
    const root = document.querySelector('#storybook-root') || document.querySelector('#root');
    return root && root.childElementCount > 0;
  }, null, { timeout: 10000 }).catch(() => {});
  await page.waitForFunction((id) => {
    const render = window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.currentRender;
    return render && render.id === id && ['completed', 'finished', 'played', 'errored', 'aborted'].includes(render.phase);
  }, storyId, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);
}

async function storyParameters(page) {
  return page.evaluate(() => {
    const render = window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.currentRender;
    const params = render && render.story && render.story.parameters;
    return params ? JSON.parse(JSON.stringify(params.a11y || {})) : {};
  }).catch(() => ({}));
}

// A fresh page per story: toasts and live-region text from the previous
// story would otherwise leak into the snapshot.
async function openPage(context, url, story) {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto(`${url}/iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`, { waitUntil: 'load', timeout: 30000 });
  await waitForStory(page, story.id);
  return page;
}

function withTimeout(promise, ms, message) {
  let timer;
  return Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(message)), ms); })]).finally(() => clearTimeout(timer));
}

async function captureStory(context, url, story, slot) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await slot.page?.close().catch(() => {});
      // A hard cap per story: a page that never settles (a script loop, a
      // stuck play function) must not stall the whole run.
      return await withTimeout(
        (async () => {
          slot.page = await openPage(context, url, story);
          const page = slot.page;
          const raw = await page.locator('body').ariaSnapshot({ timeout: 10000 });
          const snapshot = raw.split('\n').filter((l) => !TOAST_REGION.test(l)).join('\n');
          const dom = await page.evaluate(domRules);
          const a11y = await storyParameters(page);
          return { snapshot, dom, a11y };
        })(),
        60000,
        `timed out after 60 s`,
      );
    } catch (err) {
      if (attempt === 1) {
        await slot.page?.close().catch(() => {});
        slot.page = null;
        return { error: String(err && err.message ? err.message.split('\n')[0] : err) };
      }
    }
  }
  return { error: 'unknown' };
}

/** Run `fn` over `items` with `n` parallel workers. */
async function pool(items, n, fn) {
  let next = 0;
  const results = new Array(items.length);
  const worker = async (w) => {
    while (next < items.length) {
      const k = next++;
      results[k] = await fn(items[k], w);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, n) }, (_, w) => worker(w)));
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

async function main() {
  const url = (argValue('--url') || 'http://localhost:6008').replace(/\/+$/, '');
  const only = argValue('--only');
  const workers = Number(argValue('--workers') || 4);
  const ci = has('--ci');
  const fixtures = has('--fixtures');
  const shard = argValue('--shard');
  const groupByTitle = argValue('--group') === 'title';
  if (shard && !ci) throw new Error('a11y-kit tree: --shard only works with --ci (a partial run would overwrite the report).');

  const ctx = await context();
  const { root, config, outDir } = ctx;
  const { chromium } = ctx.require('@playwright/test');

  const index = await (await fetch(`${url}/index.json`)).json();
  let stories = Object.values(index.entries || index.stories || {}).filter((e) => (e.type ?? 'story') === 'story');
  const isFixture = (s) => (s.tags || []).includes('a11y-fixture');
  stories = fixtures ? stories.filter(isFixture) : stories.filter((s) => !isFixture(s));
  if (only) stories = stories.filter((s) => s.title.toLowerCase().includes(only.toLowerCase()));

  // Title → component.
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
  const bctx = await browser.newContext();
  // Progress goes to stderr every 50 stories, so a long run is visibly alive.
  let done = 0;
  const slots = Array.from({ length: Math.max(1, workers) }, () => ({ page: null }));
  const results = await pool(stories, workers, async (s, w) => {
    const r = await captureStory(bctx, url, s, slots[w]);
    done++;
    if (!ci && (done % 50 === 0 || done === stories.length)) process.stderr.write(`  ${done}/${stories.length} stories\n`);
    return r;
  });
  await browser.close();

  if (fixtures) return reportFixtures(stories, results);

  // Group per component.
  const components = {};
  const snapshots = {};
  stories.forEach((s, k) => {
    const name = componentOf(s);
    const row = (components[name] ??= { stories: 0, errors: 0, errorsShown: 0, '1.1.1': [], '1.3.1': [], '4.1.2': [], '3.3.1': [] });
    row.stories++;
    const r = results[k];
    if (r.error) {
      row.errors++;
      console.error(`✗ ${s.title} › ${s.name}: ${r.error}`);
      return;
    }
    (snapshots[name] ??= []).push({ story: s, snapshot: r.snapshot });
    row.errorsShown += r.dom.errorsShown;
    for (const f of [...snapshotFindings(r.snapshot), ...r.dom.findings]) {
      const line = `${s.name}: ${f.text}`;
      if (!row[f.sc].includes(line)) row[f.sc].push(line);
    }
  });

  const names = Object.keys(components).sort(byName);
  const hits = names.flatMap((n) => TREE_CRITERIA.flatMap((sc) => components[n][sc].map((line) => ({ n, sc, line }))));
  const errors = names.reduce((sum, n) => sum + components[n].errors, 0);
  console.log(`a11y-kit tree: ${stories.length} stories, ${names.length} components, ${names.filter((n) => TREE_CRITERIA.some((sc) => components[n][sc].length)).length} with findings`);
  for (const h of hits) console.log(`  ${h.n} ${h.sc}: ${h.line}`);

  if (ci) {
    for (const h of hits) console.log(`::error title=a11y-tree::${h.n} ${h.sc}: ${h.line}`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      const lines = [`### a11y tree: ${hits.length} finding(s), ${errors} story load error(s)`, '', ...hits.map((h) => `- ${h.n} ${h.sc}: ${h.line}`), ''];
      await writeFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'), { flag: 'a' });
    }
    process.exitCode = hits.length || errors ? 1 : 0;
    return;
  }

  const outFile = path.join(outDir, 'tree.json');
  let merged = components;
  if (only && existsSync(outFile)) {
    const prev = JSON.parse(await readFile(outFile, 'utf8')).components ?? {};
    merged = { ...prev, ...components };
  }
  const sorted = Object.fromEntries(Object.keys(merged).sort(byName).map((k) => [k, merged[k]]));
  await writeFile(outFile, JSON.stringify({ $comment: 'Generated by scripts/a11y-tree.mjs. Do not edit.', date: today(), components: sorted }, null, 2) + '\n');

  const treeDir = path.join(outDir, 'tree');
  await mkdir(treeDir, { recursive: true });
  for (const name of Object.keys(snapshots)) {
    const parts = ['# Accessibility tree per story. Generated by scripts/a11y-tree.mjs. Do not edit.', ''];
    for (const { story, snapshot } of snapshots[name]) parts.push(`# ${story.name} (${story.id})`, snapshot, '');
    await writeFile(path.join(treeDir, `${name}.yml`), parts.join('\n'));
  }
  console.log(`wrote ${path.relative(process.cwd(), outFile)} and ${Object.keys(snapshots).length} snapshot file(s)`);
}

function reportFixtures(stories, results) {
  let ok = 0;
  stories.forEach((s, k) => {
    const r = results[k];
    const label = `${s.title} › ${s.name}`;
    if (r.error) { console.log(`✗ ${label}: did not load (${r.error})`); return; }
    const expected = r.a11y && r.a11y.expect && r.a11y.expect.tree;
    if (!Array.isArray(expected)) { console.log(`✗ ${label}: no parameters.a11y.expect.tree`); return; }
    const got = [...snapshotFindings(r.snapshot), ...r.dom.findings].map((f) => `${f.sc}: ${f.text}`);
    const missed = expected.filter((e) => !got.some((g) => g.includes(e)));
    const unexpected = got.filter((g) => !expected.some((e) => g.includes(e)));
    if (!missed.length && !unexpected.length) { ok++; console.log(`✓ ${label}`); return; }
    console.log(`✗ ${label}`);
    for (const m of missed) console.log(`    missed: ${m}`);
    for (const u of unexpected) console.log(`    unexpected: ${u}`);
  });
  console.log(`\n${ok}/${stories.length} as expected`);
  process.exitCode = stories.length && ok === stories.length ? 0 : 1;
}

await main();
