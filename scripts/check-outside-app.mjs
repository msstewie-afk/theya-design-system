#!/usr/bin/env node
/**
 * Release smoke test from an outside team's side (VERSIONING.md, "Releasing").
 * Run after scripts/npm-package.mjs has rewritten the manifests (CI does both
 * on a throwaway checkout):
 *
 *   node scripts/npm-package.mjs && node scripts/check-outside-app.mjs
 *
 * 1. pnpm pack @theya-ds/tokens and @theya-ds/shadcn (as pnpm publish would);
 * 2. install both into an empty app, with React and Tailwind v4 from npm;
 * 3. npx theya-theme on a sample theme with --out, --json and --dtcg;
 * 4. build a stylesheet that imports @theya-ds/shadcn/styles/globals.css and
 *    the generated theme with the Tailwind CLI;
 * 5. import a component module in Node.
 * Any failure exits non-zero: the release does not go out.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PKGS = ['packages/tokens', 'packages/theya-shadcn'];
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'theya-outside-'));
const packs = path.join(work, 'packs');
const app = path.join(work, 'app');
fs.mkdirSync(packs);
fs.mkdirSync(app);

const run = (cmd, args, cwd) => {
  console.log(`$ ${cmd} ${args.join(' ')}`);
  return execFileSync(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' });
};
const fail = (msg) => {
  console.error(`check-outside-app: ${msg}`);
  process.exit(1);
};

// 1. Pack what would be published.
const tarballs = [];
for (const dir of PKGS) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, dir, 'package.json'), 'utf8'));
  if (!pkg.name.startsWith('@theya-ds/')) fail(`${dir} is ${pkg.name}; run scripts/npm-package.mjs first`);
  // prepack scripts print to stdout too, so find the tarball on disk, not in the output.
  const before = new Set(fs.readdirSync(packs));
  // pnpm pack, like the pnpm publish that ships it: it applies publishConfig.exports.
  run('pnpm', ['pack', '--pack-destination', packs], path.join(ROOT, dir));
  const added = fs.readdirSync(packs).filter((f) => f.endsWith('.tgz') && !before.has(f));
  if (added.length !== 1) fail(`pnpm pack in ${dir} wrote ${added.length} tarballs`);
  tarballs.push(path.join(packs, added[0]));
}

// 2. An empty app.
fs.writeFileSync(path.join(app, 'package.json'), JSON.stringify({ name: 'outside-app', private: true, type: 'module' }, null, 2));
run('npm', ['install', '--no-audit', '--no-fund', ...tarballs, 'react@19', 'react-dom@19', 'tailwindcss@4', '@tailwindcss/cli@4'], app);

// 3. A product theme outside Theya (a copy of a shipped profile, renamed).
const sample = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/tokens/src/profiles/ash.json'), 'utf8'));
fs.writeFileSync(path.join(app, 'brand.json'), JSON.stringify(sample, null, 2));
run('npx', ['theya-theme', 'brand.json', '--name', 'outside', '--out', 'theme/brand.css', '--json', 'theme/brand.json', '--dtcg', 'theme/tokens'], app);
for (const f of ['theme/brand.css', 'theme/brand.json', 'theme/tokens/dtcg/manifest.json']) {
  if (!fs.existsSync(path.join(app, f))) fail(`theya-theme did not write ${f}`);
}
// Quotes vary (the Tailwind build normalises them), so match either.
const BRAND = /\[data-brand=["']outside["']\]/;
if (!BRAND.test(fs.readFileSync(path.join(app, 'theme/brand.css'), 'utf8'))) fail('theme CSS has no [data-brand="outside"] block');

// 4. The app's stylesheet: Theya first, then the product theme.
fs.writeFileSync(path.join(app, 'app.css'), '@import "@theya-ds/shadcn/styles/globals.css";\n@import "./theme/brand.css";\n');
fs.writeFileSync(path.join(app, 'index.html'), '<div class="bg-background text-foreground"></div>\n');
run('npx', ['@tailwindcss/cli', '-i', 'app.css', '-o', 'out.css'], app);
const css = fs.readFileSync(path.join(app, 'out.css'), 'utf8');
for (const needle of ['--color-bg-surface-bg-surface', '@font-face']) {
  if (!css.includes(needle)) fail(`built CSS is missing ${needle}`);
}
if (!BRAND.test(css)) fail('built CSS is missing the [data-brand="outside"] theme');

// 5. A component module resolves and loads.
run('node', ['--input-type=module', '-e', "const m = await import('@theya-ds/shadcn/ui/button'); if (!m.Button) throw new Error('no Button export');"], app);

console.log(`check-outside-app: OK (${tarballs.map((t) => path.basename(t)).join(', ')})`);
