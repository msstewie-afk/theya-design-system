// Runs in a product's Figma file (use_figma or the plugin console). DATA comes
// from scripts/figma-product.mjs. Creates what is missing and updates what
// differs; never deletes. With DATA.check it only reports.
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? flat(v, p + k + '/') : [[p + k, v]]));
const parse = (s) => { const n = s.slice(1), at = (i) => parseInt(n.slice(i, i + 2), 16) / 255; return { r: at(0), g: at(2), b: at(4), a: n.length > 6 ? at(6) : 1 }; };
const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v);
const same = (have, v) => {
  if (have === undefined || (have && have.type)) return false;
  if (isHex(v)) { const w = parse(v); return ['r', 'g', 'b', 'a'].every((k) => Math.abs((have[k] ?? 1) - w[k]) < 1.5 / 255); }
  return typeof v === 'number' ? Math.abs(have - v) < 0.001 : have === v;
};
const scopes = (n) => {
  const g = n.split('/')[0];
  if (g === 'text') return ['TEXT_FILL'];
  if (g === 'icon') return ['SHAPE_FILL', 'STROKE_COLOR'];
  if (g === 'border') return ['STROKE_COLOR'];
  if (g === 'bg') return ['FRAME_FILL', 'SHAPE_FILL'];
  if (g === 'elevation' || g === 'focus') return ['EFFECT_COLOR'];
  if (g === 'code' || n === 'brand/brand' || n === 'brand/values-panel') return ['ALL_FILLS'];
  if (/radius/i.test(n)) return ['CORNER_RADIUS'];
  if (/weight/i.test(n)) return ['FONT_WEIGHT'];
  if (/font-family|\/font$/i.test(n)) return ['FONT_FAMILY'];
  if (/line[- ]height/i.test(n)) return ['LINE_HEIGHT'];
  if (/letter[- ]spacing/i.test(n)) return ['LETTER_SPACING'];
  if (/size/i.test(n)) return ['FONT_SIZE'];
  return [];
};
const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
const report = { brand: DATA.brand, ok: true };
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const vars = await figma.variables.getLocalVariablesAsync();
const made = {};
async function write(colName, modes, entries) {
  const r = (report[colName] = { created: 0, updated: 0, same: 0, extra: [] });
  let col = cols.find((c) => c.name === colName);
  if (!col) {
    if (DATA.check) { r.missing = entries.length; report.ok = false; return; }
    col = figma.variables.createVariableCollection(colName);
    col.renameMode(col.modes[0].modeId, modes[0]);
  }
  for (const m of modes) if (!col.modes.some((x) => x.name === m)) { if (DATA.check) { report.ok = false; (r.missingModes ||= []).push(m); } else col.addMode(m); }
  const own = new Map(vars.filter((v) => v.variableCollectionId === col.id).map((v) => [v.name, v]));
  for (const [name, val] of entries) {
    const at = Array.isArray(val) ? val : modes.map(() => val);
    let v = own.get(name);
    // The same variable under another spelling is renamed: its key, and the layers bound to it, stay.
    const old = v ? undefined : [...own.values()].find((x) => slug(x.name) === slug(name));
    if (old) {
      (r.renamed ||= []).push(old.name + ' -> ' + name);
      own.delete(old.name);
      v = old;
      if (DATA.check) report.ok = false; else v.name = name;
    }
    if (!v) {
      report.ok = !DATA.check && report.ok;
      r.created++;
      if (DATA.check) continue;
      v = figma.variables.createVariable(name, col, isHex(at[0]) ? 'COLOR' : typeof at[0] === 'number' ? 'FLOAT' : 'STRING');
      v.scopes = scopes(name);
    }
    made[name] = v;
    own.delete(name);
    let changed = false;
    modes.forEach((m, i) => {
      const id = col.modes.find((x) => x.name === m)?.modeId;
      if (!id || same(v.valuesByMode[id], at[i])) return;
      changed = true;
      if (!DATA.check) v.setValueForMode(id, isHex(at[i]) ? parse(at[i]) : at[i]);
    });
    if (changed) { r.updated++; if (DATA.check) { report.ok = false; (r.diff ||= []).push(name); } } else r.same++;
  }
  r.extra = [...own.keys()];
}
await write('Theme', ['default', 'dark'], flat(DATA.theme));
for (const [name, t] of Object.entries(DATA.others)) await write(name, [cols.find((c) => c.name === name)?.modes[0].name ?? 'Value'], flat(t));

// Effect styles: Swap library replaces styles by name, so the product has its own.
const styles = await figma.getLocalEffectStylesAsync();
const fx = (report.effects = { created: 0, updated: 0, same: 0 });
for (const [name, layers] of Object.entries(DATA.effects)) {
  let st = styles.find((s) => s.name === name);
  const fits = st && st.effects.length === layers.length && layers.every(([x, y, blur, spread, color], i) => {
    const e = st.effects[i];
    return e.offset?.x === x && e.offset?.y === y && e.radius === blur && (e.spread ?? 0) === spread && made[color] && e.boundVariables?.color?.id === made[color].id;
  });
  if (fits) { fx.same++; continue; }
  if (DATA.check) { report.ok = false; fx.updated++; continue; }
  if (st) fx.updated++; else { st = figma.createEffectStyle(); st.name = name; fx.created++; }
  st.effects = layers.map(([x, y, blur, spread, color]) => figma.variables.setBoundVariableForEffect(
    { type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.1 }, offset: { x, y }, radius: blur, spread, visible: true, blendMode: 'NORMAL', showShadowBehindNode: false }, 'color', made[color]));
}
// Text styles, by the same names as in THEIA, on the typography variables above.
const WEIGHTS = { 100: 'thin', 200: 'extralight', 300: 'light', 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold', 800: 'extrabold', 900: 'black' };
const fonts = {};
for (const { fontName: f } of await figma.listAvailableFontsAsync()) (fonts[f.family] ||= {})[f.style.toLowerCase().replace(/[\s-]/g, '')] = f;
const text = await figma.getLocalTextStylesAsync();
const tx = (report.textStyles = { created: 0, updated: 0, same: 0 });
const shown = (n) => made[n] && Object.values(made[n].valuesByMode)[0];
for (const [name, [base, weight, spacing, textCase, decoration, italic]] of Object.entries(DATA.textStyles)) {
  const names = { fontFamily: base + '/Font', fontSize: base + '/Size', lineHeight: base + '/Line Height', letterSpacing: spacing || base + '/Letter Spacing', paragraphSpacing: base + '/Paragraph Spacing', ...(italic ? {} : { fontWeight: weight || base + '/Weight' }) };
  const bind = Object.entries(names).filter(([, n]) => made[n]);
  let st = text.find((s) => s.name === name);
  if (st && st.textCase === (textCase || 'ORIGINAL') && st.textDecoration === (decoration || 'NONE') && bind.every(([k, n]) => st.boundVariables?.[k]?.id === made[n].id)) { tx.same++; continue; }
  if (DATA.check) { report.ok = false; tx.updated++; continue; }
  const family = shown(names.fontFamily), faces = fonts[family];
  if (!faces) { report.ok = false; (tx.noFont ||= []).push(name + ': ' + family); continue; }
  const n = shown(names.fontWeight ?? base + '/Weight');
  // Theya's own fonts have off-hundred weights (Geologica's regular is 275): the weight variable with that value names the face.
  const w = Object.values(WEIGHTS).find((x) => shown('weight/' + x) === n) ?? WEIGHTS[n];
  const face = (italic && (faces.italic ?? faces.regularitalic)) || faces[w] || faces.regular || Object.values(faces)[0];
  if (!italic && !faces[w]) (tx.noWeight ||= []).push(`${name}: ${family} ${w}`);
  await figma.loadFontAsync(face);
  if (st) tx.updated++; else { st = figma.createTextStyle(); st.name = name; tx.created++; }
  st.fontName = face;
  st.textCase = textCase || 'ORIGINAL';
  st.textDecoration = decoration || 'NONE';
  for (const [k, n] of bind) st.setBoundVariable(k, made[n]);
}
return report;
