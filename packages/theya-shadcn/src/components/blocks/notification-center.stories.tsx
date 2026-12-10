import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { NotificationCenter } from './notification-center';
import { notificationCenterGuidelines } from './notification-center.guidelines';
import { toast } from '../ui/sonner';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof NotificationCenter> = {
  title: 'Patterns: App/NotificationCenter',
  component: NotificationCenter,
  tags: ['autodocs'],
  args: { onMarkAllRead: fn(), onDismiss: fn() },
  parameters: {
    layout: 'fullscreen',
    guidelines: notificationCenterGuidelines,
    docs: {
      description: {
        component: 'A notifications center: All / Unread, filters by status and object, mark as read, and an undo when something is removed.',
      },
    },
  },
  argTypes: {
    title: { description: 'Section heading (sentence case).' },
    description: { description: 'Supporting copy under the title.' },
    notifications: { control: false, description: 'The notifications, newest first. Defaults to a seeded inbox.' },
    onMarkAllRead: { control: false, description: 'Fired when "Mark all read" is pressed.' },
    onNotificationRead: { control: false, description: 'Fired when a single notification is marked read: opened, or "Mark as read" from its menu.' },
    onNotificationUnread: { control: false, description: 'Fired when a notification is marked unread from its menu.' },
    onDismiss: { control: false, description: 'Fired when a notification is dismissed (before the undo window).' },
    onOpenSettings: { control: false, description: 'Fired when the settings icon is pressed. Omit to hide the action.' },
    onClose: { control: false, description: 'Adds a close icon button to the header. Omit to hide it.' },
    bordered: { description: 'Own rounded, bordered frame around the rows. Default true for a page; false inside a container that already gives the surface.' },
    showStatusFilter: { description: 'Whether the Status (tone) filter shows. Default true.' },
    objectFilterLabel: { description: 'Label for the second filter. Default "Object".' },
    objectOptions: { control: false, description: 'Options for the second filter. Default a list of studios.' },
    defaultObjectFilter: { control: false, description: 'What the second filter starts with. Default none (all).' },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[720px] px-4 py-6 md:px-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof NotificationCenter>;

/**
 * Seeded defaults: six notifications across Today / Earlier, some unread.
 * Opening marks read; the menu marks read or unread and dismisses (with
 * undo); filters combine; every action that removes its own control keeps focus.
 */
export const Default: Story = {
  args: { onNotificationRead: fn(), onNotificationUnread: fn() },
};

/** Everything already read: "Mark all read" is hidden and the Unread view is empty. */
export const AllRead: Story = {
  args: {
    notifications: [
      { id: 'r1', title: 'Invoice paid', description: 'July invoice of $79.00 was paid.', time: '3h ago', group: 'Today', tone: 'info', read: true },
      { id: 'r2', title: 'Teammate joined', description: 'Elio Sanz accepted your invitation.', time: '2d ago', group: 'Earlier', tone: 'neutral', read: true },
    ],
  },
};

/** Nothing at all: the "all caught up" state. */
export const Empty: Story = { args: { notifications: [] } };

/**
 * A feed where every item has the same tone: `showStatusFilter={false}` hides
 * Status, and `objectFilterLabel` with `objectOptions` turns the second filter
 * into "Event type", here preselected.
 */
export const StatusHiddenCustomObjectFacet: Story = {
  args: {
    title: 'Security alerts',
    showStatusFilter: false,
    objectFilterLabel: 'Event type',
    defaultObjectFilter: ['brute-force'],
    objectOptions: [
      { value: 'brute-force', label: 'Brute-force attempt' },
      { value: 'secret-leak', label: 'Secret exposed' },
      { value: 'new-device', label: 'New device sign-in' },
      { value: 'license-expiry', label: 'License expiring' },
    ],
    notifications: [
      { id: 's1', title: 'Brute-force attempt blocked', description: '14 failed logins from 198.51.100.7 in 2 minutes.', time: '5m ago', group: 'Today', tone: 'danger', read: false, object: 'brute-force' },
      { id: 's2', title: 'API key exposed in a commit', description: 'Found in portfolio-site@4f2a91c and revoked automatically.', time: '1h ago', group: 'Today', tone: 'danger', read: false, object: 'secret-leak' },
      { id: 's3', title: 'Sign-in from a new device', description: 'Firefox on Linux, from 203.0.113.9. Not you? Revoke the session.', time: 'Yesterday', group: 'Earlier', tone: 'danger', read: true, object: 'new-device' },
    ],
  },
};

/** Interaction test for Default, kept apart so Default opens untouched. */
export const TestInteractions: Story = {
  args: { onNotificationRead: fn(), onNotificationUnread: fn() },
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);
    toast.dismiss();

    // Opening an unread row marks it read.
    await userEvent.click(canvas.getByRole('button', { name: /^Export finished/ }));
    await expect(args.onNotificationRead).toHaveBeenCalledWith(expect.objectContaining({ id: 'n-1' }));

    // Dismiss from the menu: the row goes, undo is offered, focus stays in the list.
    await userEvent.click(canvas.getByRole('button', { name: 'Actions for Export finished' }));
    await userEvent.click(await page.findByRole('menuitem', { name: 'Dismiss' }));
    await expect(args.onDismiss).toHaveBeenCalled();
    await expect(await page.findByText('Notification dismissed')).toBeVisible();
    await waitFor(() => expect(canvasElement.contains(document.activeElement)).toBe(true));

    // Mark all read hides itself; focus does not fall to the page.
    await userEvent.click(canvas.getByRole('button', { name: 'Mark all read' }));
    await expect(args.onMarkAllRead).toHaveBeenCalled();
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Mark all read' })).toBeNull());
    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    toast.dismiss();
  }),
};
