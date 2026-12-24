/**
 * a11y-kit pages — page mode: the checks run on a product's own pages (by
 * URL) instead of on Storybook stories, and every finding is tied to the
 * design-system component it sits in, through the nearest `data-slot`.
 *
 *   a11y-kit pages --base <url> [--routes /,/a/b] [--themes light,dark] [--out <file>] [--ci]
 *
 * Config (a11y-kit.config.mjs of the product, or of the design system
 * running it against a product), all optional when given on the command line:
 *   pages: {
 *     base: 'http://localhost:5190',
 *     routes: ['/', '/g/selene-weddings'],
 *     themes: ['light', 'dark'],          // via prefers-color-scheme
 *     slots: '../../packages/theya-shadcn/src/components',   // where data-slot="…" are declared
 *     out: 'a11y/pages.json',
 *     ignore: ['nextjs-portal'],          // dev overlays and other things that aren't the product (default)
 *   }
 *
 * Per page and theme:
 * - axe, every WCAG 2.x A/AA rule plus the page-level best-practice rules
 *   that a story can't show (one main landmark, region, h1, bypass, title, lang);
 * - the component engine's browser checks (engine/auto.mjs, as for a story):
 *   2.5.3, 1.4.1 links, 3.3.2, 2.4.3, the Tab pass (2.4.7, 2.4.11, 3.2.1),
 *   2.1.1 / 2.1.2, 1.4.12, 1.4.4, 1.4.10.
 * A finding on an element inside a `data-slot` is attributed to that
 * component ("design system"); one outside any slot belongs to the product.
 * --ci exits 1 when any page has a finding.
 */
import fs from 'node:fs';
import path from 'node:path';
import { context } from './context.mjs';

globalThis.__a11yKitLibrary = true;
const { runStory, resolveAxe } = await import('./auto.mjs');

const PAGE_RULES = ['landmark-one-main', 'region', 'page-has-heading-one', 'bypass', 'document-title', 'html-has-lang', 'html-lang-valid', 'landmark-unique', 'heading-order'];
const VIEWPORT = { width: 1280, height: 900 };

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const has = (name) => process.argv.includes(name);
const list = (v) => (v ? String(v).split(',').map((s) => s.trim()).filter(Boolean) : null);

/** data-slot value → component file names, read from the design system's source. */
function slotMap(dir) {
  const map = new Map();
  if (!dir || !fs.existsSync(dir)) return map;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else if (/\.tsx$/.test(e.name) && !/\.(stories|guidelines|test)\.tsx$/.test(e.name)) {
        const src = fs.readFileSync(f, 'utf8');
        const comp = e.name.replace(/\.tsx$/, '').replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
        // JSX (data-slot="x", data-slot={'x'}) and props objects ('data-slot': 'x').
        for (const m of src.matchAll(/data-slot(?:=["'{`]+|["']?\s*:\s*["'`])([a-z0-9-]+)["'`}]/g)) {
          if (!map.has(m[1])) map.set(m[1], new Set());
          map.get(m[1]).add(comp);
        }
      }
    }
  };
  walk(dir);
  return map;
}

/** axe on the whole page: WCAG A/AA rules and the page-level ones; each node with its nearest data-slot. */
async function axePage(page, axePath, ignore) {
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ path: axePath });
  return page.evaluate(async ([pageRules, ignore]) => {
    const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
    const res = await window.axe.run({ include: [document], exclude: ignore.map((s) => [s]) }, {
      runOnly: { type: 'tag', values: [...tags, 'best-practice'] },
      resultTypes: ['violations'],
    });
    const out = [];
    for (const v of res.violations) {
      const isWcag = v.tags.some((t) => tags.includes(t));
      if (!isWcag && !pageRules.includes(v.id)) continue;
      const sc = v.tags.filter((t) => /^wcag\d{3,4}$/.test(t)).map((t) => t.slice(4).split('').join('.').replace(/^(\d)\.(\d)\.(\d)\.(\d)$/, '$1.$2.$3$4'));
      for (const n of v.nodes) {
        const el = document.querySelector(n.target[n.target.length - 1]);
        const slotEl = el && el.closest('[data-slot]');
        out.push({ rule: v.id, impact: v.impact, sc, target: n.target.join(' '), slot: slotEl ? slotEl.getAttribute('data-slot') : null, summary: (n.failureSummary || '').split('\n').slice(1, 2).join('').trim() });
      }
    }
    return out;
  }, [PAGE_RULES, ignore]);
}

async function main() {
  const ctx = await context();
  const cfg = ctx.config.pages || {};
  const base = (arg('--base') || cfg.base || 'http://localhost:5190').replace(/\/+$/, '');
  const routes = list(arg('--routes')) || cfg.routes || ['/'];
  const themes = list(arg('--themes')) || cfg.themes || ['light', 'dark'];
  const out = path.resolve(ctx.root, arg('--out') || cfg.out || path.join(ctx.outDir, 'pages.json'));
  const slots = slotMap(cfg.slots ? path.resolve(ctx.root, cfg.slots) : path.join(ctx.root, 'src/components'));
  const ignore = cfg.ignore || ['nextjs-portal'];
  const ignored = (line) => ignore.some((sel) => line.includes(sel));
  const componentOf = (slot) => (slot && slots.has(slot) ? [...slots.get(slot)].join(' / ') : null);

  const { chromium } = ctx.require('@playwright/test');
  ctx.axePath = resolveAxe(ctx);
  const browser = await chromium.launch();
  const pages = [];
  try {
    for (const route of routes) {
      for (const theme of themes) {
        const context2 = await browser.newContext({ viewport: VIEWPORT, colorScheme: theme === 'dark' ? 'dark' : 'light' });
        const page = await context2.newPage();
        const href = base + route;
        const entry = { route, theme, axe: [], checks: {}, errors: [] };
        try {
          await page.goto(href, { waitUntil: 'load', timeout: 30000 });
          await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
          entry.title = await page.title();
          entry.axe = (await axePage(page, ctx.axePath, ignore)).map((f) => ({ ...f, component: componentOf(f.slot), owner: f.slot ? 'design-system' : 'product' }));
          const r = await runStory(page, ctx, base, { id: route, href }, {});
          // The browser checks report text, not elements: they are not tied to a component (yet).
          entry.checks = Object.fromEntries(Object.entries(r.findings).map(([c, v]) => [c, v.filter((l) => !ignored(l))]).filter(([, v]) => v.length));
          if (r.truncated.length) entry.truncated = r.truncated;
          if (r.advisory.length) entry.advisory = r.advisory;
        } catch (err) {
          entry.errors.push(String((err && err.message) || err).split('\n')[0]);
        }
        await context2.close();
        pages.push(entry);
        const n = entry.axe.length + Object.values(entry.checks).reduce((s, v) => s + v.length, 0);
        console.log(`${route} [${theme}] ${entry.errors.length ? 'ERROR ' + entry.errors[0] : `${n} findings (axe ${entry.axe.length}, design system ${entry.axe.filter((f) => f.owner === 'design-system').length})`}`);
      }
    }
  } finally {
    await browser.close();
  }

  // Per component: which pages show its findings, so a product run reads as a to-do for the design system.
  const byComponent = {};
  for (const p of pages) for (const f of p.axe) {
    if (f.owner !== 'design-system') continue;
    const k = f.component || `slot:${f.slot}`;
    (byComponent[k] ??= []).push(`${p.route} [${p.theme}] ${f.rule} (${f.sc.join(', ') || 'best practice'}): ${f.target}`);
  }
  const report = { $comment: 'Generated by a11y-kit pages against a running product. Do not edit.', date: new Date().toISOString().slice(0, 10), base, pages, byComponent };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
  console.log(`wrote ${path.relative(process.cwd(), out)}`);
  const total = pages.reduce((s, p) => s + p.axe.length + Object.values(p.checks).reduce((a, v) => a + v.length, 0) + p.errors.length, 0);
  if (has('--ci') && total) process.exitCode = 1;
}

await main();
