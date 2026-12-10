import type { Meta, StoryObj } from '@storybook/react';
import { Undo } from 'iconoir-react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Button } from './button';
import { toast } from './sonner';
import { actionToast } from './action-toast';
import { actionToastGuidelines } from './action-toast.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta = {
  title: 'Status & Feedback/ActionToast',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    guidelines: actionToastGuidelines,
    docs: {
      description: {
        component:
          'Apply a reversible change right away, then call `actionToast({...})`: a toast with Undo and a grace window. Undo runs `onUndo`; otherwise `onCommit` runs once, when the toast closes on its own after `duration` (10 s) or is dismissed. It is a function, not a component, so these stories are buttons that call it; the global `<Toaster/>` renders the toast. For irreversible or high-stakes actions use a typed-confirm dialog instead.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

// Every story trigger is the same outlined secondary button.
function Trigger({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button appearance="outlined" tone="secondary" onClick={onClick}>
      {label}
    </Button>
  );
}

const deleteGallery = () =>
  actionToast({
    title: 'Gallery deleted',
    description: 'Blue hour · recoverable for 30 days',
    onUndo: () => toast.success('Gallery restored'),
  });

/** The default flow: delete right away, then offer Undo for 10 s. Undo confirms the restore; letting the window run out commits. */
export const Default: Story = {
  render: () => <Trigger label="Delete gallery" onClick={deleteGallery} />,
};

/** The description is optional: the title, the trash icon and "Undo" carry the rest. Status reads from text and icon, never colour alone. */
export const TitleOnly: Story = {
  render: () => <Trigger label="Delete archive copy" onClick={() => actionToast({ title: 'Archive copy deleted' })} />,
};

/** `undoLabel`, `icon` and a shorter window: a client loses access to a gallery, with 6 s to restore it. */
export const CustomLabelAndIcon: Story = {
  render: () => (
    <Trigger
      label="Remove client"
      onClick={() =>
        actionToast({
          title: 'Client removed',
          description: 'Rhea Okafor · Golden hour',
          duration: 6000,
          undoLabel: 'Restore',
          icon: <Undo />,
          onUndo: () => toast.success('Client restored'),
        })
      }
    />
  ),
};

/** `icon={null}` drops the glyph: the most compact toast, for when the title already names the object. */
export const WithoutIcon: Story = {
  render: () => (
    <Trigger
      label="Move to trash"
      onClick={() =>
        actionToast({
          title: 'File moved to trash',
          description: 'GOLDEN_0907.tif',
          icon: null,
          onUndo: () => toast.success('File restored'),
        })
      }
    />
  ),
};

/** 30 s for a bigger (still reversible) change, so people using assistive tech have time to reach Undo before it commits. */
export const LongerGraceWindow: Story = {
  render: () => (
    <Trigger
      label="Empty archive"
      onClick={() =>
        actionToast({
          title: 'Archive emptied',
          description: 'Mnemosyne · 30 seconds to undo',
          duration: 30_000,
          onUndo: () => toast.success('Archive restored'),
        })
      }
    />
  ),
};

/** The variations side by side: trigger them and compare the toasts. */
export const Playground: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Trigger label="Delete gallery" onClick={deleteGallery} />
      <Trigger
        label="Remove client"
        onClick={() => actionToast({ title: 'Client removed', duration: 6000, undoLabel: 'Restore', icon: <Undo /> })}
      />
      <Trigger label="Move to trash" onClick={() => actionToast({ title: 'File moved to trash', icon: null })} />
    </div>
  ),
};

/** Interaction test for Default, kept apart so Default opens untouched. */
export const TestInteractions: Story = {
  render: Default.render,
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);
    toast.dismiss();
    await waitFor(() => expect(document.querySelectorAll('[data-sonner-toast]')).toHaveLength(0), { timeout: 3000 });

    await userEvent.click(canvas.getByRole('button', { name: 'Delete gallery' }));
    const title = await page.findByText('Gallery deleted');
    const item = title.closest<HTMLElement>('[data-sonner-toast]')!;
    await expect(within(item).getByText('Blue hour · recoverable for 30 days')).toBeVisible();
    // No close button: closing would commit early.
    await expect(within(item).queryByRole('button', { name: /close/i })).toBeNull();

    await userEvent.click(within(item).getByRole('button', { name: 'Undo' }));
    await expect(await page.findByText('Gallery restored')).toBeVisible();
    toast.dismiss();
  }),
};
