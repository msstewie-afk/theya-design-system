import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { SetupFlow } from './setup-flow';
import { setupFlowGuidelines } from './setup-flow.guidelines';
import { Label } from '../ui/label';
import { TextField } from '../ui/text-field';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof SetupFlow> = {
  title: 'Patterns: App/SetupFlow',
  component: SetupFlow,
  tags: ['autodocs'],
  parameters: {
    guidelines: setupFlowGuidelines,
    docs: {
      description: {
        component:
          'A multi-step flow: heading and Stepper, one step at a time, Back and Next. No frame of its own; it reads as page structure. Steps can validate before Next and stay mounted, so going back keeps what was entered.',
      },
    },
  },
  argTypes: {
    title: { description: 'Heading (h2) that names the flow.' },
    description: { description: 'Line under the heading.' },
    steps: { control: false, description: 'id, label, description, content and an optional validate.' },
    current: { control: 'number', description: 'Controlled step index.' },
    onStepChange: { description: 'Called with the new index.' },
    onComplete: { description: 'Called from the last step.' },
    completeLabel: { description: 'Text of the final button.' },
    orientation: { control: 'inline-radio', options: ['auto', 'horizontal', 'vertical'] },
    completing: { description: 'Spinner on the final button, no navigation.' },
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof SetupFlow>;

/** The demo: an empty address can't pass Next, then a plan, then a review with Edit links back. */
export const Default: Story = { args: { onComplete: fn() } };

/** A vertical Stepper beside narrow content. */
export const StepsDownTheSide: Story = {
  args: { onComplete: fn(), orientation: 'vertical' },
  decorators: [
    (Story) => (
      <div className="flex max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

function NotesStep() {
  const [notes, setNotes] = useState('');
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="setup-notes">Notes</Label>
      <TextField id="setup-notes" autoComplete="off" value={notes} onChange={(e) => setNotes(e.currentTarget.value)} />
    </div>
  );
}

/** Your own steps: two steps and a custom final button. */
export const OwnSteps: Story = {
  args: {
    title: 'Request access',
    completeLabel: 'Send request',
    steps: [
      { id: 'notes', label: 'Notes', content: <NotesStep /> },
      { id: 'confirm', label: 'Confirm', content: <p className="font-body text-body-m">Ready to send.</p> },
    ],
  },
};

/** Creating: the final button spins and navigation is off. */
export const Creating: Story = { args: { completing: true, current: 2 } };

/** Interaction test: validation keeps the person on the step, focus follows, Edit goes back with data kept. */
export const TestInteractions: Story = {
  args: { onComplete: fn() },
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const address = canvas.getByLabelText('Portal address');
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await waitFor(() => expect(address).toHaveFocus());
    await expect(canvas.getAllByText('Enter a portal address.').length).toBeGreaterThan(0);

    await userEvent.type(address, 'my-studio.aether.photo');
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await expect(canvas.getByText('Step 2 of 3: Plan', { selector: 'h3' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await expect(canvas.getByText('my-studio.aether.photo')).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Edit portal address' }));
    await waitFor(() => expect(canvas.getByLabelText('Portal address')).toHaveFocus());
    await expect(canvas.getByLabelText('Portal address')).toHaveValue('my-studio.aether.photo');
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Create portal' }));
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
  }),
};
