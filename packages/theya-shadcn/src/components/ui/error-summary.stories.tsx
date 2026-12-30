import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { ErrorSummary, type ErrorSummaryError } from './error-summary';
import { Button } from './button';
import { Field, FieldError } from './field';
import { Label } from './label';
import { TextField } from './text-field';
import { Radio, RadioGroup } from './radio';
import { errorSummaryGuidelines } from './error-summary.guidelines';
import { testOnly } from '../../lib/test-only';

/**
 * ErrorSummary — after a failed submit, every problem at the top of the page as
 * a link to its field, taking focus. Shows from one error (GOV.UK pattern).
 */
const meta = {
  title: 'Form Structure/ErrorSummary',
  component: ErrorSummary,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'The problems a submit found, as links to their fields, at the top of the page. From one error on.' } },
    guidelines: errorSummaryGuidelines,
    layout: 'padded',
  },
  argTypes: {
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6], description: 'Heading level of the title. Default 2.' },
    title: { control: 'text', description: 'Title. Default counts the fields, singular for one.' },
  },
  args: { errors: [], focusKey: false },
} satisfies Meta<typeof ErrorSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One question per page: one error, still a summary at the top. */
export const OneError: Story = {
  render: function OneErrorStory(args) {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<ErrorSummaryError[]>([]);
    const [submits, setSubmits] = useState(0);
    const problem = 'Enter an email address, like name@example.com';
    return (
      <form
        noValidate
        className="flex max-w-md flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          setErrors(/^\S+@\S+\.\S+$/.test(email) ? [] : [{ id: 'one-email', message: problem }]);
          setSubmits((n) => n + 1);
        }}
      >
        <ErrorSummary {...args} errors={errors} focusKey={submits} />
        <Field>
          <Label htmlFor="one-email">What is your email address?</Label>
          <TextField id="one-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={errors.length > 0 || undefined} />
          {errors.length > 0 && <FieldError>{problem}</FieldError>}
        </Field>
        <Button type="submit" className="self-start">Continue</Button>
      </form>
    );
  },
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    const summary = await canvas.findByRole('region', { name: 'Fix 1 field to continue' });
    await waitFor(() => expect(summary).toHaveFocus());
    await expect(within(summary).getByRole('heading', { level: 2 })).toHaveTextContent('Fix 1 field to continue');
    await userEvent.click(within(summary).getByRole('link', { name: /Enter an email address/ }));
    await expect(canvas.getByLabelText('What is your email address?')).toHaveFocus();
    // A second failed submit focuses the summary again.
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await waitFor(() => expect(summary).toHaveFocus());
  }),
};

/** Several problems; a radio group's link goes to its first radio. */
export const SeveralErrors: Story = {
  args: {
    focusKey: false,
    headingLevel: 3,
    errors: [
      { id: 'sev-name', message: 'Enter your full name' },
      { id: 'sev-plan-weekly', message: 'Select how often you cook' },
      { id: 'sev-email', message: 'Enter an email address, like name@example.com' },
    ],
  },
  render: (args) => (
    <div className="flex max-w-md flex-col gap-6">
      <ErrorSummary {...args} />
      <Field>
        <Label htmlFor="sev-name">Full name</Label>
        <TextField id="sev-name" aria-invalid />
        <FieldError>Enter your full name</FieldError>
      </Field>
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 font-body text-body-m">How often do you cook?</legend>
        <RadioGroup aria-invalid>
          <Radio id="sev-plan-weekly" value="weekly" label="Every week" />
          <Radio id="sev-plan-monthly" value="monthly" label="A few times a month" />
        </RadioGroup>
        <FieldError>Select how often you cook</FieldError>
      </fieldset>
      <Field>
        <Label htmlFor="sev-email">Email</Label>
        <TextField id="sev-email" type="email" aria-invalid />
        <FieldError>Enter an email address, like name@example.com</FieldError>
      </Field>
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const summary = canvas.getByRole('region', { name: 'Fix 3 fields to continue' });
    await expect(within(summary).getByRole('heading', { level: 3 })).toBeInTheDocument();
    await expect(within(summary).getAllByRole('link')).toHaveLength(3);
    await userEvent.click(within(summary).getByRole('link', { name: 'Select how often you cook' }));
    await expect(canvas.getByRole('radio', { name: 'Every week' })).toHaveFocus();
  }),
};

/** The product's own title. */
export const CustomTitle: Story = {
  args: { focusKey: false, title: 'There is a problem', errors: [{ id: 'x', message: 'Choose a delivery day' }] },
};
