import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from './alert-dialog';
import { Button } from './button';
import { Trash } from 'iconoir-react';
import { alertDialogGuidelines } from './alert-dialog.guidelines';

const meta: Meta<typeof AlertDialog> = {
  title: 'Overlays/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "Asks people to confirm one deliberate action before it happens, usually destructive or irreversible: losing data, money or access.",
      },
    },
    guidelines: alertDialogGuidelines,
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Controlled open state — pair with `onOpenChange`.',
      table: { category: 'State' },
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Uncontrolled initial open state.',
      table: { category: 'State' },
    },
    onOpenChange: {
      control: false,
      description: 'Fires whenever the dialog opens or closes (trigger click, Cancel, Action, or Escape).',
      table: { category: 'Events' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof AlertDialog>;

/** A destructive confirm: the action is danger-toned by default and the dialog opens with focus on Cancel; Escape closes it and returns focus to the trigger. */
export const Default: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button appearance="filled" tone="danger">
          Delete gallery
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this gallery?</AlertDialogTitle>
          <AlertDialogDescription>This action cannot be undone. All data will be permanently removed.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** A non-destructive confirm — pass a non-danger tone to AlertDialogAction to override its danger default. */
export const NeutralConfirmation: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button appearance="outlined" tone="secondary">
          Renew license
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Renew print license?</AlertDialogTitle>
          <AlertDialogDescription>
            Rhea Okafor keeps print rights to Golden hour for another 12 months. The current license stays valid until the new term starts.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction appearance="filled" tone="primary">Renew license</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/**
 * Render-open by default so the layout is visible without interaction. Canvas-only —
 * excluded from the combined autodocs page since an always-open modal traps focus and
 * aria-hides its siblings, which would make the rest of the Docs page unreachable.
 */
export const ShownOnLoad: Story = {
  parameters: { docs: { disable: true } },
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild>
        <Button appearance="filled" tone="danger">
          Delete API token
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this API token?</AlertDialogTitle>
          <AlertDialogDescription>
            Any integration using this token stops working immediately. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep token</AlertDialogCancel>
          <AlertDialogAction leftIcon={<Trash />}>
            Delete token
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const page = within(document.body);
    const trigger = within(canvasElement).getByRole('button', { name: 'Delete gallery' });
    await userEvent.click(trigger);
    const dialog = await page.findByRole('alertdialog', { name: 'Delete this gallery?' });
    await expect(dialog).toHaveAccessibleDescription('This action cannot be undone. All data will be permanently removed.');
    // A destructive confirm opens on the safe choice.
    await waitFor(() => expect(within(dialog).getByRole('button', { name: 'Cancel' })).toHaveFocus());
    // Escape closes and returns focus to the trigger.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByRole('alertdialog')).toBeNull());
    await expect(trigger).toHaveFocus();
    // The action closes it too.
    await userEvent.click(trigger);
    await userEvent.click(await page.findByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(page.queryByRole('alertdialog')).toBeNull());
  },
};
