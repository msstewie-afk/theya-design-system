// A product's own Figma file: one theme, the design system's variable names.
//
//   npm run figma:product -- ember            -> build/figma/product-ember.js        (creates / updates)
//   npm run figma:product -- ember --check    -> build/figma/product-ember-check.js  (read-only diff)
//
// Why (Maria 06.12.2026): the plan allows 10 modes per collection, so the THEIA
// file cannot hold every brand. It keeps Theya only, and each product has a
// file of its own with the SAME variable names and its own values. Library
// components in that file are switched to it by name (README, "Product files").
//
// What the file gets:
// - "Theme", modes default / dark: every variable of THEIA's Theme with the
//   brand's value, as a literal (the file needs no primitives).
// - from "Size Semantic Variables": only the variables whose value comes from a
//   brand variable in THEIA (radii). The rest is the same in every product and
//   stays with the library.
// - all of "Semantic Typography Variables", the fonts and weights of "Primitive
//   Typography", and THEIA's text styles bound to them. Swap library follows a
//   text style, not the variables inside it: without its own styles a product
//   would keep THEIA's headings (found on PlateCovery's screens, 27.12).
// - the effect styles "Elevation/*", each layer bound to its Theme colour.
//
// Reads build/figma/payload-<brand>.json (figma-payload.mjs --brand=<brand>).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const brand = process.argv.slice(2).find((a) => !a.startsWith('--'));
const check = process.argv.includes('--check');
const known = JSON.parse(readFileSync(join(ROOT, 'build/css/profiles.json'), 'utf8')).profiles.map((p) => p.name);
if (!known.includes(brand)) {
  console.error(`usage: npm run figma:product -- <brand> [--check]   (${known.join(', ')})`);
  process.exit(1);
}
execFileSync(process.execPath, [join(ROOT, 'scripts/figma-payload.mjs'), `--brand=${brand}`], { stdio: 'inherit' });
const P = JSON.parse(readFileSync(join(ROOT, `build/figma/payload-${brand}.json`), 'utf8'));

// ---- Resolve every value to a literal for one theme of this brand ----
const PREFIX = { '@size:': '3.', '@typo:': '5.', '@density:': '7.', '@brand:': '2.', '@sem:': '4.' };
const pick = (spec, mode) => {
  if (typeof spec !== 'object' || spec === null) return spec;
  if (mode in spec) return spec[mode];
  if (mode === 'Default') return spec.Default;
  if (mode.endsWith(' dark') && 'dark' in spec) return spec.dark;
  return spec.default;
};
/** The literal a variable shows in `mode`, and whether a brand variable is on the way to it. */
function resolve(key, name, mode, seen = []) {
  const id = key + name;
  if (seen.includes(id)) throw new Error('alias loop: ' + [...seen, id].join(' -> '));
  const spec = P.collections[key].vars[name];
  if (spec === undefined) throw new Error(`${name} is not in ${P.collectionNames[key]}`);
  const v = pick(spec, key === '7.' ? 'Default' : mode);
  if (typeof v !== 'string' || !v.startsWith('@')) return { value: v, brand: false };
  const prefix = Object.keys(PREFIX).find((p) => v.startsWith(p));
  const to = prefix ? PREFIX[prefix] : P.collections[key].aliasTo;
  const target = prefix === '@brand:' ? 'brand/' + v.slice(7) : v.slice(prefix ? prefix.length : 1);
  const r = resolve(to, target, mode, [...seen, id]);
  return { value: r.value, brand: r.brand || prefix === '@brand:' };
}

// The payload spells names in lower case with dashes; Swap library needs THEIA's own spelling.
const THEIA = JSON.parse(readFileSync(join(ROOT, 'scripts/figma/theia-names.json'), 'utf8'));
const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
function theiaName(collection, name) {
  const hit = THEIA[collection].find((n) => slug(n) === name);
  if (!hit) throw new Error(`${collection}: "${name}" is not in scripts/figma/theia-names.json. Add its exact name from THEIA.`);
  return hit;
}

const theme = {};
for (const name of Object.keys(P.collections['2.'].vars)) {
  const a = resolve('2.', name, brand).value;
  const b = resolve('2.', name, brand + ' dark').value;
  theme[name] = a === b ? a : [a, b];
}
const others = {};
for (const key of ['4.', '5.', '6.']) {
  const vars = {};
  for (const name of Object.keys(P.collections[key].vars)) {
    const r = resolve(key, name, brand);
    // Every typography variable goes along: the text styles below stand on them.
    const always = key === '6.' || (key === '5.' && !name.startsWith('italic/'));
    if (r.brand || always) vars[theiaName(P.collectionNames[key], name)] = r.value;
  }
  others[P.collectionNames[key]] = vars;
}

// Names as a tree: { bg: { primary: { 'bg-primary': '#…' } } }, a third of the size
// of full paths (use_figma takes at most 50 000 characters).
const tree = (vars) => {
  const out = {};
  for (const [name, v] of Object.entries(vars)) {
    const parts = name.split('/');
    let at = out;
    for (const p of parts.slice(0, -1)) at = at[p] ??= {};
    at[parts.at(-1)] = v;
  }
  return out;
};
const data = {
  brand,
  check,
  theme: tree(theme),
  others: Object.fromEntries(Object.entries(others).map(([k, v]) => [k, tree(v)])),
  // [base, weight, spacing, case, decoration, italic]: positions, to stay under the size limit.
  textStyles: Object.fromEntries(Object.entries(THEIA.textStyles).map(([n, s]) => [n, [s.base, s.weight ?? 0, s.spacing ?? 0, s.case ?? 0, s.decoration ?? 0, s.italic ? 1 : 0]])),
  effects: Object.fromEntries(Object.entries(P.effects).map(([k, ls]) => [k, ls.map((l) => [l.x, l.y, l.blur, l.spread, l.color])])),
};
const body = readFileSync(join(ROOT, 'scripts/figma/product.js'), 'utf8').replace(/^\s*\/\/.*\n/gm, '');
const code = `const DATA = ${JSON.stringify(data)};\n${body}`;
const out = join(ROOT, `build/figma/product-${brand}${check ? '-check' : ''}.js`);
writeFileSync(out, code);
const counts = { Theme: Object.keys(theme).length, ...Object.fromEntries(Object.entries(others).map(([k, v]) => [k, Object.keys(v).length])) };
console.log(out, code.length + ' chars', counts);
if (code.length > 50_000) { console.error('over the 50 000 characters use_figma takes: run it in the plugin console instead'); process.exitCode = 1; }
