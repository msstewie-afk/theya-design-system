import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import { Refresh, WarningCircle } from 'iconoir-react';
import { Alert, AlertDescription } from './alert';
import { Button } from './button';
import { ConfirmDialog, type ConfirmDialogProps } from './confirm-dialog';
import { confirmDialogGuidelines } from './confirm-dialog.guidelines';

const meta: Meta<typeof ConfirmDialog> = {
  title: 'Overlays/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  parameters: { guidelines: confirmDialogGuidelines },
};
export default meta;
type Story = StoryObj<typeof ConfirmDialog>;

function DeleteGallery() {
  return (
    <ConfirmDialog
      trigger={<Button tone="danger">Delete gallery</Button>}
      title="Delete this gallery?"
      description="This action cannot be undone."
      confirmLabel="Delete"
    />
  );
}

/** A click confirmation for a destructive action. */
export const Default: Story = { render: () => <DeleteGallery /> };

/** Deleting a client portal: its address has to be typed exactly. */
export const TypedConfirm: Story = {
  render: () => (
    <ConfirmDialog
      trigger={<Button tone="danger">Delete portal</Button>}
      title="Delete selene-weddings.aether.photo?"
      description="This will permanently remove the client portal and all its galleries."
      confirmValue="selene-weddings.aether.photo"
      confirmLabel="Delete"
    />
  ),
};

/** Nothing is lost: a neutral confirmation with a plain action. */
export const NeutralConfirmation: Story = {
  render: () => (
    <ConfirmDialog
      trigger={
        <Button appearance="outlined" tone="secondary">
          Re-sync studio
        </Button>
      }
      tone="neutral"
      title="Re-sync Helios Studio?"
      description="Uploads in progress pause until the re-sync finishes."
      confirmLabel="Re-sync"
      confirmIcon={<Refresh />}
    />
  ),
};

/** What goes with it spelled out in an alert, then the address to type. */
export const ListsWhatHappens: Story = {
  render: () => (
    <ConfirmDialog
      trigger={<Button tone="danger">Delete helios.aether.photo</Button>}
      title="Delete helios.aether.photo?"
      confirmValue="helios.aether.photo"
      confirmLabel="Delete"
      showHeaderDivider={false}
      showFooterDivider={false}
    >
      <Alert tone="danger">
        <WarningCircle />
        <AlertDescription>
          Deleting <span className="font-mono text-[var(--color-text-text)]">helios.aether.photo</span> removes client access to 14 galleries
          (about 3,800 views a day), 6 print licenses and 12 saved exports. This cannot be undone.
        </AlertDescription>
      </Alert>
    </ConfirmDialog>
  ),
};

/** Opened from outside; Reopen brings it back after it closes. */
function OpenByDefault(props: Omit<ConfirmDialogProps, 'open' | 'onOpenChange'>) {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button tone="danger" onClick={() => setOpen(true)}>
        Reopen
      </Button>
      <ConfirmDialog {...props} open={open} onOpenChange={setOpen} />
    </div>
  );
}

/** Open from the start, with the consequences in the body and the name to type. */
export const ShownOnLoad: Story = {
  render: () => (
    <OpenByDefault title="Delete gallery" confirmValue="Golden hour" confirmValueMono={false} confirmLabel="Delete gallery" showHeaderDivider showFooterDivider>
      <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">
        This permanently removes <span className="text-[var(--color-text-text)]">Golden hour</span>, its 412 photos and its copies in Mnemosyne.
        This cannot be undone.
      </p>
    </OpenByDefault>
  ),
};

/** Every option at hand in the controls. */
export const Playground: Story = {
  args: {
    title: 'Delete this gallery?',
    description: 'This removes Golden hour, its photos and client picks. It cannot be undone.',
    confirmValue: 'Golden hour',
    confirmValueMono: false,
    confirmLabel: 'Delete gallery',
    tone: 'danger',
    showHeaderDivider: true,
    showFooterDivider: true,
  },
  render: (args) => <OpenByDefault {...args} />,
};

/** Opens on the trigger; Cancel closes it and nothing happens. */
export const TestInteractions: Story = {
  render: () => <DeleteGallery />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Delete gallery' }));
    const dialog = await within(document.body).findByRole('alertdialog');
    await expect(dialog).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
  },
};
