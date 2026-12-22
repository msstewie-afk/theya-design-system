import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';

// Radix RadioGroup checks the newly focused radio only while an arrow key is
// still held down (it moves focus a frame later and reads a keydown/keyup
// flag). userEvent's instant down+up releases the key before that frame, so
// hold it like a real key press until the move has landed.
async function pressArrow(key: 'ArrowDown' | 'ArrowUp', target: () => HTMLElement) {
  await userEvent.keyboard(`{${key}>}`);
  await waitFor(() => expect(target()).toHaveFocus());
  await userEvent.keyboard(`{/${key}}`);
}
import { RadioGroup, Radio } from './radio';
import { radioGuidelines } from './radio.guidelines';
import { testOnly } from '../../lib/test-only';

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   Built on Radix RadioGroup. Wrap `Radio` items in `RadioGroup`.
const meta: Meta<typeof Radio> = {
  title: 'Selection/Radio',
  component: Radio,
  tags: ['autodocs'],
  parameters: {
    guidelines: radioGuidelines,
    docs: {
      description: { component: "Picks exactly one of 2–5 options, all visible so people can compare them, with a line of explanation under each when the difference needs it." },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Label text next to the radio.', table: { category: 'Content' } },
    description: { control: 'text', description: 'Secondary helper line under the label.', table: { category: 'Content' } },
    disabled: { control: 'boolean', description: 'Disables the radio.', table: { category: 'State' } },
  },
};

export default meta;
type Story = StoryObj<typeof Radio>;

/** Three options in a `RadioGroup`: the group is one Tab stop, and the arrow keys move and select at once. */
export const Playground: Story = {
  render: () => (
    <RadioGroup defaultValue="a" className="flex flex-col gap-3">
      <Radio value="a" label="Option A" />
      <Radio value="b" label="Option B" />
      <Radio value="c" label="Option C" />
    </RadioGroup>
  ),
  // One Tab stop on the checked radio; arrows move AND select, wrapping.
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [a, b, c] = ['Option A', 'Option B', 'Option C'].map((name) => canvas.getByRole('radio', { name }));

    await userEvent.tab();
    await expect(a).toHaveFocus();
    await expect(a).toBeChecked();

    await pressArrow('ArrowDown', () => b);
    await waitFor(() => expect(b).toBeChecked());
    await expect(a).not.toBeChecked();

    await pressArrow('ArrowDown', () => c);
    await pressArrow('ArrowDown', () => a);
    await waitFor(() => expect(a).toBeChecked());

    await userEvent.click(canvas.getByText('Option C'));
    await expect(c).toBeChecked();
  }),
};

/** `description` adds a line under each label to explain how the options differ; it's read out as the radio's description. */
export const WithDescription: Story = {
  render: () => (
    <RadioGroup defaultValue="monthly" className="flex flex-col gap-3">
      <Radio value="monthly" label="Monthly" description="Billed every month." />
      <Radio value="yearly" label="Yearly" description="Billed once a year, save 20%." />
    </RadioGroup>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('radio', { name: 'Yearly' })).toHaveAccessibleDescription('Billed once a year, save 20%.');
  },
};

/** Unchecked, checked, disabled, and disabled + checked. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <RadioGroup defaultValue="checked" className="flex flex-col gap-3">
        <Radio value="unchecked" label="Unchecked" />
        <Radio value="checked" label="Checked" />
      </RadioGroup>
      <RadioGroup defaultValue="none" className="flex flex-col gap-3">
        <Radio value="disabled-unchecked" label="Disabled" disabled />
      </RadioGroup>
      <RadioGroup defaultValue="disabled-checked" className="flex flex-col gap-3">
        <Radio value="disabled-checked" label="Disabled + checked" disabled />
      </RadioGroup>
    </div>
  ),
};

/**
 * Keyboard (#203): in a row all four arrows move between options (the row is
 * layout only), and the first arrow after a programmatic `.focus()` on the
 * checked radio selects the option it moves to.
 */
export const KeyboardInARow: Story = {
  name: 'Keyboard in a row, after programmatic focus',
  render: () => (
    <RadioGroup defaultValue="card" orientation="horizontal" aria-label="Payment method">
      <Radio value="card" label="Card" />
      <Radio value="bank" label="Bank transfer" />
      <Radio value="invoice" label="Invoice" />
    </RadioGroup>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [card, bank, invoice] = ['Card', 'Bank transfer', 'Invoice'].map((name) => canvas.getByRole('radio', { name }));
    // A form focusing its first field on a step change.
    card.focus();
    await expect(card).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(bank).toHaveFocus());
    await waitFor(() => expect(bank).toBeChecked());
    // Up/Down and Left/Right both work in a row.
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(invoice).toBeChecked());
    await userEvent.keyboard('{ArrowUp}');
    await waitFor(() => expect(bank).toBeChecked());
  }),
};
