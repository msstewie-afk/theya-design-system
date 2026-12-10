import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { EntityForm, type EntityFormSection } from './entity-form';
import { entityFormGuidelines } from './entity-form.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof EntityForm> = {
  title: 'Patterns: App/EntityForm',
  component: EntityForm,
  tags: ['autodocs'],
  parameters: {
    guidelines: entityFormGuidelines,
    docs: {
      description: {
        component:
          'A create or edit form built from field definitions: validation, labels, descriptions and errors through the shared Field parts, an error summary for two or more problems, and Save / Cancel.',
      },
    },
  },
  argTypes: {
    title: { description: 'Form heading (h2).' },
    description: { control: 'text', description: 'Line under the heading.' },
    sections: { control: false, description: 'Sections with a title, a description and field definitions.' },
    onSubmit: { description: 'Gets the values; may be async.' },
    onCancel: { description: 'Shows the Cancel button.' },
    submitLabel: { description: 'Text of the submit button.' },
    cancelLabel: { description: 'Text of the Cancel button.' },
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
type Story = StoryObj<typeof EntityForm>;

const GALLERY: EntityFormSection[] = [
  {
    fields: [
      { name: 'name', label: 'Name', required: true, placeholder: 'Golden hour' },
      {
        name: 'studio',
        label: 'Studio',
        kind: 'select',
        required: true,
        placeholder: 'Select a studio',
        options: [
          { value: 'helios', label: 'Helios Studio' },
          { value: 'selene', label: 'Selene Weddings' },
          { value: 'eos', label: 'Eos Portraits' },
        ],
      },
      { name: 'storage', label: 'Storage (GB)', kind: 'number', required: true, min: 1, max: 384, defaultValue: 10 },
      { name: 'description', label: 'Description', kind: 'textarea', placeholder: 'What is this gallery for?', description: 'Shown to teammates on the galleries list.' },
      { name: 'allowDownloads', label: 'Allow downloads', kind: 'checkbox', description: 'Clients can download full-resolution files from the portal.' },
    ],
  },
];

const USER: EntityFormSection[] = [
  {
    title: 'Account',
    fields: [
      { name: 'email', label: 'Email', kind: 'email', required: true, placeholder: 'you@aether.photo' },
      { name: 'password', label: 'Password', kind: 'password', required: true },
      { name: 'recoveryEmail', label: 'Recovery email', kind: 'email', placeholder: 'personal@example.com' },
    ],
  },
  {
    title: 'Access',
    description: 'What this user can do.',
    fields: [
      {
        name: 'role',
        label: 'Role',
        kind: 'select',
        required: true,
        options: [
          { value: 'admin', label: 'Admin' },
          { value: 'member', label: 'Member' },
          { value: 'viewer', label: 'Viewer' },
        ],
      },
    ],
  },
];

/** A new gallery: a required name, a studio as three radios, a number with limits, a description and a checkbox. */
export const NewGallery: Story = {
  args: { title: 'Create gallery', description: 'Set up a new gallery to share with a client.', sections: GALLERY, onSubmit: fn(), onCancel: fn(), submitLabel: 'Create gallery' },
};

/** Two titled sections with a rule between them: account fields and a role. */
export const GroupedSections: Story = { args: { title: 'Create user', sections: USER, onSubmit: fn() } };

/** A slow save: the button spins until the promise settles. */
export const SlowSave: Story = {
  args: { ...NewGallery.args, onSubmit: fn(() => new Promise<void>((resolve) => setTimeout(resolve, 1500))) },
};

/** Interaction test: an empty submit shows the summary with links; it updates as fields are fixed. */
export const TestInteractions: Story = {
  args: NewGallery.args,
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Create gallery' }));
    const summary = (await canvas.findByText('Fix 2 fields to continue')).closest('[role=alert]') as HTMLElement;
    await waitFor(() => expect(summary).toHaveFocus());
    await expect(canvas.getByRole('link', { name: 'Name is required.' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Select a studio.' })).toBeVisible();

    await userEvent.type(canvas.getByLabelText(/^Name/), 'Golden hour');
    await waitFor(() => expect(canvas.queryByRole('link', { name: 'Name is required.' })).toBeNull());
    await userEvent.click(canvas.getByRole('radio', { name: 'Helios Studio' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Create gallery' }));
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1));
  }),
};
