import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { FilterField, FILTER_FIELD_SEARCH_KEY, parseFilterDate, parseFilterNumber, type FilterAttribute, type AppliedFilter } from './filter-field';
import { StatusDot, type StatusTone } from './status-dot';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';
import { filterFieldGuidelines } from './filter-field.guidelines';
import { testOnly } from '../../lib/test-only';
import { Field } from './field';
import { Label } from './label';

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   One compact field combining keyword search and attribute-based filtering:
//   a two-step popover (search/attribute list, then a type-specific value
//   editor).
const meta: Meta<typeof FilterField> = {
  title: 'Search & Filter/FilterField',
  tags: ['autodocs'],
  parameters: {
    guidelines: filterFieldGuidelines,
    docs: {
      description: {
        component:
          "Keyword search and filtering by many attributes in one field — galleries, logs, clients — with the applied filters shown as chips people can edit.",
      },
    },
  },
  argTypes: {
    attributes: { control: false, description: 'Filterable attribute definitions offered in the attribute-picker step.', table: { category: 'Content' } },
    value: { control: false, description: 'Controlled applied filters.', table: { category: 'State' } },
    defaultValue: { control: false, description: 'Uncontrolled initial applied filters.', table: { category: 'State' } },
    onValueChange: { control: false, description: 'Fires when the applied filters change.', table: { category: 'Events' } },
    query: { control: false, description: 'Controlled free-text search query.', table: { category: 'State' } },
    onQueryChange: { control: false, description: 'Fires when the free-text search query changes.', table: { category: 'Events' } },
    placeholder: { control: 'text', description: 'Placeholder text for the free-text search input.', table: { category: 'Content' } },
    disabled: { control: 'boolean', description: 'Disables the filter field.', table: { category: 'State' } },
  },
};

export default meta;
type Story = StoryObj<typeof FilterField>;

const body = () => within(document.body);

/** Text of the row the combobox currently points at. */
const activeRowText = (input: HTMLElement) => {
  const id = input.getAttribute('aria-activedescendant');
  return id ? document.getElementById(id)?.textContent?.trim() : undefined;
};

// Step one is a bare listbox, not a dialog, so wait for the popover itself to go.
async function waitClosed() {
  await waitFor(() => expect(document.querySelector('[data-radix-popper-content-wrapper]')).toBeNull());
}

const ATTRIBUTES: FilterAttribute[] = [
  { key: 'name', label: 'Name', type: 'text', operators: true },
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    multiple: true,
    options: [
      { value: 'published', label: 'Published', tone: 'success' },
      { value: 'expired', label: 'Expired', tone: 'danger' },
      { value: 'draft', label: 'Draft', tone: 'warning' },
    ],
  },
  {
    key: 'studio',
    label: 'Studio',
    type: 'select',
    searchable: false,
    options: [
      { value: 'helios', label: 'Helios Studio' },
      { value: 'selene', label: 'Selene Weddings' },
      { value: 'eos', label: 'Eos Portraits' },
    ],
  },
  { key: 'created', label: 'Created', type: 'date' },
  { key: 'expires', label: 'Expires', type: 'date', range: true },
  { key: 'photos', label: 'Photos', type: 'number' },
];

function Demo() {
  const [value, setValue] = useState<AppliedFilter[]>([{ key: 'status', value: 'published' }]);
  const [query, setQuery] = useState('');
  return (
    <div className="w-full max-w-[600px]">
      <Field>
        <Label id="meta-filter-galleries-label">Filter galleries</Label>
        <FilterField attributes={ATTRIBUTES} value={value} onValueChange={setValue} query={query} onQueryChange={setQuery} aria-labelledby="meta-filter-galleries-label" />
      </Field>
    </div>
  );
}

/** With one filter applied: open the field to pick an attribute and its value, or type to add a keyword search chip. */
export const Default: Story = {
  render: () => <Demo />,
};

/** No filters yet: each attribute type has its own value editor — a list, text with operators, a number range, a date. */
export const Empty: Story = {
  render: () => (
    <div className="w-full max-w-[600px]">
      <Field>
        <Label id="empty-filter-galleries-label">Filter galleries</Label>
        <FilterField attributes={ATTRIBUTES} aria-labelledby="empty-filter-galleries-label" />
      </Field>
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Filter galleries' });
    await expect(canvas.getByText('No filters applied')).toBeInTheDocument();

    // Non-searchable select: its own listbox takes focus; arrows + Enter apply.
    await userEvent.click(input);
    await userEvent.click(body().getByRole('option', { name: 'Studio' }));
    const studios = await body().findByRole('listbox', { name: 'Studio' });
    await waitFor(() => expect(studios).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitClosed();
    await expect(canvas.getByRole('button', { name: 'Studio: Selene Weddings' })).toBeInTheDocument();

    // Text attribute with operators: Enter applies "contains".
    await userEvent.click(input);
    await userEvent.click(body().getByRole('option', { name: 'Name' }));
    await userEvent.type(await body().findByRole('textbox', { name: 'Name contains' }), 'gold{Enter}');
    await waitClosed();
    await expect(canvas.getByRole('button', { name: 'Name: Contains gold' })).toBeInTheDocument();

    // Number range: Apply with neither bound says what's missing (WCAG 3.3.1).
    await userEvent.click(input);
    await userEvent.click(body().getByRole('option', { name: 'Photos' }));
    const min = await body().findByRole('spinbutton', { name: 'Photos minimum' });
    await userEvent.click(body().getByRole('button', { name: 'Apply' }));
    await expect(min).toHaveAttribute('aria-invalid', 'true');
    await expect(min).toHaveAccessibleDescription('Enter a minimum, a maximum or both.');
    // Only a minimum -> "100+"; typing clears the message.
    await userEvent.type(min, '100');
    await userEvent.click(body().getByRole('button', { name: 'Apply' }));
    await waitClosed();
    await expect(canvas.getByRole('button', { name: 'Photos: 100+' })).toBeInTheDocument();
    await expect(canvas.getByText('3 filters applied')).toBeInTheDocument();

    // Removing a chip keeps focus in the field.
    await userEvent.click(canvas.getByRole('button', { name: 'Remove filter Name: Contains gold' }));
    await expect(input).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    // Escape closes the list and leaves focus in the input, not on "Add filter".
    await waitClosed();
    await expect(input).toHaveFocus();

    // Ctrl/Cmd+A selects every chip; Backspace clears them all.
    input.focus();
    await userEvent.keyboard('{Control>}a{/Control}');
    await expect(canvas.getByText('2 filters selected. Press Backspace or Delete to remove.')).toBeInTheDocument();
    await userEvent.keyboard('{Backspace}');
    await expect(canvas.getByText('No filters applied')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitClosed();
  }),
};

/** `disabled` turns off the input, the add button and every applied chip, while the chips stay readable. */
export const Disabled: Story = {
  render: () => (
    <div className="w-full max-w-[600px]">
      <Field>
        <Label id="disabled-filter-galleries-label">Filter galleries</Label>
        <FilterField attributes={ATTRIBUTES} defaultValue={[{ key: 'status', value: 'published' }]} disabled aria-labelledby="disabled-filter-galleries-label" />
      </Field>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('combobox', { name: 'Filter galleries' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Add filter' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Status: Published' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Remove filter Status: Published' })).toBeDisabled();
  },
};

/** On a mobile viewport the field's default 25rem (400px) width shrinks to fit the container instead of overflowing it — here a 360px container, with a chip applied so the shrink is visible against real content. (No frame lines: on a phone they hugged the field's edges and read as a broken border.) */
export const PhoneWidth: Story = {
  render: () => (
    <div className="w-full max-w-[360px]">
      <Field>
        <Label id="mobile-filter-galleries-label">Filter galleries</Label>
        <FilterField attributes={ATTRIBUTES} defaultValue={[{ key: 'status', value: 'published' }]} aria-labelledby="mobile-filter-galleries-label" />
      </Field>
    </div>
  ),
};

type AuditRow = {
  id: string;
  created: Date;
  severity: 'critical' | 'warning' | 'info' | 'resolved';
  actor: string;
  attempts: number;
  note: string;
};

const SEVERITY_TONE: Record<AuditRow['severity'], StatusTone> = {
  critical: 'danger',
  warning: 'warning',
  info: 'info',
  resolved: 'success',
};

const AUDIT_ROWS: AuditRow[] = [
  { id: '1', created: new Date(2026, 6, 2), severity: 'critical', actor: 'alice.chen', attempts: 7, note: 'Multiple failed sign-ins' },
  { id: '2', created: new Date(2026, 6, 3), severity: 'warning', actor: 'bob.martinez', attempts: 2, note: 'Password reset requested' },
  { id: '3', created: new Date(2026, 6, 5), severity: 'info', actor: 'carla.diaz', attempts: 0, note: 'New API key issued' },
  { id: '4', created: new Date(2026, 6, 6), severity: 'critical', actor: 'daniel.oyelaran', attempts: 12, note: 'Brute force detected' },
  { id: '5', created: new Date(2026, 6, 8), severity: 'resolved', actor: 'elena.petrova', attempts: 1, note: 'MFA re-enrolled' },
  { id: '6', created: new Date(2026, 6, 10), severity: 'warning', actor: 'frank.osei', attempts: 3, note: 'Unusual login location' },
  { id: '7', created: new Date(2026, 6, 12), severity: 'info', actor: 'grace.kim', attempts: 0, note: 'Role permissions updated' },
  { id: '8', created: new Date(2026, 6, 14), severity: 'critical', actor: 'hassan.ali', attempts: 9, note: 'Account locked after repeated failures' },
  { id: '9', created: new Date(2026, 6, 15), severity: 'resolved', actor: 'irina.volkov', attempts: 1, note: 'Session revoked' },
  { id: '10', created: new Date(2026, 6, 18), severity: 'warning', actor: 'james.okafor', attempts: 4, note: 'New device registered' },
  { id: '11', created: new Date(2026, 6, 20), severity: 'info', actor: 'karolina.nowak', attempts: 0, note: 'Export requested' },
  { id: '12', created: new Date(2026, 6, 22), severity: 'critical', actor: 'liam.oconnor', attempts: 15, note: 'Credential stuffing attempt' },
];

const AUDIT_ATTRIBUTES: FilterAttribute[] = [
  { key: 'created', label: 'Created', type: 'date', range: true },
  {
    key: 'severity',
    label: 'Severity',
    type: 'select',
    multiple: true,
    searchable: false,
    options: [
      { value: 'critical', label: 'Critical', tone: 'danger' },
      { value: 'warning', label: 'Warning', tone: 'warning' },
      { value: 'info', label: 'Info', tone: 'info' },
      { value: 'resolved', label: 'Resolved', tone: 'success' },
    ],
  },
  {
    key: 'actor',
    label: 'Actor',
    type: 'select',
    multiple: true,
    options: AUDIT_ROWS.map((r) => ({ value: r.actor, label: r.actor })),
  },
  { key: 'attempts', label: 'Failed attempts', type: 'number' },
];

// Values per filter key: chips on the same key are OR-ed, different keys AND-ed.
function groupByKey(filters: AppliedFilter[]): Record<string, string[]> {
  const groups: Record<string, string[]> = {};
  filters.forEach(({ key, value }) => {
    (groups[key] ||= []).push(value);
  });
  return groups;
}

function matchesFilters(row: AuditRow, filters: AppliedFilter[]): boolean {
  return Object.entries(groupByKey(filters)).every(([key, values]) => {
    const last = values[values.length - 1];
    switch (key) {
      case FILTER_FIELD_SEARCH_KEY: {
        const text = (row.actor + ' ' + row.note).toLowerCase();
        return values.some((q) => text.includes(q.toLowerCase()));
      }
      case 'severity':
        return values.includes(row.severity);
      case 'actor':
        return values.includes(row.actor);
      case 'created': {
        // Date chips replace each other, so only the newest range counts.
        const range = parseFilterDate(last);
        return !range || (row.created >= range.from && row.created <= range.to);
      }
      case 'attempts': {
        const { min, max } = parseFilterNumber(last);
        return (min == null || row.attempts >= min) && (max == null || row.attempts <= max);
      }
      default:
        return true;
    }
  });
}

function LiveListDemo() {
  const [applied, setApplied] = useState<AppliedFilter[]>([]);
  const [query, setQuery] = useState('');
  const rows = AUDIT_ROWS.filter((row) => matchesFilters(row, applied));
  return (
    <div className="flex w-full max-w-[700px] flex-col gap-3">
      <Field>
        <Label id="mobile-filter-audit-log-2-label">Filter audit log</Label>
        <FilterField attributes={AUDIT_ATTRIBUTES} value={applied} onValueChange={setApplied} query={query} onQueryChange={setQuery} aria-labelledby="mobile-filter-audit-log-2-label" />
      </Field>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Created</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Actor</TableHead>
            <TableHead className="text-right tabular-nums">Attempts</TableHead>
            <TableHead>Note</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-[var(--color-text-text-subtler)]">
                No events match these filters.
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell label="Created" className="whitespace-nowrap">{row.created.toLocaleDateString(undefined, { dateStyle: 'medium' })}</TableCell>
                <TableCell label="Severity">
                  <span className="inline-flex items-center gap-1">
                    <StatusDot tone={SEVERITY_TONE[row.severity]} aria-hidden="true" />
                    {row.severity}
                  </span>
                </TableCell>
                <TableCell label={false} className="max-sm:order-first">{row.actor}</TableCell>
                <TableCell label="Attempts" className="text-right tabular-nums max-sm:text-start">{row.attempts}</TableCell>
                <TableCell label="Note" className="text-[var(--color-text-text-subtler)]">{row.note}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <p className="font-body text-body-xs text-[var(--color-text-text-subtler)]">
        {rows.length} of {AUDIT_ROWS.length} events shown.
      </p>
    </div>
  );
}

/** Driving a real list: applied filters wire straight into a client-side match over a sample audit log, so the effect of each chip — and of combining several — is visible immediately. */
export const FiltersAsYouType: Story = {
  render: () => <LiveListDemo />,
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Filter galleries' });
    await expect(input).toHaveAttribute('aria-expanded', 'false');

    // An applied chip opens its editor — it is a button, not a toggle.
    const chip = canvas.getByRole('button', { name: 'Status: Published' });
    await expect(chip).not.toHaveAttribute('aria-pressed');

    // Step one: the input drives the attribute list via activedescendant.
    await userEvent.click(input);
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await expect(body().getByRole('listbox', { name: 'Filter by…' })).toBeInTheDocument();
    // Nothing is announced as active until the arrow keys move the highlight:
    // pointing at a row on open sent VoiceOver into the list, taking focus.
    await expect(input).not.toHaveAttribute('aria-activedescendant');
    // Empty query: the disabled "Search for" row is skipped.
    await userEvent.keyboard('{ArrowUp}');
    await expect(activeRowText(input)).toBe('Name');
    await userEvent.keyboard('{ArrowDown}');
    await expect(activeRowText(input)).toBe('Status');

    // Step two for a multi-select: picking keeps the editor open.
    await userEvent.keyboard('{Enter}');
    await userEvent.click(await body().findByRole('option', { name: /Expired/ }));
    await expect(canvas.getByRole('button', { name: 'Status: Expired' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitClosed();

    // Typed text becomes a search chip from the highlighted "Search for" row.
    await userEvent.click(input);
    await userEvent.type(input, 'wedding');
    await expect(input).not.toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Remove search "wedding"' })).toBeInTheDocument();
    await expect(input).toHaveValue('');

    // Backspace in the empty input removes the last chip.
    await userEvent.keyboard('{Backspace}');
    await expect(canvas.queryByRole('button', { name: 'Remove search "wedding"' })).toBeNull();
    await expect(canvas.getByText('2 filters applied')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitClosed();
  },
};

// Temporary diagnostic story (2026-12-13): with VoiceOver in Safari, typing in
// the field stops after the first letter. This logs every focus move, key and
// value change on screen so one hand check shows where focus goes. The log is
// aria-hidden so VoiceOver doesn't read it. Remove once the defect is fixed.
function FocusLog() {
  const [lines, setLines] = useState<string[]>([]);
  const t0 = useState(() => performance.now())[0];
  const describe = (el: Element | null) => {
    if (!el) return '(nothing)';
    if (el === document.body) return 'BODY';
    const role = el.getAttribute('role');
    const name = el.getAttribute('aria-label') ?? el.getAttribute('placeholder') ?? el.textContent?.trim().slice(0, 24) ?? '';
    const inPopover = el.closest('[data-radix-popper-content-wrapper]') ? ' [in popover]' : '';
    return `${el.tagName.toLowerCase()}${role ? `[role=${role}]` : ''} "${name}"${inPopover}`;
  };
  // Lines are buffered and drawn from a timer, never with setState inside an
  // event: a re-render between the browser inserting a letter and React's
  // onChange put the controlled input back to its old value, so the first
  // version of this log itself stopped typing.
  const buffer = useRef<string[]>([]);
  useEffect(() => {
    const id = setInterval(() => setLines([...buffer.current]), 300);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const add = (s: string) => {
      buffer.current = [...buffer.current, `${((performance.now() - t0) / 1000).toFixed(2)}s  ${s}`].slice(-60);
    };
    const on: [EventTarget, string, (e: Event) => void][] = [
      [document, 'focusin', (e) => add(`FOCUS → ${describe(e.target as Element)}`)],
      [document, 'focusout', (e) => add(`blur ← ${describe(e.target as Element)}; next: ${describe((e as FocusEvent).relatedTarget as Element | null)}`)],
      [document, 'keydown', (e) => add(`key "${(e as KeyboardEvent).key}" on ${describe(document.activeElement)}`)],
      [window, 'keydown', (e) => { if (e.defaultPrevented) add(`  keydown "${(e as KeyboardEvent).key}" PREVENTED by page JS`); }],
      [document, 'beforeinput', (e) => add(`beforeinput ${(e as InputEvent).inputType} data="${(e as InputEvent).data ?? ''}" trusted=${e.isTrusted}`)],
      [document, 'input', (e) => {
        const el = e.target as HTMLInputElement;
        add(`input ${(e as InputEvent).inputType} value = "${el.value}"`);
        // Read again after React has handled the event: a controlled input whose
        // onChange didn't run is put back to its old value here.
        setTimeout(() => add(`  value 50ms later = "${el.value}"`), 50);
      }],
      [document, 'selectionchange', () => {
        const el = document.activeElement as HTMLInputElement | null;
        if (el?.tagName === 'INPUT') add(`  selection ${el.selectionStart}–${el.selectionEnd} of "${el.value}"`);
      }],
      [window, 'blur', () => add('WINDOW lost focus')],
      [window, 'focus', () => add('window got focus')],
    ];
    for (const [t, type, fn] of on) t.addEventListener(type, fn, true);
    return () => {
      for (const [t, type, fn] of on) t.removeEventListener(type, fn, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once
  }, []);
  return (
    <div className="flex w-full max-w-[1000px] gap-6">
      <div className="w-full max-w-[420px] shrink-0">
        <Field>
          <Label id="log-filter-label">Filter galleries</Label>
          <FilterField attributes={ATTRIBUTES} aria-labelledby="log-filter-label" onQueryChange={(q) => buffer.current.push(`  onQueryChange "${q}"`)} />
        </Field>
      </div>
      <ol aria-hidden="true" className="font-mono text-body-s leading-snug text-[var(--color-text-text)]">
        {lines.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>
    </div>
  );
}

/** Diagnostic, temporary: logs where focus goes while typing (for the VoiceOver check). */
export const DebugFocusLog: Story = {
  tags: ['!autodocs', '!test'],
  render: () => <FocusLog />,
};

// Temporary diagnostic (2026-12-13): with VoiceOver in Safari the caret jumps to
// the start once the list opens and later letters aren't inserted. Each field
// below drops one suspect from the markup (by watching its DOM), so one hand
// check shows which one VoiceOver reacts to. Remove once fixed.
// While any Radix popover is open, Radix inserts two focusable, nameless
// spans (focus guards, tabindex=0, no aria-hidden) at the start and end of
// <body>. They were present in every variant of the first check — which is
// why removing ARIA attributes changed nothing — and Мария's log showed Tab
// landing on an empty span. F disarms them; G additionally hides the list.
const neutralizeGuards = () => {
  for (const g of document.querySelectorAll<HTMLElement>('[data-radix-focus-guard]')) {
    if (g.tabIndex !== -1) g.tabIndex = -1;
    if (g.getAttribute('aria-hidden') !== 'true') g.setAttribute('aria-hidden', 'true');
  }
};
const VARIANTS: { id: string; label: string; strip: (root: HTMLElement) => void }[] = [
  { id: 'a', label: 'A: as is', strip: () => {} },
  { id: 'f', label: 'F: focus guards disarmed', strip: neutralizeGuards },
  {
    id: 'g',
    label: 'G: guards disarmed + list hidden from VoiceOver',
    strip: (root) => {
      neutralizeGuards();
      const id = root.querySelector('input')?.getAttribute('aria-controls');
      const wrapper = id ? document.getElementById(id)?.closest('[data-radix-popper-content-wrapper]') : null;
      if (wrapper && wrapper.getAttribute('aria-hidden') !== 'true') wrapper.setAttribute('aria-hidden', 'true');
    },
  },
];

function VariantField({ variant }: { variant: (typeof VARIANTS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState('');
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    variant.strip(root);
    const mo = new MutationObserver(() => variant.strip(root));
    mo.observe(variant.id === 'a' ? root : document.body, { subtree: true, attributes: true, childList: true });
    return () => mo.disconnect();
  }, [variant]);
  return (
    <div ref={ref} className="w-full max-w-[420px]">
      <Field>
        <Label id={`variant-${variant.id}-label`}>{variant.label}</Label>
        <FilterField attributes={ATTRIBUTES} aria-labelledby={`variant-${variant.id}-label`} onQueryChange={setValue} />
      </Field>
      <p aria-hidden="true" className="mt-1 font-mono text-body-s text-[var(--color-text-text-subtle)]">
        typed: "{value}"
      </p>
    </div>
  );
}

/** Diagnostic, temporary: five fields, each without one suspect attribute (for the VoiceOver check). */
export const DebugVariants: Story = {
  tags: ['!autodocs', '!test'],
  render: () => (
    <div className="flex flex-col gap-6">
      {VARIANTS.map((v) => (
        <VariantField key={v.id} variant={v} />
      ))}
    </div>
  ),
};
