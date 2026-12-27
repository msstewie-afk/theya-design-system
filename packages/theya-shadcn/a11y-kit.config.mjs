// a11y-kit configuration for Theya (packages/a11y-kit). See its bin/a11y-kit.mjs.
import fs from 'node:fs';
import path from 'node:path';

const config = {
  // Storybook title → component, from spec/index.json; patterns (blocks) are named after their title.
  componentTitles(root) {
    const map = new Map();
    const spec = JSON.parse(fs.readFileSync(path.join(root, 'spec/index.json'), 'utf8'));
    for (const c of spec.components) {
      const s = JSON.parse(fs.readFileSync(path.join(root, c.spec), 'utf8'));
      if (s.storybook?.title) map.set(s.storybook.title, c.name);
    }
    for (const f of fs.readdirSync(path.join(root, 'src/components/blocks'), { recursive: true })) {
      if (!f.endsWith('.stories.tsx')) continue;
      const title = /\btitle:\s*'([^'/]+\/[^']+)'/.exec(fs.readFileSync(path.join(root, 'src/components/blocks', f), 'utf8'))?.[1];
      if (title) map.set(title, title.split('/').pop());
    }
    return map;
  },
  // The stories the kit's own checks are calibrated on (fixtures and W3C ACT test cases).
  calibrationStories: ['src/test/a11y-fixtures.stories.tsx', 'src/test/a11y-act.stories.tsx'],
  registryOut: 'a11y/registry.json',
  listOut: '../../docs/a11y-checks',
  // How .storybook/test-runner.ts runs axe: every enabled rule (no tag filter)
  // plus target-size, any impact fails the story, scanned inside #storybook-root.
  axe: { enable: ['target-size'], root: '#storybook-root' },
  // Known, tracked failures: in the results and the matrix, warnings (not errors) in CI.
  // Each names its owner and where it is tracked; remove the entry with the fix.
  known: {
    '1.4.10': {
      Hero: 'agent 1: "Split with chips" media overflows 320px (backlog 21.11)',
    },
    // Found by the 3.3.2 pass added 26.11: tracked while the stories get visible labels
    // (Мария, 26.11: every example shows one; a search field with a magnifier is an accepted deviation).
    '3.3.2': {
      "Calendar": 'accepted deviation (Мария, 2026-11-29, option A): the month and year selects show their value ("November", "2026") in the caption, which says what they are',
      "Chat": 'accepted deviation (Мария, 2026-11-29, option A): the composer is named by its place in the chat and its Send button; the hint stays a placeholder',
      "CodeEditor": 'accepted deviation (Мария, 2026-11-29, option A): the editor is named by the heading or file name around it, a code surface, not a form field',
      "ColorPicker": 'accepted deviation (Мария, 2026-11-29; her 2026-10-23 decision): R/G/B carry visible letters; the format select shows HEX/RGB, opacity shows %, hex is under the HEX format, so the value says what each is',
      "DataGridCell": 'accepted deviation (Мария, 2026-11-29, option A): an editable cell is labelled by its column header and row',
      "MessagePopup": 'accepted deviation (Мария, 2026-12-09): the reply field is named by the conversation popup it sits in and its Send button; the hint stays a placeholder, as in PromptArea',
      "HoldToTalk": 'accepted deviation (Мария, 2026-11-29, option A): the composer inside PromptArea, same as PromptArea',
      "ListView": 'accepted deviation (Мария, 2026-11-29, option A): the toolbar search above the list, a search hint in the field',
      "SetupFlow": 'agent 3, 29.11: the portal field has a FormLabel (checked in the DOM); the finding appears only in the play story while a step animates in — a scanner timing limit',
      "PromptArea": 'accepted deviation (Мария, 2026-11-29, option A): the composer is named by its place under the conversation and its Send button',
      "QueryBuilder": 'accepted deviation (Мария, 2026-11-29): the field select in each condition row shows the field name it picks',
    },
  },
  // scripts/contrast-scan.mjs --ci: tracked findings of the rendered-contrast scan, warnings in CI;
  // anything else fails. title: a story title, or a prefix ending in "/" (none: any story); optional kind (text |
  // nontext), brands, themes (light | dark), fg / bg (hex as the scan prints it), part (the measured
  // part, e.g. "fill against its track"). Each names its owner; remove an entry with its fix.
  contrast: {
    known: [
      { title: 'Patterns: Landing/', why: 'agent 1: landing contrast (text over media and motion layers), backlog 21.11' },
      { title: 'Design System/Gradient canvas', why: 'agent 1: text on the gradient canvas behind landing cards, backlog 21.11' },
      { title: 'Status & Feedback/Meter', kind: 'nontext', themes: ['light'], fg: '#efb300', why: 'accepted deviation (Мария, 2026-10-26): light keeps the yellow warning fill, 1.64:1 against the track' },
      // Text over pictures, measured from pixels since 2026-11-25 (agent 1's ImageGround request).
      { title: 'Data/Scheduler', kind: 'text', part: 'AM – ', why: 'agent 3: the now-line dot crosses an event label and the pixel scan reads it as ground; a scanner limit, not a text color' },
      { title: 'Text Input/PasswordStrengthMeter', kind: 'nontext', themes: ['light'], fg: '#efb300', why: 'accepted deviation (Мария, 2026-10-26): the Meter decision, yellow "good" fill in light' },
      // Iris's own warning yellow (status palette, Мария 23.12): the same Meter decision.
      { title: 'Status & Feedback/Meter', kind: 'nontext', brands: ['iris'], themes: ['light'], fg: '#f2c230', why: 'accepted deviation (Мария, 2026-10-26, iris palette 2026-12-23): light keeps the yellow warning fill, 1.53:1 against the track' },
      { title: 'Text Input/PasswordStrengthMeter', kind: 'nontext', brands: ['iris'], themes: ['light'], fg: '#f2c230', why: 'accepted deviation (Мария, 2026-10-26, iris palette 2026-12-23): the Meter decision, yellow "good" fill in light' },
      // Lime light keeps its own pale yellow too (Мария, 2026-12-22, #221): darker fills read orange.
      { title: 'Status & Feedback/Meter', kind: 'nontext', brands: ['lime'], themes: ['light'], fg: '#ffdb61', why: 'accepted deviation (Мария, 2026-12-22, #221): lime light keeps the pale yellow warning fill, 1.17:1 against the track' },
      { title: 'Text Input/PasswordStrengthMeter', kind: 'nontext', brands: ['lime'], themes: ['light'], fg: '#ffdb61', why: 'accepted deviation (Мария, 2026-12-22, #221): the Meter decision in lime light, pale yellow "good" fill' },
      // Switch has no edges since 21.12 (Мария): a track under 3:1 against the surface is accepted, because
      // the state is carried by the thumb — its position and the check — which the scan still measures
      // against the track ("thumb against the track" stays a failure).
      { kind: 'nontext', part: 'track against the surface', why: 'accepted deviation (Мария, 2026-12-21): Switch has no track edge; on/off is read from the thumb position and check, measured separately against the track' },
    ],
  },
  // The code reader (a11y-kit code): every component's source and the global stylesheets.
  code: {
    targets(root) {
      const index = JSON.parse(fs.readFileSync(path.join(root, 'spec/index.json'), 'utf8'));
      const targets = index.components.map((c) => ({ name: c.name, file: path.join(root, 'src/components', `${c.file}.tsx`) }));
      // Patterns too, named like build-a11y.mjs names them (the story title's last segment).
      const blocks = path.join(root, 'src/components/blocks');
      for (const f of fs.readdirSync(blocks, { recursive: true }).filter((f) => f.endsWith('.stories.tsx')).sort()) {
        const base = path.join(blocks, f.slice(0, -'.stories.tsx'.length));
        if (!fs.existsSync(`${base}.tsx`)) continue;
        // The meta title (a sidebar path with a slash), not a `title:` in a story's data.
        const title = /\btitle:\s*'([^'/]+\/[^']+)'/.exec(fs.readFileSync(`${base}.stories.tsx`, 'utf8'))?.[1];
        targets.push({ name: title?.split('/').pop() ?? path.basename(base), file: `${base}.tsx` });
      }
      return targets;
    },
    styles: ['src/styles'],
  },
  // Page mode (a11y-kit pages): the checks on a product's own pages. Here the pilot app
  // (apps/pilot, `npm run dev` there, port 5190); findings inside a data-slot are tied
  // to the Theya component that declares it.
  pages: {
    base: 'http://localhost:5190',
    routes: ['/', '/g/golden-hour', '/g/first-light', '/g/moonrise-over-othrys'],
    themes: ['light', 'dark'],
    slots: 'src/components',
    out: 'a11y/pages.json',
  },
  // The audit (packages/a11y-kit/review/auditor.md): stale reviews in a11y/manual.json and
  // the matrix's untested / partial cells; answers go back into a11y/manual.json.
  audit: {
    // The history was squashed into one commit on 2026-12-10 (before publishing to
    // npm): reviews older than that are not stale because of the squash. The 21
    // components rewritten in the clean room that week are re-checked in full.
    baseline: {
      date: '2026-12-10',
      why: 'rewritten in the clean room (2026-12)',
      restale: [
        'DataGrid', 'DataGridCell', 'DataGridToolbar', 'AreaChart', 'RangeBrush', 'Tree', 'CodeEditor',
        'Carousel', 'TeamMemberList', 'StatsOverview', 'ListView', 'Sparkline', 'LineChart', 'BarChart',
        'NotificationCenter', 'ActivityHistory', 'RouteTabs', 'ActionToast', 'KeyboardShortcuts',
        'DotSeparator', 'ConfirmDialog',
      ],
    },
    async files(root) {
      return new Map((await this.targets(root)).map((t) => [t.name, [t.file]]));
    },
    targets(root) {
      return config.code.targets(root);
    },
    reviews(root) {
      return JSON.parse(fs.readFileSync(path.join(root, 'a11y/manual.json'), 'utf8')).reviews ?? {};
    },
    open(root) {
      const spec = JSON.parse(fs.readFileSync(path.join(root, 'spec/a11y.json'), 'utf8'));
      return [...spec.components, ...spec.patterns].flatMap((row) =>
        Object.entries(row.wcag ?? {})
          .filter(([, v]) => v === 'untested' || v === 'partial')
          .map(([sc, status]) => ({ component: row.name, sc, status })),
      );
    },
    // Line by line: manual.json is hand-formatted (one review per line), so only
    // the lines of the records written change; nothing else is reflowed.
    apply(root, records) {
      const file = path.join(root, 'a11y/manual.json');
      const lines = fs.readFileSync(file, 'utf8').split('\n');
      const one = (r) => '{' + Object.entries(r).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(', ') + '}';
      const start = lines.findIndex((l) => l === '  "reviews": {');
      // The end of the reviews block: the first line back at its indent.
      const end = lines.findIndex((l, i) => i > start && l.startsWith('  }'));
      let n = 0;
      const skipped = [];
      for (const [component, bySc] of Object.entries(records)) {
        let open = lines.findIndex((l, i) => i > start && i < end && l === `    ${JSON.stringify(component)}: {`);
        if (open < 0) {
          // A component with no reviews yet: a new block at the end of reviews.
          const at = lines.findIndex((l, i) => i > start && l.startsWith('  }'));
          lines[at - 1] = lines[at - 1].endsWith(',') ? lines[at - 1] : lines[at - 1] + ',';
          lines.splice(at, 0, `    ${JSON.stringify(component)}: {`, '    }');
          open = at;
        }
        for (const [sc, incoming] of Object.entries(bySc)) {
          const close = lines.findIndex((l, i) => i > open && l.startsWith('    }'));
          const at = lines.findIndex((l, i) => i > open && i < close && l.startsWith(`      ${JSON.stringify(sc)}: `));
          // Only over the record the auditor read: a record written after the
          // audit's base (a hand check the same day, a decision by Мария) is
          // kept, and the audit's answer is reported instead (2026-12-14).
          const { basedOn, ...record } = incoming;
          if ('basedOn' in incoming) {
            const existing = at > -1 ? JSON.parse(lines[at].slice(lines[at].indexOf(': ') + 2).replace(/,\s*$/, '')) : null;
            const same = basedOn ? existing && existing.date === basedOn.date && existing.by === basedOn.by : !existing;
            if (!same) {
              skipped.push(`${component} ${sc}: kept ${existing ? `${existing.result} by ${existing.by} (${existing.date})` : 'no record'}, the audit read ${basedOn ? `${basedOn.by} (${basedOn.date})` : 'no record'}`);
              continue;
            }
          }
          if (at > -1) lines[at] = `      ${JSON.stringify(sc)}: ${one(record)}${lines[at].trimEnd().endsWith(',') ? ',' : ''}`;
          else {
            if (close - 1 > open) lines[close - 1] = lines[close - 1].endsWith(',') ? lines[close - 1] : lines[close - 1] + ',';
            lines.splice(close, 0, `      ${JSON.stringify(sc)}: ${one(record)}`);
          }
          n++;
        }
      }
      const text = lines.join('\n');
      JSON.parse(text); // still valid JSON, or nothing is written
      fs.writeFileSync(file, text);
      for (const s of skipped) console.log(`a11y-kit audit-apply: skipped ${s}`);
      return n;
    },
  },
  // The change review (packages/a11y-kit/review/agent.md), run on every push
  // to main that touches components, styles or tokens (.github/workflows/a11y-review.yml).
  review: {
    paths: ['src/components', 'src/styles', '../tokens/src', ':(exclude,glob)**/*.stories.tsx', ':(exclude,glob)**/*.guidelines.tsx'],
    read: ['../../CONTRIBUTING.md', '../../TESTING.md'],
    cases: 'a11y/review-cases.json', // calibration of the review (a11y-review-calibrate.yml)
    // Accepted deviations from the hand-kept part of the matrix, so the agent doesn't re-report them.
    notes(root) {
      const manual = JSON.parse(fs.readFileSync(path.join(root, 'a11y/manual.json'), 'utf8'));
      const lines = [
        '- Focus ring: the soft focus ring is under 3:1 on purpose, a library-wide accepted deviation (1.4.11). Report a change only if it takes away the other visible focus change (border or background) where a control had one, or makes the ring itself fainter.',
        `- Components where the soft ring is the only visible focus change (accepted): ${manual.focusRingOnly.join(', ')}.`,
        '- Forced colors: src/styles/forced-colors.css gives controls system-colour borders and outlines. A change that adds a box-shadow-only edge or focus indicator needs a forced-colors rule there.',
      ];
      for (const [component, list] of Object.entries(manual.deviations ?? {}))
        for (const d of list) if (d.criterion && d.note) lines.push(`- ${component}, ${d.criterion}: ${d.note}`);
      return lines.join('\n');
    },
    tokens: {
      files: ['../tokens/build/css/variables.css', '../tokens/build/css/variables-dark.css', '../tokens/build/css/profiles.css', 'src/styles/globals.css'],
      name: 'theya',
      light: [':root', '@theme'],
      dark: [':root', '@theme', '[data-theme="dark"]'],
      page: 'background',
      // Product themes (packages/tokens/src/profiles → profiles.css, <html data-brand>).
      brands: {
        list: ['iris', 'lime', 'ember', 'ash', 'dusk', 'lagoon', 'ochre'],
        light: ['[data-brand="{brand}"]'],
        dark: ['[data-brand="{brand}"]', '[data-theme="dark"] [data-brand="{brand}"]'],
      },
      // Known token-pair failures: { 'fg on bg': { brand: [themes] } }, warnings in CI.
      // Each names its owner; remove an entry with its fix.
      known: Object.fromEntries(
        [
          // Danger text on the danger tint (dusk, ochre dark) fixed by agent 1 in 9f7eea28.
          // agent 1: lime light's secondary fill (#738295) is mid-grey: neither its dark ink (3.84:1) nor white passes 4.5:1. Pair added with #193.
          ['color-text-text-on-secondary on color-bg-secondary-bg-secondary', { lime: ['light'] }],
        ],
      ),
      // a11y-kit tokens: the colour pairs every component inherits, in every theme and brand.
      // The focus ring (an accepted deviation) and the rating yellow (decorative next to text) aren't here.
      out: 'a11y/token-contrast.json',
      pairs: [
        ...['color-text-text', 'color-text-text-subtle', 'color-text-text-subtler', 'color-text-text-placeholder', 'color-text-text-link', 'color-text-text-danger', 'color-text-text-success', 'color-text-text-warning', 'color-text-text-info'].map((fg) => ({
          what: 'text (1.4.3)',
          fg,
          bg: ['background', 'color-bg-surface-bg-surface-base', 'color-bg-surface-bg-surface-sunken'],
          need: 4.5,
        })),
        { what: 'text on a primary fill (1.4.3)', fg: 'color-text-text-on-primary', bg: 'color-bg-primary-bg-primary', need: 4.5 },
        // Filled secondary Badge / BadgeIndicator: dark ink on the light secondary fill (issue #193).
        { what: 'text on a secondary fill (1.4.3)', fg: 'color-text-text-on-secondary', bg: 'color-bg-secondary-bg-secondary', need: 4.5 },
        { what: 'icon on a secondary fill (1.4.11)', fg: 'color-icon-icon-on-secondary', bg: 'color-bg-secondary-bg-secondary', need: 3 },
        // Selected option cards, tab tracks and menu anchors sit on primary-subtle.
        ...['color-text-text-subtle', 'color-text-text-subtler'].map((fg) => ({ what: 'secondary text on a selected fill (1.4.3)', fg, bg: 'color-bg-primary-bg-primary-subtle', need: 4.5 })),
        // Danger text on its tinted fill: a highlighted destructive menu item, a file error, a count badge.
        // (Success / warning / info text isn't set on its own tint anywhere, so those pairs aren't here.)
        { what: 'danger text on its tinted fill (1.4.3)', fg: 'color-text-text-danger', bg: 'color-bg-danger-bg-danger-subtle', need: 4.5 },
        { what: 'field and control border (1.4.11)', fg: 'color-border-border', bg: ['background', 'color-bg-surface-bg-surface-base'], need: 3 },
        { what: 'strong border (1.4.11)', fg: 'color-border-border-strong', bg: ['background', 'color-bg-surface-bg-surface-base'], need: 3 },
        { what: 'invalid field border (1.4.11)', fg: 'color-border-border-danger', bg: ['background', 'color-bg-surface-bg-surface-base'], need: 3 },
        // Checkbox / Radio / Switch: the checked box and track carry a primary edge in every
        // theme (2026-11-23); it matches the fill where the fill is strong, and shows where it is pale.
        { what: 'checked control edge (1.4.11)', fg: 'color-border-border-primary', bg: ['background', 'color-bg-surface-bg-surface-base'], need: 3 },
        ...['color-icon-icon', 'color-icon-icon-subtle', 'color-icon-icon-primary', 'color-icon-icon-danger'].map((fg) => ({ what: 'icon (1.4.11)', fg, bg: ['background', 'color-bg-surface-bg-surface-base'], need: 3 })),
      ],
    },
  },
};

export default config;
