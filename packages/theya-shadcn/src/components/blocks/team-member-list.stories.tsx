import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { TeamMemberList } from './team-member-list';
import { teamMemberListGuidelines } from './team-member-list.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof TeamMemberList> = {
  title: 'Patterns: App/TeamMemberList',
  component: TeamMemberList,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: teamMemberListGuidelines,
    docs: {
      description: {
        component: 'Managing a team: invite by email with a role, change roles, remove members with an undo, and resend or revoke pending invites.',
      },
    },
  },
  argTypes: {
    title: { description: 'Section heading.' },
    description: { description: 'Supporting copy under the title.' },
    members: { control: false, description: 'Active team members listed in the table.' },
    invites: { control: false, description: 'Pending invitations listed below the members table.' },
    roles: { control: false, description: 'Selectable roles offered in the role picker.' },
    currentUserId: { description: 'Id of the signed-in member: its row shows "You" and locks role + removal.' },
    onInvite: { control: false, description: 'Called with the email and role when a new invite is sent.' },
    onChangeRole: { control: false, description: "Called with the member and new role when a member's role is changed." },
    onRemoveMember: { control: false, description: 'Called when a member is removed.' },
    onResendInvite: { control: false, description: 'Called when a pending invite is resent.' },
    onRevokeInvite: { control: false, description: 'Called when a pending invite is revoked.' },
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
type Story = StoryObj<typeof TeamMemberList>;

const handlers = {
  onInvite: fn(),
  onChangeRole: fn(),
  onRemoveMember: fn(),
  onResendInvite: fn(),
  onRevokeInvite: fn(),
};

/** Invite validation, role change, remove + undo, resend, revoke + undo. */
export const Default: Story = { args: handlers };

/** No invites: the empty state gives way to the list on the first invite. */
export const NoPendingInvites: Story = {
  name: 'No pending invites',
  render: () => <TeamMemberList invites={[]} />,
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  name: 'Test: interactions',
  tags: ['!autodocs'],
  args: handlers,
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const field = canvas.getByLabelText('Email address');
    const send = canvas.getByRole('button', { name: 'Send invite' });

    // Empty submit: the error names the problem and focus goes back to the field.
    await userEvent.click(send);
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter an email address.');
    await expect(field).toHaveFocus();
    await expect(field).toHaveAttribute('aria-invalid', 'true');

    // After that attempt, the field re-checks as you type.
    await userEvent.type(field, 'ian@aether.photo');
    await expect(canvas.getByRole('alert')).toHaveTextContent('This person is already a member.');
    await userEvent.clear(field);
    await userEvent.type(field, 'dawn@aether.photo');
    await expect(canvas.getByRole('alert')).toHaveTextContent('This email already has a pending invite.');

    // A good address goes to the top of the pending list with the chosen role.
    await userEvent.clear(field);
    await userEvent.type(field, 'nova@aether.photo');
    await userEvent.click(canvas.getByRole('radio', { name: 'Billing' }));
    await userEvent.click(send);
    await expect(args.onInvite).toHaveBeenCalledWith('nova@aether.photo', 'billing');
    await expect(field).toHaveValue('');
    // The toast stack is a list too: take the one holding the pending invites.
    const list = canvas.getAllByRole('list').find((l) => within(l).queryByText('dawn@aether.photo')) as HTMLElement;
    await expect(within(list).getAllByRole('listitem')[0]).toHaveTextContent('nova@aether.photo');

    // Resend.
    await userEvent.click(canvas.getByRole('button', { name: 'Resend invite to dawn@aether.photo' }));
    await expect(args.onResendInvite).toHaveBeenCalled();

    // Revoke, then undo: the invite comes back.
    await userEvent.click(canvas.getByRole('button', { name: 'Revoke invite for mina@aether.photo' }));
    await userEvent.click(await body.findByRole('button', { name: 'Revoke' }));
    // Checked in the pending list: the toast names the revoked address too.
    await waitFor(() => expect(within(list).queryByText('mina@aether.photo')).not.toBeInTheDocument());
    await userEvent.click(await body.findByRole('button', { name: 'Undo' }));
    await waitFor(() => expect(within(list).getByText('mina@aether.photo')).toBeInTheDocument());

    // Remove a member, then undo.
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Elio Sanz' }));
    await userEvent.click(await body.findByRole('button', { name: 'Remove' }));
    await waitFor(() => expect(canvas.queryByText('Elio Sanz')).not.toBeInTheDocument());
    await expect(canvas.getByText('people have access to this account.', { exact: false })).toHaveTextContent('3 people');
    await userEvent.click(await body.findByRole('button', { name: 'Undo' }));
    await waitFor(() => expect(canvas.getByText('Elio Sanz')).toBeInTheDocument());

    // The signed-in owner row is locked: no role picker, no remove button.
    await expect(canvas.queryByRole('combobox', { name: 'Role for Thea Marlow' })).not.toBeInTheDocument();
    await expect(canvas.queryByRole('button', { name: 'Remove Thea Marlow' })).not.toBeInTheDocument();
  }),
};
