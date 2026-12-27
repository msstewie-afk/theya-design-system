#!/usr/bin/env node
// Checks product code for combinations of Theya components that the design system
// rules forbid (issue #198). The rules come from rules/catalogue.json and the
// components' *.rules.json files; each rule id is implemented below.
//
//   node scripts/check-product-ui.mjs <file-or-dir> [...] [--json] [--ci]
//
// --json  machine-readable findings (for agents and screen-check)
// --ci    exit 1 when anything is found
//
// It reads the source (TypeScript AST), not the running page, so it is fast and
// runs anywhere; it can't see props computed at runtime and errs on the side of
// silence there.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const catalogue = JSON.parse(readFileSync(join(ROOT, 'rules/catalogue.json'), 'utf8')).rules;

// Component rules: which component each rule file covers (for the "instead" and docs links).
const componentRules = {};
for (const f of readdirSync(join(ROOT, 'src/components/ui'))) {
  if (!f.endsWith('.rules.json')) continue;
  const r = JSON.parse(readFileSync(join(ROOT, 'src/components/ui', f), 'utf8'));
  componentRules[r.component] = { ...r, file: `src/components/ui/${f}` };
  for (const p of r.parts ?? []) componentRules[p] = componentRules[r.component];
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const ci = args.includes('--ci');
const targets = args.filter((a) => !a.startsWith('--'));
if (!targets.length) {
  console.error('usage: check-product-ui.mjs <file-or-dir> [...] [--json] [--ci]');
  process.exit(2);
}

const files = [];
const walk = (p) => {
  const s = statSync(p);
  if (s.isDirectory()) {
    for (const f of readdirSync(p)) if (!['node_modules', 'dist', 'build', '.git', 'storybook-static'].includes(f)) walk(join(p, f));
  } else if (/\.(tsx|jsx)$/.test(p) && !/\.(stories|test|spec)\.[jt]sx$/.test(p)) files.push(p);
};
targets.forEach((t) => walk(resolve(t)));

const SHORT_LIST = 4; // up to 4 options: radios; 5 and more may stay a dropdown (Мария, 27.12)
const FIT_LIST = 15; // options up to this count with short labels: width follows content
const NAVIGATES = /\b(navigate|router\.(push|replace)|history\.push|location\.(href|assign|replace)|window\.open)\b/;
const RAW_CONTROLS = {
  checkbox: { what: 'checkbox', instead: 'Checkbox' },
  radio: { what: 'radio button', instead: 'RadioGroup + Radio' },
  switch: { what: 'switch', instead: 'Switch' },
  combobox: { what: 'combobox', instead: 'Combobox or Select' },
  listbox: { what: 'listbox', instead: 'Select or Combobox' },
  slider: { what: 'slider', instead: 'Slider' },
  tab: { what: 'tab', instead: 'Tabs' },
  menu: { what: 'menu', instead: 'DropdownMenu' },
};

const findings = [];

function fmt(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

function checkFile(file) {
  const src = readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

  // Local names of Theya components: imports from @theya/shadcn or a components/ui path.
  const theya = new Map(); // local name -> component name
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause?.namedBindings || !ts.isNamedImports(st.importClause.namedBindings)) continue;
    const from = st.moduleSpecifier.text;
    if (!/@theya\/|components\/ui|theya-shadcn|(^|\/)ui\//.test(from)) continue;
    for (const el of st.importClause.namedBindings.elements) theya.set(el.name.text, (el.propertyName ?? el.name).text);
  }
  // Array literals bound to a const, to count `options={OPTS}` / `OPTS.map(...)`.
  const arrays = new Map();
  const collect = (n) => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) {
      let init = n.initializer;
      while (init && (ts.isAsExpression(init) || ts.isSatisfiesExpression?.(init) || ts.isParenthesizedExpression(init))) init = init.expression;
      if (init && ts.isArrayLiteralExpression(init)) arrays.set(n.name.text, init);
    }
    ts.forEachChild(n, collect);
  };
  collect(sf);

  const report = (node, rule, vars = {}) => {
    const { line, character } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
    const c = catalogue[rule];
    findings.push({
      file: relative(process.cwd(), file),
      line: line + 1,
      column: character + 1,
      rule,
      severity: c.severity,
      message: fmt(c.message, vars),
      instead: fmt(c.instead, vars),
    });
  };

  const tagOf = (el) => el.tagName.getText(sf);
  const comp = (el) => theya.get(tagOf(el)) ?? null;
  const attrs = (el) => {
    const m = new Map();
    for (const p of el.attributes.properties) if (ts.isJsxAttribute(p)) m.set(p.name.getText(sf), p.initializer ?? true);
    return m;
  };
  const attrText = (v) => {
    if (v === true || !v) return v === true ? 'true' : '';
    if (ts.isStringLiteral(v)) return v.text;
    if (ts.isJsxExpression(v) && v.expression) return v.expression.getText(sf);
    return v.getText(sf);
  };
  const openingOf = (n) => (ts.isJsxElement(n) ? n.openingElement : ts.isJsxSelfClosingElement(n) ? n : null);
  const ancestors = (n) => {
    const out = [];
    for (let p = n.parent; p; p = p.parent) {
      const o = openingOf(p);
      if (o) out.push(o);
    }
    return out;
  };
  // Static count of an array: a literal, a const bound to a literal, or `X.map(...)` of one.
  const arrayLen = (expr) => {
    if (!expr) return null;
    while (ts.isParenthesizedExpression(expr) || ts.isAsExpression(expr)) expr = expr.expression;
    if (ts.isArrayLiteralExpression(expr)) return expr.elements;
    if (ts.isIdentifier(expr) && arrays.has(expr.text)) return arrays.get(expr.text).elements;
    if (ts.isCallExpression(expr) && ts.isPropertyAccessExpression(expr.expression) && ['map', 'filter'].includes(expr.expression.name.text) && expr.expression.name.text === 'map')
      return arrayLen(expr.expression.expression);
    return null;
  };
  // Option labels of an array of strings or { label } objects (to judge "short labels").
  const labelsOf = (elements) =>
    elements
      .map((e) => {
        if (ts.isStringLiteral(e)) return e.text;
        if (ts.isObjectLiteralExpression(e)) {
          const p = e.properties.find((q) => ts.isPropertyAssignment(q) && q.name.getText(sf) === 'label');
          return p && ts.isStringLiteral(p.initializer) ? p.initializer.text : null;
        }
        return null;
      })
      .filter((x) => x !== null);

  // Count SelectItem options under a Select (static JSX, or a .map over a known array).
  const selectOptions = (selectEl) => {
    let count = 0;
    let dynamic = false;
    const labels = [];
    const visit = (n) => {
      const o = openingOf(n);
      if (o && comp(o) === 'SelectItem') {
        count++;
        const kids = ts.isJsxElement(n) ? n.children.filter((c) => ts.isJsxText(c) && c.getText(sf).trim()) : [];
        if (kids.length) labels.push(kids.map((k) => k.getText(sf).trim()).join(' '));
      }
      if (ts.isJsxExpression(n) && n.expression && ts.isCallExpression(n.expression)) {
        const els = arrayLen(n.expression);
        if (els) {
          count += els.length;
          labels.push(...labelsOf(els));
          return;
        }
        dynamic = true;
      }
      ts.forEachChild(n, visit);
    };
    ts.forEachChild(selectEl, visit);
    return { count, dynamic, labels };
  };

  const visit = (n) => {
    const el = openingOf(n);
    if (el) {
      const name = comp(el);
      const tag = tagOf(el);
      const a = attrs(el);

      // ----- select-short-list (Select) and field-width-fit (SelectTrigger)
      if (name === 'Select' && ts.isJsxElement(n)) {
        const { count, dynamic, labels } = selectOptions(n);
        // Sort, filter, page-size and view pickers in toolbars stay compact dropdowns.
        const purpose = `${attrText(a.get('value'))} ${attrText(a.get('onValueChange'))} ${attrText(a.get('defaultValue'))}`;
        const toolbarPicker = /sort|order|filter|page|view|density|range|period/i.test(purpose) || ancestors(n).some((o) => attrText(attrs(o).get('role')) === 'toolbar' || /Toolbar$/.test(tagOf(o)));
        if (!dynamic && !toolbarPicker && count >= 2 && count <= SHORT_LIST) report(el, 'select-short-list', { n: count, component: 'Select' });
        const trigger = [];
        const findTrigger = (m) => {
          const o = openingOf(m);
          if (o && comp(o) === 'SelectTrigger') trigger.push(o);
          ts.forEachChild(m, findTrigger);
        };
        ts.forEachChild(n, findTrigger);
        const t = trigger[0];
        if (t && !dynamic && count > 0 && count <= FIT_LIST && labels.every((l) => l.length <= 24)) {
          const ta = attrs(t);
          const width = attrText(ta.get('widthSize'));
          const cls = attrText(ta.get('className'));
          if (width !== 'fit' && (/\bw-full\b/.test(cls) || width === 'lg' || width === 'xl')) report(t, 'field-width-fit', { component: 'Select' });
        }
      }

      // ----- Combobox: short list and width
      if (name === 'Combobox') {
        const els = arrayLen(a.get('options') && ts.isJsxExpression(a.get('options')) ? a.get('options').expression : null);
        const multiple = a.has('multiple') && attrText(a.get('multiple')) !== 'false';
        if (els && !multiple && els.length >= 2 && els.length <= SHORT_LIST) report(el, 'select-short-list', { n: els.length, component: 'Combobox' });
        if (els && els.length <= FIT_LIST && attrText(a.get('widthSize')) !== 'fit' && labelsOf(els).every((l) => l.length <= 24)) report(el, 'field-width-fit', { component: 'Combobox' });
      }

      // ----- switch-in-saved-form
      if (name === 'Switch' && ancestors(n).some((o) => ['form', 'Form'].includes(tagOf(o)) || comp(o) === 'Form')) report(el, 'switch-in-saved-form');

      // ----- control-needs-name
      if ((name === 'Switch' || name === 'Checkbox') && !['label', 'aria-label', 'aria-labelledby', 'id'].some((k) => a.has(k)) && !a.has('{...props}')) {
        const spread = el.attributes.properties.some((p) => ts.isJsxSpreadAttribute(p));
        const inLabel = ancestors(n).some((o) => tagOf(o) === 'label' || comp(o) === 'Label');
        if (!spread && !inLabel) report(el, 'control-needs-name', { component: name });
      }

      // ----- link-not-button
      if (name === 'Button' || tag === 'button') {
        const onClick = a.get('onClick');
        const asChild = a.has('asChild');
        if (!asChild && onClick && NAVIGATES.test(attrText(onClick))) report(el, 'link-not-button');
      }

      // ----- no-custom-control: raw controls and roles on plain elements
      if (/^[a-z]/.test(tag)) {
        const type = attrText(a.get('type'));
        const role = attrText(a.get('role'));
        if (tag === 'input' && ['checkbox', 'radio', 'range'].includes(type))
          report(el, 'no-custom-control', type === 'range' ? { what: 'range input', instead: 'Slider' } : RAW_CONTROLS[type]);
        else if (tag === 'select') report(el, 'no-custom-control', { what: '<select>', instead: 'Select (or Combobox for long lists)' });
        else if (RAW_CONTROLS[role]) report(el, 'no-custom-control', RAW_CONTROLS[role]);
        else if (['div', 'span', 'li'].includes(tag) && a.has('onClick') && !a.has('role')) report(el, 'no-custom-control', { what: `clickable <${tag}>`, instead: 'Button (or Link for navigation)' });
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}

for (const f of files) checkFile(f);

if (asJson) {
  console.log(JSON.stringify({ files: files.length, findings }, null, 2));
} else {
  for (const f of findings) console.log(`${f.file}:${f.line}:${f.column}  ${f.severity.padEnd(5)} ${f.rule}  ${f.message}\n    → ${f.instead}`);
  const by = findings.reduce((m, f) => ((m[f.rule] = (m[f.rule] ?? 0) + 1), m), {});
  console.log(`\ncheck-product-ui: ${files.length} files, ${findings.length} findings${findings.length ? ' (' + Object.entries(by).map(([k, v]) => `${k} ${v}`).join(', ') + ')' : ''}.`);
}
if (ci && findings.length) process.exit(1);
