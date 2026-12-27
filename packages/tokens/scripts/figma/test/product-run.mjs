// Runs the generated product script against an in-memory stand-in for the Figma
// API: an empty file gets the variables and styles, a second run changes
// nothing, --check reports ok, and a value changed by hand is found and restored.
//   npm run figma:product -- ember && npm run figma:product -- ember --check
//   node scripts/figma/test/product-run.mjs ember
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const FIG = join(dirname(fileURLToPath(import.meta.url)), '../../../build/figma');
const brand = process.argv[2] ?? 'ember';

let n = 0;
const id = (p) => `${p}:${++n}`;
const cols = [], vars = [], styles = [], texts = [];
const figma = {
  variables: {
    createVariableCollection(name) {
      const c = { id: id('C'), name, modes: [{ modeId: id('M'), name: 'Mode 1' }], addMode(m) { c.modes.push({ modeId: id('M'), name: m }); }, renameMode(mid, m) { c.modes.find((x) => x.modeId === mid).name = m; } };
      cols.push(c);
      return c;
    },
    createVariable(name, col, type) {
      const v = { id: id('V'), name, variableCollectionId: col.id, resolvedType: type, scopes: ['ALL_SCOPES'], valuesByMode: {}, setValueForMode(m, x) {
        const ok = type === 'COLOR' ? typeof x === 'object' : type === 'FLOAT' ? typeof x === 'number' : typeof x === 'string';
        if (!ok) throw new Error(`${name}: ${type} got ${JSON.stringify(x)}`);
        v.valuesByMode[m] = x;
      } };
      vars.push(v);
      return v;
    },
    setBoundVariableForEffect: (e, f, v) => ({ ...e, boundVariables: { [f]: { id: v.id } } }),
    getLocalVariableCollectionsAsync: async () => [...cols],
    getLocalVariablesAsync: async () => [...vars],
  },
  createEffectStyle() { const s = { id: id('S'), name: '', effects: [] }; styles.push(s); return s; },
  getLocalEffectStylesAsync: async () => [...styles],
  createTextStyle() { const s = { id: id('T'), name: '', textCase: 'ORIGINAL', textDecoration: 'NONE', boundVariables: {}, setBoundVariable(k, v) { s.boundVariables[k] = { id: v.id }; } }; texts.push(s); return s; },
  getLocalTextStylesAsync: async () => [...texts],
  listAvailableFontsAsync: async () => [...new Set(vars.filter((v) => /\/Font$/.test(v.name)).map((v) => Object.values(v.valuesByMode)[0]))].flatMap((family) => ['Thin', 'ExtraLight', 'Light', 'Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold', 'Black', 'Italic'].map((style) => ({ fontName: { family, style } }))),
  loadFontAsync: async () => {},
};
const run = (file) => new Function('figma', `return (async () => {\n${readFileSync(join(FIG, file), 'utf8')}\n})();`)(figma);
const slugged = (s) => s.toLowerCase().replace(/\s+/g, '-');
let failed = 0;
const expect = (ok, what) => { console.log(ok ? 'ok  ' : 'FAIL', what); if (!ok) failed++; };

const empty = await run(`product-${brand}-check.js`);
expect(!empty.ok && cols.length === 0 && vars.length === 0, 'check on an empty file: not ok, nothing written');
const first = await run(`product-${brand}.js`);
const theme = cols.find((c) => c.name === 'Theme');
expect(theme.modes.map((m) => m.name).join() === 'default,dark', 'Theme has the modes default and dark');
expect(first.Theme.created === vars.filter((v) => v.variableCollectionId === theme.id).length, 'every Theme variable created');
expect(vars.every((v) => cols.find((c) => c.id === v.variableCollectionId).modes.every((m) => v.valuesByMode[m.modeId] !== undefined)), 'every variable has a value in every mode');
expect(!vars.some((v) => v.scopes.includes('ALL_SCOPES')), 'no variable is left in every property picker');
const again = await run(`product-${brand}.js`);
const wrote = Object.values(again).filter((r) => r && typeof r === 'object').reduce((s, r) => s + r.created + r.updated, 0);
expect(wrote === 0, 'second run writes nothing');
expect((await run(`product-${brand}-check.js`)).ok, 'check after the run: ok');
const v = vars.find((x) => x.name === 'bg/primary/bg-primary' || x.resolvedType === 'COLOR');
v.setValueForMode(theme.modes[0].modeId, { r: 1, g: 0, b: 1, a: 1 });
const drift = await run(`product-${brand}-check.js`);
expect(!drift.ok && drift.Theme.diff.join() === v.name, 'a colour changed by hand is reported');
expect((await run(`product-${brand}.js`)).Theme.updated === 1, 'and restored by the next run');
// Names are THEIA's, letter by letter: Swap library matches nothing else.
const names = JSON.parse(readFileSync(join(FIG, '../../scripts/figma/theia-names.json'), 'utf8'));
expect(texts.length === Object.keys(names.textStyles).length && texts.every((s) => ['fontFamily', 'fontSize', 'lineHeight', 'letterSpacing'].every((k) => s.boundVariables[k])), "THEIA's text styles, on variables");
expect(cols.filter((c) => names[c.name]).every((c) => vars.filter((x) => x.variableCollectionId === c.id).every((x) => names[c.name].includes(x.name))), 'size and typography names are spelled as in THEIA');
const typo = vars.find((x) => /^Heading\//.test(x.name));
const proper = typo.name;
typo.name = slugged(proper);
const renamed = await run(`product-${brand}.js`);
expect(typo.name === proper && renamed['Semantic Typography Variables'].created === 0, 'an old spelling is renamed, not duplicated');
process.exit(failed ? 1 : 0);
