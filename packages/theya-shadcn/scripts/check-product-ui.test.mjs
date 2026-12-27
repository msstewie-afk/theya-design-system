// node --test scripts/check-product-ui.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const run = (f) => JSON.parse(execFileSync('node', [join(here, 'check-product-ui.mjs'), join(here, 'fixtures/product-ui', f), '--json'], { encoding: 'utf8' }));

test('bad.tsx: one finding per broken rule', () => {
  const { findings } = run('bad.tsx');
  const count = (r) => findings.filter((f) => f.rule === r).length;
  assert.equal(count('select-short-list'), 2, 'Select with 2 options, Combobox with 3');
  assert.equal(count('field-width-fit'), 2, 'w-full SelectTrigger, Combobox without fit');
  assert.equal(count('switch-in-saved-form'), 1);
  assert.equal(count('control-needs-name'), 1);
  assert.equal(count('link-not-button'), 1);
  assert.equal(count('no-custom-control'), 3, 'input checkbox, role=switch, clickable div');
});

test('good.tsx: no findings', () => {
  assert.deepEqual(run('good.tsx').findings, []);
});

test('every *.rules.json has the required fields and known rule ids', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const ui = join(here, '../src/components/ui');
  const catalogue = JSON.parse(readFileSync(join(here, '../rules/catalogue.json'), 'utf8')).rules;
  const schema = JSON.parse(readFileSync(join(here, '../rules/component-rules.schema.json'), 'utf8'));
  const files = readdirSync(ui).filter((f) => f.endsWith('.rules.json'));
  assert.ok(files.length >= 6);
  for (const f of files) {
    const r = JSON.parse(readFileSync(join(ui, f), 'utf8'));
    for (const k of schema.required) assert.ok(k in r, `${f}: missing ${k}`);
    for (const k of Object.keys(r)) assert.ok(k in schema.properties, `${f}: unknown field ${k}`);
    for (const id of r.rules) assert.ok(id in catalogue, `${f}: unknown rule ${id}`);
    for (const a of r.avoidWhen) if (a.rule) assert.ok(a.rule in catalogue, `${f}: unknown rule ${a.rule}`);
  }
});
