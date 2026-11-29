import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { TextArea } from './textarea';
import { textareaGuidelines } from './textarea.guidelines';
import { resetFocus, tabTo } from '../../test/keyboard';
import { testOnly } from '../../lib/test-only';

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   Multi-line text input, vertically resizable. Shares
//   border/focus/error/disabled/read-only treatment with TextField (no success
//   state, no left/right icons here).
const meta: Meta<typeof TextArea> = {
  title: 'Text Input/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  args: { widthSize: 'lg' },
  parameters: {
    guidelines: textareaGuidelines,
    docs: {
      description: {
        component:
          "Text that can run to several lines: a description, a message, notes, a list with one item per line.",
      },
    },
  },
  argTypes: {
    resize: { control: 'inline-radio', options: ['vertical', 'none'], description: "Drag handle: height only (default) or none. Never wider than the container.", table: { category: 'Appearance' } },
    label: { control: 'text', description: 'Field label, rendered above the textarea.', table: { category: 'Content' } },
    description: { control: 'text', description: 'Helper text below the field.', table: { category: 'Content' } },
    placeholder: { control: 'text', description: 'Placeholder text shown when the field is empty.', table: { category: 'Content' } },
    required: { control: 'boolean', description: 'Renders the required asterisk on the label.', table: { category: 'Content' } },
    error: { control: 'text', description: 'Error message; turns the field danger-styled.', table: { category: 'State' } },
    disabled: { control: 'boolean', description: 'Disables the textarea.', table: { category: 'State' } },
    widthSize: {
      control: 'select',
      options: ['full', 'sm', 'md', 'lg', 'xl'],
      description: 'full (default, fills container) | sm 60px | md 240px | lg 348px | xl 500px',
      table: { category: 'Appearance' },
    },
    heightSize: {
      control: 'radio',
      options: ['md', 'sm'],
      description: "m (default) body-m — s body-s. Doesn't touch the box height (that's min-h-[80px] + resize), only label/value text size.",
      table: { category: 'Appearance' },
    },
    labelPosition: {
      control: 'radio',
      options: ['top', 'left'],
      description: "top (default) stacks label above. left uses TextField's 216px horizontal Formfield column.",
      table: { category: 'Appearance' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof TextArea>;

/** Interactive example with a label and placeholder — change the label, helper text, error and width in the Controls below. */
export const Playground: Story = {
  args: { label: 'Bio', placeholder: 'Tell us about yourself' },
  // Keyboard: Tab in, Enter makes a new line (it doesn't submit), Tab leaves.
  play: testOnly(async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Bio' });
    resetFocus();
    await tabTo(field);
    await userEvent.keyboard('Line one{Enter}Line two');
    await expect(field).toHaveValue('Line one\nLine two');
    await userEvent.tab();
    await expect(field).not.toHaveFocus();
  }),
};

/** No `label` prop: when a heading on screen already says what to type, point `aria-labelledby` at it, so the name and the visible text match (WCAG 3.3.2). */
export const Bare: Story = {
  name: 'Labelled by a heading',
  args: { placeholder: 'Tell us about yourself' },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <h3 id="bio-heading" className="font-body text-heading-s text-[var(--color-text-text)]">
        Bio
      </h3>
      <TextArea {...args} aria-labelledby="bio-heading" />
    </div>
  ),
};

/** `required` adds the asterisk to the label and marks the field as required for assistive tech. */
export const Required: Story = {
  args: { label: 'Bio', required: true, placeholder: 'Tell us about yourself' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox', { name: 'Bio' })).toBeRequired();
  },
};

/** `description` puts helper text under the field, such as a length limit, and links it to the textarea as its description. */
export const WithDescription: Story = {
  args: {
    label: 'Feedback',
    description: 'Max 500 characters.',
    placeholder: 'What did you think?',
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox', { name: 'Feedback' })).toHaveAccessibleDescription('Max 500 characters.');
  },
};

/** `error` shows the message under the field, danger-styles it and marks it invalid — say what's wrong and how to fix it. */
export const WithError: Story = {
  name: 'With error message',
  args: {
    label: 'Feedback',
    required: true,
    error: 'This field can\u2019t be empty.',
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Feedback' });
    await expect(field).toBeInvalid();
    await expect(field).toBeRequired();
    await expect(field).toHaveAccessibleDescription('This field can\u2019t be empty.');
  },
};

/** `labelPosition="left"` puts the label in a column beside the field for two-column forms; on narrow screens the label moves back on top. */
export const LeftLabel: Story = {
  name: 'Left label (horizontal)',
  args: {
    label: 'Field label',
    required: true,
    labelPosition: 'left',
    placeholder: 'Tell us about yourself',
  },
};

/** `readOnly`: the text can be selected and copied but not changed — for submitted content that should stay visible. */
export const ReadOnly: Story = {
  name: 'Read-only',
  args: { label: 'Feedback', readOnly: true, defaultValue: 'Submitted feedback, cannot be edited.' },
};

/** `widthSize` from `sm` to `xl`: pick the width that fits the expected length of the answer; `full` fills the container. */
export const Widths: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <TextArea label="sm — 60px" widthSize="sm" placeholder="Type here" />
      <TextArea label="md — 240px" widthSize="md" placeholder="Type here" />
      <TextArea label="lg — 348px" widthSize="lg" placeholder="Type here" />
      <TextArea label="xl — 500px" widthSize="xl" placeholder="Type here" />
    </div>
  ),
};

/** Default, focused, disabled, error and read-only side by side — the same treatments TextField uses. */
export const States: Story = {
  name: 'States (from TextField)',
  render: () => (
    <div className="flex flex-col gap-4 w-[320px] max-w-full">
      <TextArea label="Default" placeholder="Type here" />
      {/* Same fix as TextField's own "Active focus" story: native
          `autoFocus` scrolls the whole Docs page to this field on mount
          (every story's Canvas renders inline there). A callback ref
          calling `.focus({ preventScroll: true })` keeps this a genuinely
          focused field without that page-jump side effect. */}
      <TextArea label="Active focus" placeholder="Type here" ref={(el) => el?.focus({ preventScroll: true })} />
      <TextArea label="Disabled" disabled defaultValue="Locked value" />
      <TextArea label="Error" error="This field can't be empty." placeholder="Type here" />
      <TextArea label="Read-only" readOnly defaultValue="Can't edit this" />
    </div>
  ),
};

/** Interaction test: the field resizes by height only and never grows past its container. */
export const TestResize: Story = {
  name: 'Test: resize',
  tags: ['!autodocs'],
  render: () => (
    <div className="w-[300px]">
      <TextArea label="Notes" />
      <TextArea label="Fixed" resize="none" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [notes, fixed] = Array.from(canvasElement.querySelectorAll('textarea'));
    await expect(getComputedStyle(notes).resize).toBe('vertical');
    await expect(getComputedStyle(notes).maxWidth).toBe('100%');
    await expect(getComputedStyle(fixed).resize).toBe('none');
  },
};
