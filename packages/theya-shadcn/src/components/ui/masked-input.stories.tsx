import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { MaskedInput } from './masked-input';
import { maskedInputGuidelines } from './masked-input.guidelines';
import { resetFocus, tabTo } from '../../test/keyboard';
import { testOnly } from '../../lib/test-only';
import { Field } from './field';
import { Label } from './label';

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   A TextField that formats as you type against a fixed pattern (phone, card,
//   date, IP).
const meta: Meta<typeof MaskedInput> = {
  title: 'Text Input/MaskedInput',
  component: MaskedInput,
  tags: ['autodocs'],
  parameters: {
    guidelines: maskedInputGuidelines,
    docs: {
      description: {
        component:
          "A value with one fixed format, formatted as people type: a card number, an IP address, a date in a fixed form.",
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Visible label (WCAG 3.3.2). Without it, name the field with aria-label.', table: { category: 'Content' } },
    description: { control: 'text', description: 'Helper text under the field.', table: { category: 'Content' } },
    required: { control: 'boolean', description: 'Red asterisk after the label.', table: { category: 'State' } },
    optional: { control: 'boolean', description: '"(optional)" after the label.', table: { category: 'State' } },
    mask: { control: 'text', description: 'Mask template, e.g. "+1 (___) ___-____" or "__/__/____".', table: { category: 'Behavior' } },
    replacement: {
      control: false,
      description: 'Placeholder-char to allowed-pattern map. Default { _: /\\d/ }. Pass a string like "#" as shorthand for { "#": /./ }.',
      table: { category: 'Behavior' },
    },
    showMask: { control: 'boolean', description: 'Show the full mask template while empty.', table: { category: 'Appearance' } },
    track: { control: false, description: 'Conditionally transform the entered value before masking.', table: { category: 'Behavior' } },
    modify: { control: false, description: 'Conditionally tweak mask/replacement/showMask before masking.', table: { category: 'Behavior' } },
    value: { control: 'text', description: 'Controlled masked value.', table: { category: 'State' } },
    defaultValue: { control: 'text', description: 'Uncontrolled initial masked value.', table: { category: 'State' } },
    onChange: { control: false, description: 'Fires with the change event on every input.', table: { category: 'Events' } },
    onUnmaskedChange: { control: false, description: 'Called with the raw value (mask literals stripped) on every change.', table: { category: 'Events' } },
    error: { control: 'text', description: 'Same error prop as TextField — turns the field danger-styled and can carry a message.', table: { category: 'State' } },
  },
};

export default meta;
type Story = StoryObj<typeof MaskedInput>;

/** A phone mask with a saved value: the literals in `mask` — the `+1`, brackets and dash — are filled in for people, not typed. */
export const Default: Story = {
  args: {
    mask: '+1 (___) ___-____',
    defaultValue: '+1 (415) 555-2671',
    label: 'Phone number',
    autoComplete: 'tel',
    inputMode: 'tel',
    className: 'w-[220px]',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Phone number' });
    // The "1" in the mask prefix must not be re-read as user input.
    await expect(input).toHaveValue('+1 (415) 555-2671');
  },
};

/** Formats as people type: letters can't fill a digit slot, digits past the end are dropped, and `onUnmaskedChange` gets the raw digits. */
export const LiveFormatting: Story = {
  args: {
    mask: '+1 (___) ___-____',
    'aria-label': 'Phone number',
    autoComplete: 'tel',
    inputMode: 'tel',
    className: 'w-[220px]',
    onUnmaskedChange: fn(),
  },
  // A visible label (WCAG 3.3.2): the placeholder mask alone disappears as you type.
  render: ({ 'aria-label': label, ...args }) => (
    <Field>
      <Label htmlFor="typing-phone">{label}</Label>
      <MaskedInput {...args} id="typing-phone" />
    </Field>
  ),
  play: testOnly(async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Phone number' });
    await expect(input).toHaveValue('');

    // Reached with Tab and typed into from the keyboard.
    resetFocus();
    await tabTo(input);
    await userEvent.keyboard('4');
    await expect(input).toHaveValue('+1 (4');

    // Letters can't fill a digit slot — ignored.
    await userEvent.type(input, 'ab');
    await expect(input).toHaveValue('+1 (4');

    await userEvent.type(input, '15');
    // No trailing ") " after a finished group, so Backspace deletes the digit.
    await expect(input).toHaveValue('+1 (415');
    await userEvent.type(input, '{Backspace}');
    await expect(input).toHaveValue('+1 (41');
    await userEvent.type(input, '5');

    await userEvent.type(input, '5552671');
    await expect(input).toHaveValue('+1 (415) 555-2671');
    await expect(args.onUnmaskedChange).toHaveBeenLastCalledWith('4155552671');

    // Mask is full — extra digits are dropped.
    await userEvent.type(input, '9');
    await expect(input).toHaveValue('+1 (415) 555-2671');

    // Clearing leaves an empty field, not a stuck "+1 (" prefix.
    await userEvent.clear(input);
    await expect(input).toHaveValue('');
    await expect(args.onUnmaskedChange).toHaveBeenLastCalledWith('');
  }),
};

/** Different `mask` patterns on the same component: a card number, an expiry date and an IPv4 address. */
export const MaskPresets: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[220px]">
      <div>
        <p className="font-body text-body-s mb-1 text-[var(--color-text-text)]">Card number</p>
        <Field>
          <Label htmlFor="formats-card-number">Card number</Label>
          <MaskedInput mask="____ ____ ____ ____" defaultValue="4242 4242 4242 4242" autoComplete="cc-number" inputMode="numeric" id="formats-card-number" />
        </Field>
      </div>
      <div>
        <p className="font-body text-body-s mb-1 text-[var(--color-text-text)]">Expiry</p>
        <Field>
          <Label htmlFor="formats-expiry-2">Expiry</Label>
          <MaskedInput mask="__/__" defaultValue="04/27" autoComplete="cc-exp" inputMode="numeric" id="formats-expiry-2" />
        </Field>
      </div>
      <div>
        <p className="font-body text-body-s mb-1 text-[var(--color-text-text)]">IPv4 address</p>
        <Field>
          <Label htmlFor="formats-ipv4-address-3">IPv4 address</Label>
          <MaskedInput mask="___.___.___.___" defaultValue="192.168.000.001" id="formats-ipv4-address-3" />
        </Field>
      </div>
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox', { name: 'Card number' })).toHaveValue('4242 4242 4242 4242');
    await expect(canvas.getByRole('textbox', { name: 'IPv4 address' })).toHaveValue('192.168.000.001');

    const expiry = canvas.getByRole('textbox', { name: 'Expiry' });
    await expect(expiry).toHaveValue('04/27');
    await userEvent.clear(expiry);
    await userEvent.type(expiry, '1229');
    await expect(expiry).toHaveValue('12/29');
  }),
};

/** `error` marks an incomplete value invalid with the danger styling, the same as TextField. */
export const Invalid: Story = {
  args: {
    mask: '+1 (___) ___-____',
    defaultValue: '+1 (415) 555',
    error: 'Enter all 10 digits.',
    'aria-label': 'Phone number',
    autoComplete: 'tel',
    inputMode: 'tel',
    className: 'w-[220px]',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Phone number' });
    await expect(input).toHaveValue('+1 (415) 555');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
  },
};
