#!/usr/bin/env node
/**
 * Accessibility matrix: one row per component, shown on its Docs page and
 * on Design System/Accessibility. Target: WCAG 2.2 AA.
 *
 * Read from the code (so it can't drift):
 * - axe: every story runs axe-core in the light and the dark theme in CI
 *   (test-runner.ts; a violation fails the build). Listed: how many stories,
 *   and any rule a story or the meta switches off.
 * - keyboard: stories whose play test drives the keyboard
 *   (userEvent.keyboard / .tab — also via userEvent.setup() — a pressArrow or tabTo (src/test/keyboard.ts) helper, a dispatched
 *   KeyboardEvent), out of the stories with a play test.
 * - reducedMotion: whether the component's source moves things (animations,
 *   transform / size transitions) and guards them with motion-safe: /
 *   motion-reduce:; "none" if nothing moves. Color and opacity fades and the
 *   loading spinner don't count.
 * - forcedColors: component-level forced-colors: rules, or the global
 *   stylesheet (src/styles/forced-colors.css) only; forcedRun: what
 *   scripts/a11y-forced.mjs saw on screen (a11y/forced.json).
 *
 * Patterns (src/components/blocks, Storybook "Patterns…") get the same rows in
 * a separate list, read the same way; their code-read notes from
 * a11y/patterns-notes.json count as manual reviews.
 *
 * Kept by hand in a11y/manual.json: screen-reader passes (VoiceOver, NVDA…),
 * component-specific accepted deviations, and the components where the
 * soft focus ring is the only visible focus change (WCAG 1.4.11, accepted).
 *
 * Criteria matrix: every WCAG 2.2 A/AA criterion (a11y/criteria.json) is
 * crossed with every component. Applicability comes from traits read from
 * the component source (TRAITS below; a11y/manual.json traits can add or
 * remove one); a cell is verified when all the evidence the criterion asks
 * for exists, partial when some does, untested when none does. "axe"
 * evidence only counts for criteria an enabled, non-experimental axe-core
 * rule actually maps to (read from axe-core itself, so a rule switched off
 * by default — target-size — doesn't count).
 *
 *   node scripts/build-a11y.mjs          write spec/a11y.json
 *   node scripts/build-a11y.mjs --check  fail if spec/a11y.json is stale
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const OUT = path.join(ROOT, 'spec/a11y.json');

const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec/index.json'), 'utf8'));
const manual = JSON.parse(fs.readFileSync(path.join(ROOT, 'a11y/manual.json'), 'utf8'));
const { criteria } = JSON.parse(fs.readFileSync(path.join(ROOT, 'a11y/criteria.json'), 'utf8'));
// Browser checks from scripts/a11y-auto.mjs (label in name, focus visible, text spacing, resize text).
const AUTO_FILE = path.join(ROOT, 'a11y/auto.json');
// 1.4.1 (links in text) and 3.3.2 (a visible label) are gates like the code ones:
// a finding fails the cell, a clean pass doesn't replace their review.
const AUTO_KEYS = ['2.5.3', '2.4.7', '2.4.11', '1.4.12', '1.4.4', '1.4.10', '2.1.1', '2.1.2', '2.4.3', '3.2.1', '1.4.1', '3.3.2'];
const auto = fs.existsSync(AUTO_FILE) ? JSON.parse(fs.readFileSync(AUTO_FILE, 'utf8')) : { components: {} };
// Rendered contrast (scripts/contrast-scan.mjs --record): "contrast" evidence for a
// criterion when the component's stories were scanned and nothing was found, known
// findings included (a tracked failure is not evidence of a pass).
const CONTRAST_FILE = path.join(ROOT, 'a11y/contrast.json');
const contrast = fs.existsSync(CONTRAST_FILE) ? JSON.parse(fs.readFileSync(CONTRAST_FILE, 'utf8')) : { components: {} };
// Accessibility-tree checks from scripts/a11y-tree.mjs (names, images, headers,
// error association) — "tree" evidence, an alternative to a screen-reader pass
// for 1.1.1, 1.3.1, 1.3.2, 3.3.1 and 4.1.2 (decided 2026-10-29).
const TREE_FILE = path.join(ROOT, 'a11y/tree.json');
const TREE_KEYS = ['1.1.1', '1.3.1', '4.1.2', '3.3.1'];
const tree = fs.existsSync(TREE_FILE) ? JSON.parse(fs.readFileSync(TREE_FILE, 'utf8')) : { components: {} };
// ARIA states and the APG keyboard model after interaction, from
// scripts/a11y-states.mjs: a finding fails 4.1.2 (with the tree), 2.1.1 and
// 2.4.3 (with the keyboard evidence) and 1.4.13. "hover" evidence: the script
// opened the component's hover/focus content in at least one story and found
// nothing (dismissable, hoverable, persistent). "input" evidence: it changed a
// value (typed in a field, toggled a checkbox or switch) and nothing
// navigated, opened or took focus (3.2.2).
const STATES_FILE = path.join(ROOT, 'a11y/states.json');
const STATES_KEYS = ['4.1.2', '2.1.1', '2.4.3', '1.4.13', '3.2.2'];
// Choices a11y-states doesn't change (it types in fields and toggles checkboxes and switches).
const UNDRIVEN_CHOICE = /(?:Radio|Select|RadioGroup)Primitive|<(?:Radio|RadioGroup|Select)\b|role=['"](?:radio|option|menuitemradio)['"]|type=['"]radio['"]/;
const states = fs.existsSync(STATES_FILE) ? JSON.parse(fs.readFileSync(STATES_FILE, 'utf8')) : { components: {} };
// Forced colors on screen, from scripts/a11y-forced.mjs: invisible controls,
// focus, mask icons and checked states with forced-colors: active. Shown per
// row next to the forced-colors CSS read from the source (not a WCAG cell).
const FORCED_FILE = path.join(ROOT, 'a11y/forced.json');
const forced = fs.existsSync(FORCED_FILE) ? JSON.parse(fs.readFileSync(FORCED_FILE, 'utf8')) : { components: {} };
// Source-scan checks from scripts/a11y-code.mjs (character-key shortcuts,
// pointer gestures, dragging movements, accessible authentication) — "code"
// evidence. Its 2.5.2 / 2.3.1 findings are library-level ($library in the
// report) and guard the criteria notes without entering component cells.
const CODE_FILE = path.join(ROOT, 'a11y/code.json');
// 2.2.1, 2.2.2 and 1.3.5 are gates: a finding fails the cell, a clean scan
// doesn't replace the review those criteria need.
const CODE_KEYS = ['2.1.4', '2.5.1', '2.5.7', '3.3.8', '2.2.1', '2.2.2', '1.3.5'];
const codeScan = fs.existsSync(CODE_FILE) ? JSON.parse(fs.readFileSync(CODE_FILE, 'utf8')) : { components: {} };
// CSS that shows things in a different order than the DOM (and so the tree)
// reads them. A component with any needs a passing 1.3.2 review for the tree
// to count as evidence of a meaningful sequence.
const REORDER = /(?:^|\s)(?:[\w\-[\]=&>*.#()/,!@]+:)*(?:-?order-|flex-row-reverse|flex-col-reverse|col-start-|row-start-)/;

// Patterns: every blocks/**/<name>.stories.tsx next to its <name>.tsx. Name and
// title come from the story meta ("Patterns: Account/AccountMenu" -> AccountMenu).
const BLOCKS_DIR = path.join(ROOT, 'src/components/blocks');
const patterns = fs
  .readdirSync(BLOCKS_DIR, { recursive: true })
  .filter((f) => f.endsWith('.stories.tsx'))
  .sort()
  .map((f) => {
    const base = path.join(BLOCKS_DIR, f.slice(0, -'.stories.tsx'.length));
    // The meta title is a sidebar path ("Group/Name"); a story's data can have a
    // `title:` of its own earlier in the file (BlogTeaser's posts), so take the
    // first one with a slash.
    const title = /\btitle:\s*'([^'/]+\/[^']+)'/.exec(fs.readFileSync(`${base}.stories.tsx`, 'utf8'))?.[1] ?? null;
    return { name: title?.split('/').pop() ?? path.basename(base), base, title };
  })
  .filter((p) => fs.existsSync(`${p.base}.tsx`));
// Code-read notes per pattern: [{ criterion, result: pass | fail, finding }]. Any fail wins.
const PATTERN_NOTES_FILE = path.join(ROOT, 'a11y/patterns-notes.json');
const patternNotes = fs.existsSync(PATTERN_NOTES_FILE) ? JSON.parse(fs.readFileSync(PATTERN_NOTES_FILE, 'utf8')) : {};
const notesAsReviews = (name) => {
  const out = {};
  for (const n of Array.isArray(patternNotes[name]) ? patternNotes[name] : []) {
    if (out[n.criterion]?.result === 'fail') continue;
    out[n.criterion] = { result: n.result, note: n.finding };
  }
  return out;
};

// Criteria some enabled, non-experimental axe-core rule checks: tag wcag111 → 1.1.1.
const RULE_CRITERIA = new Map();
const AXE_CRITERIA = (() => {
  // The axe-core that test-runner.ts runs: axe-playwright's own copy.
  const axe = require(require.resolve('axe-core', { paths: [path.dirname(require.resolve('axe-playwright'))] }));
  const enabled = new Set(axe._audit.rules.filter((r) => r.enabled !== false).map((r) => r.id));
  // Rules the test runner switches on beyond axe's defaults (target-size).
  const runner = fs.readFileSync(path.join(ROOT, '.storybook/test-runner.ts'), 'utf8');
  for (const m of runner.matchAll(/id:\s*'([a-z0-9-]+)',\s*enabled:\s*true/g)) enabled.add(m[1]);
  const out = new Set();
  for (const rule of axe.getRules()) {
    if (!enabled.has(rule.ruleId) || rule.tags.includes('experimental')) continue;
    for (const tag of rule.tags) {
      const m = /^wcag(\d)(\d)(\d+)$/.exec(tag);
      if (!m) continue;
      const id = `${m[1]}.${m[2]}.${m[3]}`;
      out.add(id);
      RULE_CRITERIA.set(rule.ruleId, [...(RULE_CRITERIA.get(rule.ruleId) ?? []), id]);
    }
  }
  return out;
})();

const parse = (file) => ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const unwrap = (n) => {
  while (n && (ts.isAsExpression(n) || ts.isSatisfiesExpression?.(n) || ts.isParenthesizedExpression(n))) n = n.expression;
  return n;
};
const prop = (obj, name) => obj?.properties?.find((p) => (ts.isPropertyAssignment(p) || ts.isMethodDeclaration(p)) && p.name?.getText() === name);

/** Rule ids switched off in a parameters.a11y object (text search is enough: { id: 'x', enabled: false }). */
const disabledRules = (node) => (node ? [...node.getText().matchAll(/id:\s*'([a-z0-9-]+)',\s*enabled:\s*false/g)].map((m) => m[1]) : []);

function readStories(file) {
  const sf = parse(file);
  let meta;
  const stories = [];
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue;
    const exported = st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    for (const d of st.declarationList.declarations) {
      if (!ts.isIdentifier(d.name)) continue;
      const init = unwrap(d.initializer);
      if (d.name.text === 'meta') meta = init;
      else if (exported) stories.push({ name: d.name.text, obj: init && ts.isObjectLiteralExpression(init) ? init : null });
    }
  }
  const metaParams = meta && ts.isObjectLiteralExpression(meta) ? unwrap(prop(meta, 'parameters')?.initializer) : null;
  const metaRules = disabledRules(metaParams && ts.isObjectLiteralExpression(metaParams) ? prop(metaParams, 'a11y') : null);

  const exclusions = [];
  if (metaRules.length) exclusions.push({ story: '*', rules: metaRules });
  let play = 0;
  let keyboard = 0;
  for (const s of stories) {
    const playProp = s.obj && prop(s.obj, 'play');
    if (playProp) {
      play += 1;
      // userEvent's keyboard / tab, a story helper that wraps it (pressArrow),
      // or a dispatched KeyboardEvent.
      if (/\b(?:userEvent|user)\.(keyboard|tab)\(|\b(?:pressArrow|tabTo)\(|new KeyboardEvent\(|fireEvent\.keyDown\(/.test(playProp.getText())) keyboard += 1;
    }
    const params = s.obj && unwrap(prop(s.obj, 'parameters')?.initializer);
    const rules = disabledRules(params && ts.isObjectLiteralExpression(params) ? prop(params, 'a11y') : null);
    if (rules.length) exclusions.push({ story: s.name, rules });
  }
  return { stories: stories.length, play, keyboard, exclusions };
}

/**
 * Movement (not color or opacity fades, which reduced motion doesn't cover):
 * animate-* classes except the loading spinner (essential), and transitions
 * of transform / size / position. A class prefixed motion-safe: is guarded;
 * any motion-reduce: rule in the file counts as handling it.
 */
const MOVING = /(?:^|\s)((?:[\w\-[\]=&>*.#()/,!@]+:)*)(animate-(?:\[(?!theya-spin_)[^\]\s]+\]|(?!none\b|spin\b)[a-z0-9-]+)|transition(?:-(?:transform|all))?(?![-\w[])|transition-\[[^\]]*(?:width|height|transform|translate|inset|top|left)[^\]]*\])/g;

/** Text of every string literal / template part in a file (class names live there, not in comments or code). */
function stringsOf(file) {
  const out = [];
  const visit = (n) => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) out.push(n.text);
    else if (ts.isTemplateExpression(n)) out.push(n.head.text, ...n.templateSpans.map((t) => t.literal.text));
    ts.forEachChild(n, visit);
  };
  visit(parse(file));
  return out;
}

function readSource(file) {
  const strings = stringsOf(file);
  const moving = strings.flatMap((t) => [...t.matchAll(MOVING)]);
  const unguarded = moving.filter((m) => !m[1].includes('motion-safe:') && !m[1].includes('motion-reduce:')).map((m) => m[2]);
  const reduceRule = strings.some((t) => /motion-reduce:/.test(t));
  // motion-safe: anything (a press scale, a slide) is movement that is already guarded.
  const safeOnly = strings.some((t) => /(?:^|\s)(?:[\w\-[\]=&>*.#()/,!@]+:)*motion-safe:/.test(t));
  const reducedMotion = !moving.length && !safeOnly ? 'none' : !unguarded.length || reduceRule ? 'respected' : 'unguarded';
  return {
    reducedMotion,
    ...(reducedMotion === 'unguarded' ? { moving: [...new Set(unguarded)] } : {}),
    forcedColors: strings.some((t) => /forced-colors:/.test(t)) ? 'component' : 'global',
  };
}

/**
 * Component traits that decide which criteria apply, read from the source
 * text. Deliberately broad: a false "applies" shows up as an untested cell
 * to look at; a false "doesn't apply" would hide one.
 */
const TRAITS = {
  // Radix roots that render nothing focusable (Avatar, Label, Progress,
  // Separator, AspectRatio) don't make a component interactive; dnd-kit
  // handles and sonner's close / action buttons do.
  interactive: /<button\b|<input\b|<textarea\b|<select\b|<a\b|href=|onClick=|tabIndex=|role=['"](?:button|link|checkbox|radio|switch|tab|menuitem\w*|option|slider|combobox|textbox|gridcell|treeitem|spinbutton|scrollbar)['"]|(?<!Avatar|Label|Progress|Separator|AspectRatio)Primitive\.(?:Trigger|Root|Item|Thumb)|\bOTPInput\b|\? Slot : ['"](?:a|button)['"]|<(?:Button|Toggle|Checkbox|Radio|Switch|Slider|Input|TextField|Select|Link)\b|\buse(?:Sortable|Draggable)\(|\bcloseButton\b/,
  textInput: /<input\b(?![^>]*type=['"](?:checkbox|radio|range|file|hidden|button|submit)['"])|<textarea\b|contentEditable|<(?:Input|TextField|TextArea|OTPInput)\b/,
  choice: /type=['"](?:checkbox|radio)['"]|role=['"](?:checkbox|radio|switch|option|menuitemcheckbox|menuitemradio)['"]|(?:Checkbox|Radio|Switch|Select|ToggleGroup)Primitive|<(?:Checkbox|Radio|Switch|Select)\b/,
  validation: /aria-invalid|aria-errormessage/,
  labelled: /<label\b|<h[1-6]\b|<legend\b|Label\b|Title\b|Heading\b/,
  links: /<a\b|href=/,
  // A JSX portal or Primitive.Portal, not the word (Aether demo data has "Client portals").
  overlay: /\.Portal\b|<\w*Portal[\s/>]|DialogPrimitive|PopoverPrimitive|DropdownMenuPrimitive|ContextMenuPrimitive|MenubarPrimitive|TooltipPrimitive|HoverCardPrimitive|Drawer|vaul/,
  hoverContent: /TooltipPrimitive|HoverCardPrimitive|<Tooltip\b|<HoverCard\b|onMouseEnter=|onPointerEnter=/,
  sticky: /(?:^|[\s'"`])(?:sticky|fixed)(?=[\s'"`])/,
  timed: /\bduration\??\s*[:=]|autoPlay|autoplay|setInterval|\bcountdown\b|\bexpires\b/i,
  // `infinite` also inside Tailwind arbitrary classes (`animate-[name_2s_linear_infinite]`),
  // where `_` sits next to it and \b doesn't match.
  autoMoving: /(?:\b|_)infinite(?:\b|_)|autoPlay|autoplay|setInterval/,
  drag: /draggable|onDrag\w*=|@dnd-kit|onPointerMove=|setPointerCapture/,
  gestures: /swipe|pinch|onTouch\w*=|onPointerMove=|setPointerCapture/i,
  status: /aria-live|role=\{?[^}>]*['"](?:status|alert|log|progressbar|timer)['"]|toast|announce/i,
  shortcuts: /addEventListener\(\s*['"]keydown['"]|useHotkeys|\bshortcut/i,
  graphics: /recharts|<canvas\b|role=['"](?:img|meter|progressbar)['"]|<svg\b[^>]*viewBox/,
  colorMeaning: /\btone\b|\bseverity\b|success|danger|warning/,
  // Widgets with their own arrow-key model: Tab alone doesn't prove them.
  composite: /role=['"](?:grid|listbox|tree|treegrid|menu|menubar|tablist|radiogroup|toolbar|slider|spinbutton)['"]|(?:Tabs|RadioGroup|Toolbar|Slider|Menubar|NavigationMenu|ToggleGroup|DropdownMenu|ContextMenu|Select)Primitive|\bDayPicker\b|from ['"]cmdk['"]|EditorView|useEditor\b/,
  auth: /['"]password['"]|one-time-code|current-password|new-password|\bOTPInput\b/,
};

/** Source without comments, so a note like "fixed: …" doesn't read as a class. */
const code = (file) => fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1');

/** Traits a component also has when it renders another component that has them. */
const INHERITED = ['interactive', 'textInput', 'choice', 'overlay', 'hoverContent', 'validation'];

/** Traits for every component file: own source first, then what it renders from ./siblings, to a fixpoint. */
function readAllTraits(files) {
  const own = new Map();
  const uses = new Map();
  for (const [name, file] of files) {
    const text = code(file);
    own.set(name, new Set(Object.keys(TRAITS).filter((t) => TRAITS[t].test(text))));
    // Relative imports, resolved to files: ./sibling for components,
    // ../ui/x or ../../ui/x for patterns.
    // Imports of components pass traits on; a shared constant (SOLID_TONE_CLASS
    // from ./chip), a helper (cn) or a type doesn't make Badge interactive.
    uses.set(
      name,
      [...text.matchAll(/import\s+(?!type\b)([^;]*?)\s+from\s+['"](\.{1,2}\/[\w./-]+)['"]/g)]
        .filter(([, names]) => names.replace(/\btype\s+\w+/g, '').match(/\b[A-Z][a-z]\w*/g))
        .map((m) => path.resolve(path.dirname(file), `${m[2]}.tsx`)),
    );
  }
  const byFile = new Map([...files].map(([name, file]) => [path.resolve(file), name]));
  for (let changed = true; changed; ) {
    changed = false;
    for (const [name, deps] of uses) {
      for (const dep of deps) {
        const other = own.get(byFile.get(dep));
        if (!other) continue;
        for (const t of INHERITED) if (other.has(t) && !own.get(name).has(t)) { own.get(name).add(t); changed = true; }
      }
    }
  }
  for (const [name, set] of own) {
    // Patterns are keyed "pattern:<Name>" here, but manual.json names them plainly.
    const fix = manual.traits?.[name] ?? manual.traits?.[name.replace(/^pattern:/, '')];
    for (const t of fix?.add ?? []) set.add(t);
    for (const t of fix?.remove ?? []) set.delete(t);
  }
  return new Map([...own].map(([name, set]) => [name, [...set].sort()]));
}

/** Status of one criterion for one component. */
function criterionStatus(c, row, traits, evidence) {
  if (c.scope !== 'component') return c.scope;
  if (!c.appliesTo.some((t) => t === 'any' || traits.includes(t))) return 'n/a';
  // A manual review can confirm the trait was a false positive for this
  // criterion (e.g. a countdown that only displays time sets no time limit).
  if (row.review(c.id)?.result === 'n/a') return 'n/a';
  if (row.deviations.some((d) => d.criterion === c.id)) return 'deviation';
  if (row.autoFindings(c.id).length || row.review(c.id)?.result === 'fail') return 'fails';
  const needed = c.evidence.filter((e) => e !== 'axe' || AXE_CRITERIA.has(c.id));
  // "a|b": either kind of evidence will do.
  const have = needed.filter((e) => e.split('|').some((kind) => evidence(kind, c.id)));
  if (needed.length && have.length === needed.length) return 'verified';
  return have.length ? 'partial' : 'untested';
}

// Patterns are keyed "pattern:<Name>" here so a pattern never shadows a component of the same name.
const ALL_TRAITS = readAllTraits([
  ...index.components.map((c) => [c.name, path.join(ROOT, 'src/components', `${c.file}.tsx`)]).filter(([, file]) => fs.existsSync(file)),
  ...patterns.map((p) => [`pattern:${p.name}`, `${p.base}.tsx`]),
]);

/** One matrix row: a component, or a pattern (traitKey "pattern:<Name>", reviews from its notes). */
// Browser-check findings a person accepted (a11y-kit.config.mjs `known`, a reason
// that starts with "accepted deviation"): the matrix shows them as deviations, not
// fails. Tracked findings (an owner fixing them) stay fails.
const { default: kitConfig } = await import(path.join(ROOT, 'a11y-kit.config.mjs'));
const acceptedKnown = (name) =>
  Object.entries(kitConfig.known ?? {}).flatMap(([criterion, byName]) =>
    typeof byName?.[name] === 'string' && /^accepted deviation/i.test(byName[name]) ? [{ criterion, note: byName[name] }] : [],
  );

function buildRow({ name, base, title, traitKey = name, reviews: ownReviews = {} }) {
  const storiesFile = `${base}.stories.tsx`;
  const sourceFile = `${base}.tsx`;
  const s = fs.existsSync(storiesFile) ? readStories(storiesFile) : { stories: 0, play: 0, keyboard: 0, exclusions: [] };
  const deviations = [...(manual.deviations[name] ?? [])];
  for (const d of acceptedKnown(name)) if (!deviations.some((x) => x.criterion === d.criterion)) deviations.push(d);
  if (manual.focusRingOnly.includes(name)) {
    deviations.push({ criterion: '1.4.11', note: 'The focus ring is the only visible focus change, and it is under 3:1 (1.53:1 light, ~1.9:1 dark). Library-wide accepted deviation, 2026-09-27; confirmed 2026-10-26 after comparing a solid 2px ring on live components.' });
  }
  const source = readSource(sourceFile);
  const traits = ALL_TRAITS.get(traitKey);
  const sr = manual.screenReader[name] ?? [];
  // manual.json reviews win over a pattern's code-read notes for the same criterion.
  const reviews = { ...ownReviews, ...(manual.reviews?.[name] ?? {}) };
  const evidence = (kind, id) =>
    // axe counts unless a rule for this criterion is off for the whole
    // component (meta level, or in every story).
    // A rule switched off with a reason in the stories counts again when a
    // manual review of that criterion passed (CardFan, Comparison: 2.5.8).
    kind === 'axe'
      ? s.stories > 0 &&
        (!s.exclusions.some((e) => e.rules.some((r) => RULE_CRITERIA.get(r)?.includes(id)) && (e.story === '*' || s.exclusions.filter((x) => x.rules.some((r) => RULE_CRITERIA.get(r)?.includes(id))).length >= s.stories)) ||
          reviews[id]?.result === 'pass')
    // A keyboard play test, or — for components without their own arrow-key
    // model — the Tab pass of a11y-auto with nothing found.
    : kind === 'keyboard'
      ? statesClean(id) && (s.keyboard > 0 || (!traits.includes('composite') && !!autoRow && autoRow.stories > autoRow.errors && ['2.1.1', '2.1.2', '2.4.3'].every((k) => Array.isArray(autoRow[k]) && !autoRow[k].length)))
    : kind === 'reflow360' ? s.stories > 0
    : kind === 'contrast' ? Array.isArray(contrast.components[name]?.[id]) && contrast.components[name][`stories:${id}`] > 0 && !contrast.components[name][id].length
    : kind === 'hover' ? !!statesRow && statesRow.hovered > 0 && statesClean('1.4.13')
    // The script types and toggles; a select, radio or option list it doesn't
    // change still needs the review.
    : kind === 'input' ? !!statesRow && statesRow.inputs > 0 && statesClean('3.2.2') && !UNDRIVEN_CHOICE.test(fs.readFileSync(sourceFile, 'utf8'))
    : kind === 'reducedMotion' ? source.reducedMotion !== 'unguarded'
    // Text cut by a deliberate ellipsis under 200% text or WCAG spacing is
    // lost content too, unless a review says the full text is reachable
    // (a tooltip, an expanded view) or the truncation was fixed.
    : kind === 'auto'
      // Array.isArray: an auto.json written before a criterion was added to
      // the script has no key for it — that's "not checked yet", not "clean".
      ? !!autoRow && autoRow.stories > autoRow.errors && Array.isArray(autoRow[id]) && !autoRow[id].length &&
        (!autoRow.truncated?.some((t) => t.includes(`: ${id}: `)) || reviews[id]?.result === 'pass')
    : kind === 'code' ? !!codeRow && codeRow.files > 0 && Array.isArray(codeRow[id]) && !codeRow[id].length
    // The latest pass decides: a newer failed pass (a hand check after a rewrite)
    // takes back the older ones.
    : kind === 'screenReader' ? [...sr].sort((a, b) => String(a.date).localeCompare(String(b.date))).at(-1)?.result === 'pass'
    : kind === 'tree'
      ? !!treeRow && treeRow.stories > treeRow.errors &&
        (id === '1.3.2'
          ? !stringsOf(sourceFile).some((t) => REORDER.test(t)) || reviews['1.3.2']?.result === 'pass'
          : id === '3.3.1'
            ? treeRow.errorsShown > 0 && !treeRow['3.3.1'].length
            : TREE_KEYS.includes(id) && !treeRow[id].length && statesClean(id))
    : kind === 'review' ? reviews[id]?.result === 'pass'
    : false;
  const autoRow = auto.components[name];
  const treeRow = tree.components[name];
  const statesRow = states.components[name];
  const codeRow = codeScan.components[name];
  // No states run for the component (no stories), or nothing found for this criterion.
  function statesClean(id) {
    return !STATES_KEYS.includes(id) || !statesRow || (statesRow.stories > statesRow.errors && !statesRow[id]?.length);
  }
  const partialRow = {
    deviations,
    autoFindings: (id) => [...(autoRow?.[id] ?? []), ...(TREE_KEYS.includes(id) ? (treeRow?.[id] ?? []) : []), ...(STATES_KEYS.includes(id) ? (statesRow?.[id] ?? []) : []), ...(CODE_KEYS.includes(id) ? (codeRow?.[id] ?? []) : [])],
    review: (id) => reviews[id],
  };
  const wcag = Object.fromEntries(criteria.map((cr) => [cr.id, criterionStatus(cr, partialRow, traits, evidence)]));
  return {
    name,
    title,
    axe: { stories: s.stories, themes: ['light', 'dark'], exclusions: s.exclusions },
    keyboard: { tested: s.keyboard, playTests: s.play },
    ...source,
    screenReader: sr,
    deviations,
    traits,
    wcag,
    ...(forced.components[name] ? { forcedRun: { stories: forced.components[name].stories, errors: forced.components[name].errors, findings: forced.components[name].findings } } : {}),
    ...(autoRow && AUTO_KEYS.some((k) => autoRow[k]?.length)
      ? { autoFindings: Object.fromEntries(AUTO_KEYS.filter((k) => autoRow[k]?.length).map((k) => [k, autoRow[k]])) }
      : {}),
  };
}

const rows = [];
const problems = [];
for (const c of index.components) {
  const base = path.join(ROOT, 'src/components', c.file);
  if (!fs.existsSync(`${base}.tsx`)) continue;
  rows.push(buildRow({ name: c.name, base, title: JSON.parse(fs.readFileSync(path.join(ROOT, c.spec), 'utf8')).storybook?.title ?? null }));
}
const patternRows = patterns.map((p) => buildRow({ name: p.name, base: p.base, title: p.title, traitKey: `pattern:${p.name}`, reviews: notesAsReviews(p.name) }));
for (const name of Object.keys(patternNotes)) {
  if (!name.startsWith('$') && !patternRows.some((r) => r.name === name)) problems.push(`a11y/patterns-notes.json names "${name}", which is not a pattern in src/components/blocks`);
}
for (const name of [...Object.keys(manual.deviations), ...manual.focusRingOnly, ...Object.keys(manual.screenReader), ...Object.keys(manual.traits ?? {}), ...Object.keys(manual.reviews ?? {})]) {
  if (!rows.some((r) => r.name === name) && !patternRows.some((r) => r.name === name)) problems.push(`a11y/manual.json names "${name}", which is not a component in spec/index.json or a pattern`);
}

// Scripts whose findings fail a criterion's cell (whatever its evidence says).
const gatesOf = (id) => [...(AUTO_KEYS.includes(id) ? ['a11y-auto'] : []), ...(TREE_KEYS.includes(id) ? ['a11y-tree'] : []), ...(STATES_KEYS.includes(id) ? ['a11y-states'] : []), ...(CODE_KEYS.includes(id) ? ['a11y-code'] : [])];
const out = JSON.stringify(
  {
    $comment: 'Generated by scripts/build-a11y.mjs from the code and a11y/manual.json. Do not edit.',
    target: 'WCAG 2.2 AA',
    autoChecked: auto.date ?? null,
    criteria: criteria.map((cr) => {
      const tally = (list) => {
        const out = {};
        for (const r of list) out[r.wcag[cr.id]] = (out[r.wcag[cr.id]] ?? 0) + 1;
        return out;
      };
      return { id: cr.id, level: cr.level, name: cr.name, scope: cr.scope, ...(cr.note ? { note: cr.note } : {}), ...(cr.evidence ? { evidence: cr.evidence.filter((e) => e !== 'axe' || AXE_CRITERIA.has(cr.id)) } : {}), ...(gatesOf(cr.id).length ? { gates: gatesOf(cr.id) } : {}), counts: tally(rows), patternCounts: tally(patternRows) };
    }),
    components: rows,
    patterns: patternRows,
  },
  null,
  2,
) + '\n';

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
const unguarded = [...rows, ...patternRows].filter((r) => r.reducedMotion === 'unguarded').map((r) => r.name);
if (CHECK) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (current !== out) {
    console.error('spec/a11y.json is stale — run `pnpm a11y`');
    process.exit(1);
  }
  console.log(`a11y matrix: ${rows.length} components, ${patternRows.length} patterns, up to date`);
} else {
  fs.writeFileSync(OUT, out);
  console.log(`a11y matrix: ${rows.length} components, ${patternRows.length} patterns → spec/a11y.json${unguarded.length ? `\n  animates without motion-reduce: ${unguarded.join(', ')}` : ''}`);
}
