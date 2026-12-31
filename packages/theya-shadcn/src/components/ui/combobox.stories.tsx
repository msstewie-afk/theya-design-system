import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Combobox, type ComboboxProps } from './combobox';
import { comboboxGuidelines } from './combobox.guidelines';
import { testOnly } from '../../lib/test-only';
import { Field } from './field';
import { Label } from './label';

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   A searchable picker on the Theya Popover: type to filter, pick one value,
//   or collect several as chips with `multiple` — one line high, the rest
//   folded into a "+N" chip. Not included yet: animated chip changes.
const meta: Meta<typeof Combobox> = {
  title: 'Selection/Combobox',
  tags: ['autodocs'],
  parameters: {
    guidelines: comboboxGuidelines,
    docs: {
      description: {
        component:
          "Picks from a long list people search rather than scroll — studios, people, client portals. One value, or several shown as chips.",
      },
    },
  },
  // Explicit argTypes because the props type is a discriminated union
  // (ComboboxSingleProps | ComboboxMultipleProps) — Storybook's automatic
  // react-docgen table inference is weak on unions like this, so without
  // this the Docs page's props table came out far sparser than a plain
  // interface would produce.
  argTypes: {
    options: { control: false, description: 'Selectable options ({ value, label, keywords?, disabled? }).', table: { category: 'Content' } },
    multiple: { control: 'boolean', description: 'Multi-select with chips instead of a single value.', table: { category: 'Behavior' } },
    value: { control: false, description: 'Controlled value — a string for single mode, a string[] for multiple.', table: { category: 'State' } },
    defaultValue: { control: false, description: 'Uncontrolled initial value.', table: { category: 'State' } },
    onValueChange: { control: false, description: 'Fires with the new value on selection change.', table: { category: 'Events' } },
    placeholder: { control: 'text', description: 'Placeholder text shown when nothing is selected.', table: { category: 'Content' } },
    emptyMessage: { control: 'text', description: 'Shown when no options match the query.', table: { category: 'Content' } },
    loadingMessage: { control: 'text', description: 'Shown in the dropdown while loading is true.', table: { category: 'Content' } },
    createOptionLabel: { control: false, description: 'Label for the create-option row in multiple mode. Defaults to Create "{query}".', table: { category: 'Content' } },
    createOptionIcon: { control: false, description: 'Icon shown on the create-option row.', table: { category: 'Content' } },
    clearLabel: { control: 'text', description: 'Accessible label for the clear button.', table: { category: 'Content' } },
    chevronLabel: { control: 'text', description: 'Accessible label for the chevron button that opens the list.', table: { category: 'Content' } },
    heightSize: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: "Matches TextField's own heightSize: m (default) 40px, body-m | s 32px, body-s | lg 48px, body-m, 44px rows that wrap. Dropdown text size follows it too.",
      table: { category: 'Appearance' },
    },
    allowCreate: { control: 'boolean', description: 'Allow the current input to be committed even if it matches no option.', table: { category: 'Behavior' } },
    createOnDelimiter: { control: 'boolean', description: 'In multiple mode, commit the current input as a chip when space or comma is typed.', table: { category: 'Behavior' } },
    showClear: { control: 'boolean', description: 'Shows the clear button when a value is selected.', table: { category: 'Behavior' } },
    showChevron: { control: 'boolean', description: 'Shows the chevron button that opens the list.', table: { category: 'Behavior' } },
    loading: { control: 'boolean', description: 'Shows loadingMessage in the dropdown instead of options.', table: { category: 'State' } },
    disabled: { control: 'boolean', description: 'Disables the combobox.', table: { category: 'State' } },
    readOnly: {
      control: 'boolean',
      description: 'Presentation-only: muted fill, no hover, no chevron/clear/chip-remove. Chips always wrap.',
      table: { category: 'State' },
    },
    renderOption: { control: false, description: 'Custom renderer for a dropdown option.', table: { category: 'Advanced' } },
    renderChip: { control: false, description: 'Custom renderer for a selected chip in multiple mode.', table: { category: 'Advanced' } },
    filter: { control: false, description: 'Custom match function, overriding the default local keyword match.', table: { category: 'Advanced' } },
    className: { control: false, description: 'Class on the root trigger element.', table: { category: 'Advanced' } },
    contentClassName: { control: false, description: 'Class on the dropdown content.', table: { category: 'Advanced' } },
  },
};

export default meta;
type Story = StoryObj<typeof Combobox>;

const FRAMEWORKS = [
  { value: 'next', label: 'Next.js' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
  { value: 'vite', label: 'Vite' },
  { value: 'sveltekit', label: 'SvelteKit' },
];

function SingleDemo() {
  const [value, setValue] = useState<string>('');
  return (
    <div className="w-[240px]">
      <Field>
        <Label htmlFor="meta-framework">Framework</Label>
        <Combobox options={FRAMEWORKS} value={value} onValueChange={setValue} placeholder="Select framework…" id="meta-framework" />
      </Field>
    </div>
  );
}

/** One value: type to filter, Enter picks the highlighted option, and Escape puts back the last committed label. */
export const Single: Story = {
  render: () => <SingleDemo />,
  // Type to filter, Enter commits, Escape restores the committed label.
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const input = canvas.getByRole('combobox', { name: 'Framework' });

    await userEvent.click(input);
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await userEvent.type(input, 'rem');

    const listbox = await body.findByRole('listbox');
    const options = within(listbox).getAllByRole('option');
    await expect(options).toHaveLength(1);
    await expect(options[0]).toHaveTextContent('Remix');
    // The highlighted option is exposed to assistive tech, not just painted.
    await expect(input).toHaveAttribute('aria-activedescendant', options[0].id);

    await userEvent.keyboard('{Enter}');
    await expect(input).toHaveValue('Remix');
    await expect(input).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(input);
    await userEvent.type(input, 'zzz');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(input).toHaveValue('Remix'));
  }),
};

function KeyboardDemo() {
  const [value, setValue] = useState<string>('');
  return (
    <div className="w-[240px]">
      <Field>
        <Label htmlFor="single-framework">Framework</Label>
        <Combobox
          options={[
            { value: 'next', label: 'Next.js' },
            { value: 'remix', label: 'Remix', disabled: true },
            { value: 'astro', label: 'Astro' },
          ]}
          value={value}
          onValueChange={setValue}
          placeholder="Select framework…"
          id="single-framework"
        />
      </Field>
    </div>
  );
}

/**
 * Keyboard check: the highlighted option is announced through
 * aria-activedescendant, and Enter on a disabled option does nothing.
 */
export const KeyboardNavigation: Story = {
  name: 'Test: keyboard navigation',
  render: () => <KeyboardDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const input = canvas.getByRole('combobox', { name: 'Framework' });

    await userEvent.click(input);
    const listbox = await body.findByRole('listbox');
    const [next, remix, astro] = within(listbox).getAllByRole('option');
    await expect(input).toHaveAttribute('aria-activedescendant', next.id);

    await userEvent.keyboard('{ArrowDown}');
    await expect(input).toHaveAttribute('aria-activedescendant', remix.id);
    await expect(remix).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(input).toHaveValue('');
    await expect(input).toHaveAttribute('aria-expanded', 'true');

    await userEvent.keyboard('{ArrowDown}');
    await expect(input).toHaveAttribute('aria-activedescendant', astro.id);
    await userEvent.keyboard('{Enter}');
    await expect(input).toHaveValue('Astro');
  },
};

/** `heightSize="md"` (default) and `heightSize="sm"` — the same heights as TextField, so a combobox lines up with the inputs beside it. */
export const HeightSizes: Story = {
  name: 'Height sizes (m / s)',
  render: () => (
    <div className="flex flex-col gap-4 w-[240px]">
      <Field>
        <Label htmlFor="heightsizes-framework">Framework</Label>
        <Combobox options={FRAMEWORKS} placeholder="Select framework… (m, default)" heightSize="md" id="heightsizes-framework" />
      </Field>
      <Field>
        <Label htmlFor="heightsizes-framework-2">Framework</Label>
        <Combobox options={FRAMEWORKS} placeholder="Select framework… (s)" heightSize="sm" id="heightsizes-framework-2" />
      </Field>
    </div>
  ),
};

const CITIES = [
  { value: 'sofia', label: 'София', group: 'Големи градове' },
  { value: 'plovdiv', label: 'Пловдив', group: 'Големи градове' },
  { value: 'varna', label: 'Варна', group: 'Големи градове' },
  { value: 'lozenets-1', label: 'Офис Еконт Лозенец', description: 'ул. „Златен рог" 22, 1164 София', group: 'Близо до 1164, Лозенец' },
  { value: 'lozenets-2', label: 'Офис Еконт Хиподрума — Гоце Делчев и бул. „България"', description: 'бул. „България" 81, 1404 София', group: 'Близо до 1164, Лозенец' },
];

/**
 * `heightSize="lg"` for a checkout (FUME T5.6): 48px like TextField lg, rows from
 * 44px, group headings, an address as a second line, long names wrap at the field's
 * width, and an action at the end of the list reached with the arrow keys.
 */
export const CheckoutLg: Story = {
  name: 'lg with groups and an action',
  render: function Render() {
    const [picked, setPicked] = useState('');
    const [map, setMap] = useState(false);
    return (
      <div className="flex w-[224px] flex-col gap-2">
        <Field>
          <Label htmlFor="checkout-city">Град или офис</Label>
          <Combobox
            id="checkout-city"
            heightSize="lg"
            options={CITIES}
            value={picked}
            onValueChange={setPicked}
            placeholder="Търсене"
            footerAction={{ label: 'Избери на картата', onSelect: () => setMap(true) }}
          />
        </Field>
        {map && <p className="font-body text-body-s text-[var(--color-text-text-subtle)]">Map opened</p>}
      </div>
    );
  },
  play: testOnly(async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox');
    await expect(input.closest('[data-slot=combobox]')!.getBoundingClientRect().height).toBe(48);
    await userEvent.click(input);
    const body = within(canvasElement.ownerDocument.body);
    const listbox = await body.findByRole('listbox');
    await expect(within(listbox).getByRole('group', { name: 'Големи градове' })).toBeInTheDocument();
    const row = within(listbox).getByRole('option', { name: 'София' });
    await expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await expect(listbox.closest('[data-slot=popover-content]')?.getBoundingClientRect().width ?? 224).toBe(224);
    await userEvent.keyboard('{ArrowUp}');
    for (let i = 0; i < 5; i++) await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(within(canvasElement).getByText('Map opened')).toBeInTheDocument());
  }),
};

function SingleAllowCreateDemo() {
  const [value, setValue] = useState('');
  return (
    <div className="w-[240px]">
      <Field>
        <Label htmlFor="heightsizes-framework-3">Framework</Label>
        <Combobox
          options={FRAMEWORKS}
          value={value}
          onValueChange={setValue}
          allowCreate
          placeholder="Select or type…"
          id="heightsizes-framework-3"
        />
      </Field>
      <p className="font-mono text-body-xs text-[var(--color-text-text-subtler)] mt-1">value: "{value}"</p>
    </div>
  );
}

/** `allowCreate`: whatever is typed becomes the value even when no option matches — for free-form entries with suggestions. */
export const SingleAllowCreate: Story = {
  name: 'Single — allowCreate',
  render: () => <SingleAllowCreateDemo />,
};

function MultipleDemo() {
  const [value, setValue] = useState<string[]>(['next']);
  return (
    <div className="w-[280px]">
      <Field>
        <Label htmlFor="singleallowcreate-frameworks">Frameworks</Label>
        <Combobox
          options={FRAMEWORKS}
          multiple
          value={value}
          onValueChange={setValue}
          placeholder="Select frameworks…"
          id="singleallowcreate-frameworks"
        />
      </Field>
    </div>
  );
}

/** `multiple`: each pick becomes a chip, and Backspace in an empty field removes the last one. */
export const Multiple: Story = {
  render: () => <MultipleDemo />,
  // Enter adds a chip, Backspace on an empty query removes the last one.
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Frameworks' });
    await expect(canvas.getByRole('button', { name: 'Remove Next.js' })).toBeInTheDocument();

    await userEvent.click(input);
    await userEvent.type(input, 'ast');
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByRole('button', { name: 'Remove Astro' })).toBeInTheDocument();
    await expect(input).toHaveValue('');

    await userEvent.keyboard('{Backspace}');
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Remove Astro' })).toBeNull());
    await expect(canvas.getByRole('button', { name: 'Remove Next.js' })).toBeInTheDocument();
  }),
};

const REGIONS = [
  { value: 'eu-ie', label: 'EU (Ireland)' },
  { value: 'eu-de', label: 'EU (Frankfurt)' },
  { value: 'us-east', label: 'US East (Virginia)' },
  { value: 'us-west', label: 'US West (Oregon)' },
  { value: 'ap-tokyo', label: 'Asia Pacific (Tokyo)' },
  { value: 'ap-sydney', label: 'Asia Pacific (Sydney)' },
  { value: 'sa-sp', label: 'South America (São Paulo)' },
  { value: 'ca', label: 'Canada (Central)' },
];

function OneLineDemo({ width, heightSize }: { width: number; heightSize?: 'md' | 'sm' }) {
  const [value, setValue] = useState<string[]>(['eu-ie', 'eu-de', 'us-east', 'us-west', 'ap-tokyo']);
  const id = `one-line-${width}-${heightSize ?? 'md'}`;
  return (
    <div style={{ width }}>
      <Field>
        <Label htmlFor={id}>Regions</Label>
        <Combobox options={REGIONS} multiple value={value} onValueChange={setValue} heightSize={heightSize} showClear id={id} />
      </Field>
    </div>
  );
}

/**
 * The field stays one line high: the chips that fit, then "+N" for the rest
 * (hover it for the list; screen readers hear "3 more: …"). A narrow field
 * still shows one chip, truncated. In the open list the selected options
 * stay in place, tinted, and a click on the row deselects.
 */
export const MultipleOneLine: Story = {
  name: 'Multiple — one line, +N',
  render: () => (
    <div className="flex flex-col gap-6">
      <OneLineDemo width={320} />
      <OneLineDemo width={320} heightSize="sm" />
      <OneLineDemo width={180} />
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [input, , narrow] = canvas.getAllByRole('combobox', { name: 'Regions' });
    const field = input.parentElement as HTMLElement;
    // One line: the field keeps its control height.
    await waitFor(() => expect(field.getBoundingClientRect().height).toBe(40));
    const more = await within(field).findByText(/^\d+ more: /);
    await expect(more.textContent).toMatch(/US West \(Oregon\)/);
    await expect(within(field).queryByRole('button', { name: 'Remove Asia Pacific (Tokyo)' })).toBeNull();

    // The narrow field still shows one (truncated) chip.
    const narrowField = narrow.parentElement as HTMLElement;
    await waitFor(() => expect(within(narrowField).getAllByRole('button', { name: /^Remove / })).toHaveLength(1));
    await expect(narrowField.getBoundingClientRect().height).toBe(40);

    // The list keeps selected options, marked; a click deselects.
    await userEvent.click(input);
    const tokyo = await within(document.body).findByRole('option', { name: 'Asia Pacific (Tokyo)' });
    await expect(tokyo).toHaveAttribute('aria-selected', 'true');
    await expect(within(document.body).getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    await userEvent.click(tokyo);
    await waitFor(() => expect(tokyo).toHaveAttribute('aria-selected', 'false'));

    // Backspace in an empty query removes the last value, hidden or not.
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => expect(within(field).getByText(/^\d+ more: /).textContent).not.toMatch(/US West/));
    await userEvent.keyboard('{Escape}');
  }),
};

function MultipleAllowCreateDemo() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <div className="w-[280px]">
      <Field>
        <Label htmlFor="multiple-frameworks">Frameworks</Label>
        <Combobox
          options={FRAMEWORKS}
          multiple
          value={value}
          onValueChange={setValue}
          allowCreate
          createOnDelimiter
          placeholder="Select or type new…"
          id="multiple-frameworks"
        />
      </Field>
    </div>
  );
}

/** `allowCreate` with `createOnDelimiter`: a Create row commits new entries, and typing a space or comma turns the current text into a chip — handy for tags. */
export const MultipleAllowCreate: Story = {
  name: 'Multiple — allowCreate + delimiter',
  render: () => <MultipleAllowCreateDemo />,
};

/** `showClear`: a clear button appears once a value is selected, so the choice can be reset in one click. */
export const WithClear: Story = {
  name: 'With clear button',
  render: () => (
    <div className="w-[240px]">
      <Field>
        <Label htmlFor="withclear-framework">Framework</Label>
        <Combobox options={FRAMEWORKS} defaultValue="next" showClear placeholder="Select framework…" id="withclear-framework" />
      </Field>
    </div>
  ),
};

/** `loading`: the dropdown shows a loading message instead of options while results are fetched. */
export const Loading: Story = {
  render: () => (
    <div className="w-[240px]">
      <Field>
        <Label htmlFor="loading-framework">Framework</Label>
        <Combobox options={FRAMEWORKS} loading placeholder="Select framework…" id="loading-framework" />
      </Field>
    </div>
  ),
};

/** `readOnly`: chips stay readable on a muted fill, with no dropdown, clear or remove controls. */
export const ReadOnly: Story = {
  name: 'Read-only',
  render: () => (
    <div className="w-[280px]">
      <Field>
        <Label htmlFor="readonly-frameworks">Frameworks</Label>
        <Combobox options={FRAMEWORKS} multiple value={['next', 'astro']} readOnly id="readonly-frameworks" />
      </Field>
    </div>
  ),
};

/** `disabled`: the field is muted and can't be focused or opened. */
export const Disabled: Story = {
  render: () => (
    <div className="w-[240px]">
      <Field>
        <Label htmlFor="disabled-framework">Framework</Label>
        <Combobox options={FRAMEWORKS} disabled placeholder="Select framework…" id="disabled-framework" />
      </Field>
    </div>
  ),
};

const TEAMS = [
  { value: 'design', label: 'Design' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'research', label: 'Research' },
];

type PlaygroundArgs = Pick<ComboboxProps, 'heightSize' | 'multiple' | 'disabled' | 'placeholder' | 'aria-label'> & {
  /** Story-only: start with a value picked (one, or two chips in multiple mode). */
  filled?: boolean;
};

/** Driven by the Controls: height, single or multiple, and empty or filled (a clear button shows once there is a value). */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: { heightSize: 'md', multiple: false, filled: false, placeholder: 'Search…', 'aria-label': 'Team' },
  argTypes: { filled: { control: 'boolean', description: 'Story-only: start with a value picked.' } },
  // `key` remounts the field when `filled` or `multiple` changes, so the new
  // defaultValue takes effect.
  // The visible label says what goes in the field (WCAG 3.3.2; Мария, 2026-11-26: every example shows one).
  render: ({ filled, multiple, 'aria-label': label, ...args }) => (
    <Field>
      <Label htmlFor="playground-team">{label}</Label>
      {multiple ? (
        <Combobox key={`m-${filled}`} {...args} id="playground-team" options={TEAMS} multiple defaultValue={filled ? ['design', 'frontend'] : []} showClear />
      ) : (
        <Combobox key={`s-${filled}`} {...args} id="playground-team" options={TEAMS} defaultValue={filled ? 'design' : undefined} showClear />
      )}
    </Field>
  ),
};

const COUNTRIES = [
  { value: 'bg', label: 'Bulgaria' },
  { value: 'ge', label: 'Georgia' },
  { value: 'de', label: 'Germany' },
  { value: 'gb', label: 'United Kingdom' },
  { value: 'ba', label: 'Bosnia and Herzegovina' },
];

/**
 * `widthSize="fit"` (single mode): the field is as wide as the longest option
 * label or the placeholder, plus the field chrome. The labels sit invisibly in
 * the input's grid cell, so the width does not change as the value does.
 */
export const FitWidth: Story = {
  name: 'Fit width',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      {(['md', 'sm'] as const).map((size) => (
        <Field key={size}>
          <Label htmlFor={`fit-country-${size}`}>Country ({size})</Label>
          <Combobox options={COUNTRIES} placeholder="Country" heightSize={size} widthSize="fit" defaultValue="ba" id={`fit-country-${size}`} />
        </Field>
      ))}
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    for (const size of ['md', 'sm']) {
      const input = canvasElement.querySelector<HTMLInputElement>(`#fit-country-${size}`)!;
      await expect(input.value).toBe('Bosnia and Herzegovina');
      // The longest label fits: the input does not scroll its text.
      await expect(input.scrollWidth).toBeLessThanOrEqual(input.clientWidth);
      await expect(input.closest('[class*="w-fit"]')!.getBoundingClientRect().width).toBeLessThan(320);
    }
  }),
};

/**
 * Leaving the field with half-typed text (#203): one matching option is
 * selected ("Ger" → Germany); no match keeps the text and says to choose from
 * the list. The old value isn't silently brought back. Escape still reverts.
 */
export const LeaveWithTypedText: Story = {
  name: 'Leaving with typed text',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Field>
        <Label htmlFor="leave-country">Country</Label>
        <Combobox options={COUNTRIES} defaultValue="bg" id="leave-country" />
      </Field>
      <button type="button">Next field</button>
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('#leave-country')!;
    await expect(input.value).toBe('Bulgaria');
    // One match: selected on Tab.
    await userEvent.click(input);
    await userEvent.keyboard('Ger');
    await userEvent.tab();
    await waitFor(() => expect(input.value).toBe('Germany'));
    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    // No match: the text stays, the field is invalid and says why.
    await userEvent.click(input);
    await userEvent.keyboard('Xyz');
    await userEvent.tab();
    await waitFor(() => expect(input).toHaveAttribute('aria-invalid', 'true'));
    await expect(input.value).toBe('Xyz');
    await expect(canvasElement.textContent).toContain('Choose an option from the list');
    // Back in and out without typing: the committed value shows again.
    await userEvent.click(input);
    await userEvent.tab();
    await waitFor(() => expect(input.value).toBe('Germany'));
    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    await expect(canvasElement.textContent).not.toContain('Choose an option from the list');
    await userEvent.click(input);
    await userEvent.keyboard('Xyz');
    await userEvent.tab();
    await waitFor(() => expect(input).toHaveAttribute('aria-invalid', 'true'));
    // Picking an option clears the message.
    await userEvent.click(input);
    await userEvent.clear(input);
    await userEvent.keyboard('Geo{Enter}');
    await waitFor(() => expect(input.value).toBe('Georgia'));
    await expect(canvasElement.textContent).not.toContain('Choose an option from the list');
  }),
};
