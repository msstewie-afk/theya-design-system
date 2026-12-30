import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline } from 'iconoir-react';
import { ToggleGroup, ToggleGroupItem } from './toggle-group';
import { Chip } from './chip';
import { toggleGroupGuidelines } from './toggle-group.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof ToggleGroup> = {
  title: 'Actions/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "A row of 2–5 buttons for switching a view or a filter, all options visible: Grid / List, All / Unread. One at a time, or several with `type=\"multiple\"`.",
      },
    },
    guidelines: toggleGroupGuidelines,
  },
  argTypes: {
    appearance: { control: 'radio', options: ['tonal', 'outlined', 'ghost'], description: 'Flows to every item via context. Default ghost.' },
    size: { control: 'radio', options: ['sm', 'md', 'lg'], description: 'Flows to every item via context.' },
    type: { control: 'inline-radio', options: ['single', 'multiple'], description: 'Single or multiple selection.' },
    value: { control: false, description: 'Controlled value(s) — a string for type="single", an array for type="multiple".' },
    defaultValue: { control: false, description: 'Uncontrolled initial value(s).' },
    onValueChange: { control: false, description: 'Fires with the new value(s) on selection change.' },
    disabled: { control: 'boolean', description: 'Disables every item in the group.' },
  },
};

export default meta;
type Story = StoryObj<typeof ToggleGroup>;

/** `appearance="outlined"` with `type="single"`: one alignment is on at a time, and arrow keys move between the items. */
export const Outline: Story = {
  render: () => (
    <ToggleGroup type="single" defaultValue="left" appearance="outlined" aria-label="Text alignment">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const group = within(within(canvasElement).getByRole('radiogroup', { name: 'Text alignment' }));
    // type="single": Radix renders a radiogroup of radios, one checked at a time.
    const left = group.getByRole('radio', { name: 'Align left' });
    const center = group.getByRole('radio', { name: 'Align center' });
    await expect(left).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(center);
    await expect(center).toHaveAttribute('aria-checked', 'true');
    await expect(left).toHaveAttribute('aria-checked', 'false');
    // Roving focus: one tab stop, arrows move between items.
    await expect(center).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(group.getByRole('radio', { name: 'Align right' })).toHaveFocus();
  }),
};

/** `appearance="tonal"` with `type="multiple"`: each style toggles on and off on its own. */
export const Tonal: Story = {
  render: () => (
    <ToggleGroup type="multiple" appearance="tonal" aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const group = within(within(canvasElement).getByRole('toolbar', { name: 'Text style' }));
    // type="multiple": Radix renders a toolbar of independent pressed buttons.
    const bold = group.getByRole('button', { name: 'Bold' });
    const italic = group.getByRole('button', { name: 'Italic' });
    await userEvent.click(bold);
    await userEvent.click(italic);
    await expect(bold).toHaveAttribute('aria-pressed', 'true');
    await expect(italic).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute('aria-pressed', 'false');
    await expect(italic).toHaveAttribute('aria-pressed', 'true');
  }),
};

/** `appearance="ghost"`, the default: items stay borderless until hovered or pressed, for toolbars where the group shouldn't draw attention. */
export const Ghost: Story = {
  render: () => (
    <ToggleGroup type="multiple" appearance="ghost" aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

/** Text items, one at a time: a view switch. Appearance and size come from the Controls. */
export const Text: Story = {
  args: { appearance: 'outlined', size: 'md' },
  render: ({ appearance, size }) => (
    <ToggleGroup appearance={appearance} size={size} type="single" defaultValue="day" aria-label="Calendar view">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
};

/**
 * `appearance="chip"`: a single choice that sits in a row of Chips (a client
 * list's status next to combinable condition chips). Items match a neutral
 * Chip of the same size — height, radius, solid when selected — but stay a
 * radio group: one tab stop, arrow keys move, one value at a time.
 */
/**
 * `chipAppearance="outlined"` + `chipSize="xl"`: a single choice of amount or
 * vessel in a shop (FUME T5 #332) — 44px chips, no fill at rest, primary fill when on.
 */
export const ChipOutlinedXl: Story = {
  name: 'Chip appearance, outlined xl',
  parameters: { controls: { disable: true } },
  render: () => (
    <ToggleGroup type="single" appearance="chip" chipAppearance="outlined" chipSize="xl" defaultValue="50" aria-label="Voucher amount">
      <ToggleGroupItem value="25">25 €</ToggleGroupItem>
      <ToggleGroupItem value="50">50 €</ToggleGroupItem>
      <ToggleGroupItem value="100">100 €</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('[data-slot=toggle-group-item]');
    await expect(items[0].getBoundingClientRect().height).toBe(44);
    await expect(getComputedStyle(items[0]).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(items[1]).toHaveAttribute('data-state', 'on');
    await expect(getComputedStyle(items[1]).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  }),
};

export const ChipAppearance: Story = {
  name: 'Chip appearance, in a chip row',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      {(['md', 'lg'] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-1" data-testid={`row-${size}`}>
          <ToggleGroup type="single" appearance="chip" size={size} defaultValue="active" aria-label={`Client status (${size})`}>
            <ToggleGroupItem value="active">Active</ToggleGroupItem>
            <ToggleGroupItem value="inactive">Inactive</ToggleGroupItem>
            <ToggleGroupItem value="closed">Closed</ToggleGroupItem>
          </ToggleGroup>
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-[var(--color-border-border)]" />
          <Chip size={size}>Overdue</Chip>
          <Chip size={size} defaultPressed>
            Has domains
          </Chip>
        </div>
      ))}
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    for (const size of ['md', 'lg']) {
      const row = canvasElement.querySelector<HTMLElement>(`[data-testid=row-${size}]`)!;
      const items = row.querySelectorAll<HTMLElement>('[data-slot=toggle-group-item]');
      const chips = Array.from(row.children).filter((el) => el.tagName === 'SPAN' && el.textContent) as HTMLElement[];
      const pressedChip = chips.find((c) => c.hasAttribute('data-pressed'))!;
      const restChip = chips.find((c) => !c.hasAttribute('data-pressed'))!;
      const on = items[0];
      const off = items[1];
      // Same height and corners as a Chip of the same size…
      await expect(on.getBoundingClientRect().height).toBe(restChip.getBoundingClientRect().height);
      await expect(getComputedStyle(off).borderTopLeftRadius).toBe(getComputedStyle(restChip).borderTopLeftRadius);
      // …same fill at rest and when selected.
      await expect(getComputedStyle(off).backgroundColor).toBe(getComputedStyle(restChip).backgroundColor);
      await expect(getComputedStyle(on).backgroundColor).toBe(getComputedStyle(pressedChip).backgroundColor);
      await expect(getComputedStyle(on).color).toBe(getComputedStyle(pressedChip).color);
      // Radio semantics kept.
      await expect(on.getAttribute('role')).toBe('radio');
      await expect(on.getAttribute('aria-checked')).toBe('true');
    }
    const row = canvasElement.querySelector<HTMLElement>('[data-testid=row-md]')!;
    const items = row.querySelectorAll<HTMLElement>('[data-slot=toggle-group-item]');
    items[0].focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(items[1].getAttribute('aria-checked')).toBe('true'));
  }),
};
