import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Filter } from './filter';
import { filterGuidelines } from './filter.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof Filter> = {
  title: 'Search & Filter/Filter',
  component: Filter,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "Narrows a list or table by a few facets — status, region, owner — with several values per facet and a count for each.",
      },
    },
    guidelines: filterGuidelines,
  },
  argTypes: {
    label: { control: 'text', description: 'The facet name shown on the trigger, e.g. "Status".', table: { category: 'Content' } },
    options: { control: false, description: 'Selectable filter options.', table: { category: 'Content' } },
    value: { control: false, description: 'Controlled selected value(s).', table: { category: 'State' } },
    defaultValue: { control: false, description: 'Uncontrolled initial selected value(s).', table: { category: 'State' } },
    onValueChange: { control: false, description: 'Fires with the new selection.', table: { category: 'Events' } },
    searchable: { control: 'boolean', description: 'Show a search box above the list (for facets with many options).', table: { category: 'Behavior' } },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'], description: 'Popover alignment relative to the trigger.', table: { category: 'Appearance' } },
    appearance: { control: 'inline-radio', options: ['field', 'chip'], description: 'field: field trigger, checkbox list. chip: 44px trigger, count as text, panel of options sized to fit.', table: { category: 'Appearance' } },
    selectionMode: { control: 'inline-radio', options: ['multiple', 'single'], table: { category: 'Behaviour' } },
    clearable: { control: 'boolean', table: { category: 'Behaviour' } },
    heightSize: { control: 'radio', options: ['sm', 'md', 'lg'], description: 'Trigger height (and search field, when searchable): sm 32px, body-s | md (default) 40px, body-m | lg 48px, body-m.', table: { category: 'Appearance' } },
    disabled: { control: 'boolean', description: 'Disables the filter trigger.', table: { category: 'State' } },
  },
};

export default meta;
type Story = StoryObj<typeof Filter>;

const body = () => within(document.body);

async function closePopover(trigger: HTMLElement) {
  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(body().queryByRole('dialog')).toBeNull());
  await waitFor(() => expect(trigger).toHaveFocus());
}

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active', count: 24 },
  { value: 'suspended', label: 'Suspended', count: 3 },
  { value: 'pending', label: 'Pending', count: 7 },
];

/** A facet with nothing selected: the trigger shows only its label, and each option in the popover carries a count. */
export const Default: Story = {
  render: () => <Filter label="Status" options={STATUS_OPTIONS} />,
};

/** `defaultValue` pre-selects options; the trigger shows a count badge and reads as “Status, 1 selected”. */
export const Preselected: Story = {
  name: 'Preselected',
  render: () => <Filter label="Status" options={STATUS_OPTIONS} defaultValue={['active']} />,
  play: testOnly(async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Status, 1 selected' });
    // Keyboard: Space toggles the focused checkbox.
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const group = await body().findByRole('group', { name: 'Status' });
    const suspended = within(group).getByRole('checkbox', { name: /Suspended/ });
    suspended.focus();
    await userEvent.keyboard(' ');
    await expect(suspended).toBeChecked();
    await expect(trigger).toHaveAttribute('aria-label', 'Status, 2 selected');
    await closePopover(trigger);
    // Closed: the full computed name, on every viewport.
    await expect(trigger).toHaveAccessibleName('Status, 2 selected');
  }),
};

/** `searchable` adds a search box above the options, for facets with many values such as owners. */
export const SearchInMenu: Story = {
  render: () => (
    <Filter
      label="Owner"
      searchable
      options={[
        { value: 'jane', label: 'Jane Doe' },
        { value: 'john', label: 'John Smith' },
        { value: 'alex', label: 'Alex Chen' },
        { value: 'maria', label: 'Maria Garcia' },
      ]}
    />
  ),
  play: testOnly(async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Owner' });
    await userEvent.click(trigger);
    const search = await body().findByRole('textbox', { name: 'Search Owner' });
    const group = body().getByRole('group', { name: 'Owner' });

    await userEvent.type(search, 'ma');
    await expect(within(group).getAllByRole('checkbox')).toHaveLength(1);
    await expect(within(group).getByRole('checkbox', { name: 'Maria Garcia' })).toBeInTheDocument();

    await userEvent.clear(search);
    await userEvent.type(search, 'zzz');
    await expect(within(group).getByText('No options')).toBeInTheDocument();

    await userEvent.clear(search);
    await expect(within(group).getAllByRole('checkbox')).toHaveLength(4);
    await closePopover(trigger);
  }),
};

/** Several filters in a row, one per facet, each keeping its own selection. */
/**
 * `appearance="chip"` (FUME T5.6): a 44px trigger next to choice chips, the count as
 * text ("Scent · 1"). The panel fits its options — up to 3 a row, 4 as 2 × 2 — with
 * 12px inset and 8px gaps; options have a weak border inside the panel. `clearable={false}`
 * when a Reset sits next to the filters.
 */
export const ChipAppearance: Story = {
  name: 'Chip appearance',
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Filter appearance="chip" clearable={false} label="Scent" options={[{ value: 'wood', label: 'Woody', count: 6 }, { value: 'fresh', label: 'Fresh', count: 4 }, { value: 'smoke', label: 'Smoky', count: 3 }]} />
      <Filter appearance="chip" clearable={false} label="Size" defaultValue={['m']} options={[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }, { value: 'xl', label: 'XL' }]} />
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const c = within(canvasElement);
    const scent = c.getByRole('button', { name: 'Scent' });
    await expect(scent.getBoundingClientRect().height).toBe(44);
    await expect(c.getByRole('button', { name: /Size/ })).toHaveTextContent('Size · 1');
    await userEvent.click(scent);
    const body = within(canvasElement.ownerDocument.body);
    const chip = await body.findByRole('button', { name: 'Woody (6)' });
    await userEvent.click(chip);
    await waitFor(() => expect(chip).toHaveAttribute('aria-pressed', 'true'));
    await expect(body.queryByText(/Clear/)).toBeNull();
    await userEvent.keyboard('{Escape}');
    // Four options: 2 × 2.
    await userEvent.click(c.getByRole('button', { name: /Size/ }));
    const s = await body.findByRole('button', { name: 'S' });
    const m = body.getByRole('button', { name: 'M' });
    const l = body.getByRole('button', { name: 'L' });
    const xl = body.getByRole('button', { name: 'XL' });
    const r = (el: HTMLElement) => el.getBoundingClientRect();
    await expect(Math.round(r(l).left)).toBe(Math.round(r(s).left));
    await expect(Math.round(r(xl).left)).toBe(Math.round(r(m).left));
    await expect(r(l).top).toBeGreaterThan(r(s).top);
    await expect(Math.round(r(s).width)).toBe(Math.round(r(xl).width));
  }),
};

/** `selectionMode="single"`: a sort order that looks like the filters — one choice, the trigger shows it, picking closes the panel. */
export const ChipSingle: Story = {
  name: 'Chip appearance, single (sort)',
  render: () => (
    <Filter appearance="chip" selectionMode="single" label="Sort" defaultValue={['rec']} options={[{ value: 'rec', label: 'Recommended' }, { value: 'new', label: 'Newest' }, { value: 'price', label: 'Price' }]} />
  ),
  play: testOnly(async ({ canvasElement }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole('button', { name: 'Sort, Recommended' });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const group = await body.findByRole('radiogroup', { name: 'Sort' });
    const current = within(group).getByRole('radio', { name: 'Recommended' });
    await expect(current).toHaveAttribute('aria-checked', 'true');
    await waitFor(() => expect(current).toHaveAttribute('tabindex', '0'));
    current.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(within(group).getByRole('radio', { name: 'Newest' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(c.getByRole('button', { name: 'Sort, Newest' })).toBeInTheDocument());
  }),
};

export const FacetRow: Story = {
  name: 'Facet row',
  render: () => (
    <div className="flex gap-2">
      <Filter label="Status" options={STATUS_OPTIONS} />
      <Filter label="Type" options={[{ value: 'shared', label: 'Shared' }, { value: 'vps', label: 'VPS' }, { value: 'dedicated', label: 'Dedicated' }]} />
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole('button', { name: 'Status' });
    const type = canvas.getByRole('button', { name: 'Type' });

    // Facets keep independent selections.
    await userEvent.click(type);
    await userEvent.click(within(await body().findByRole('group', { name: 'Type' })).getByRole('checkbox', { name: 'VPS' }));
    await closePopover(type);
    await expect(type).toHaveAccessibleName('Type, 1 selected');
    await expect(status).toHaveAccessibleName('Status');
  }),
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Status' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    const group = await body().findByRole('group', { name: 'Status' });
    await userEvent.click(within(group).getByRole('checkbox', { name: /Active/ }));
    await userEvent.click(within(group).getByRole('checkbox', { name: /Pending/ }));
    await expect(within(group).getByRole('checkbox', { name: /Active/ })).toBeChecked();

    // The count is read after the facet name, not before it. Checked on the
    // attribute: on a phone the sheet is modal, so the trigger behind it is
    // aria-hidden and has no computed name until the sheet closes.
    await expect(trigger).toHaveAttribute('aria-label', 'Status, 2 selected');

    // Clearing keeps focus inside the popover.
    await userEvent.click(body().getByRole('button', { name: 'Clear 2 selected' }));
    await expect(trigger).not.toHaveAttribute('aria-label');
    await expect(body().queryByRole('button', { name: /Clear/ })).toBeNull();
    await waitFor(() => expect(within(group).getByRole('checkbox', { name: /Active/ })).toHaveFocus());

    await closePopover(trigger);
  },
};
