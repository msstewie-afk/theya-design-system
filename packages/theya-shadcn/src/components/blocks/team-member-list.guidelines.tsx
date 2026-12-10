import type { ComponentGuidelines } from '../../docs/guidelines';

export const teamMemberListGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Managing a team: invite by email with a role, change roles, remove members with an undo, and resend or revoke pending invites.',
    'Every prop is optional; it renders a seeded team on its own.',
  ],
  whenNotToUse: [{ text: 'A read-only list of people', instead: 'ListItem with Avatar' }],
  anatomy: [
    { part: 'Invite', description: 'an email field, the role as a horizontal radio group, Send invite.' },
    { part: 'Members', description: 'avatar, name with a "You" badge, email, last active, the role (a picker, or a badge on locked rows) and Remove.' },
    { part: 'Pending invites', description: 'email, role badge, when it was sent, Resend and Revoke; an empty state when there are none.' },
  ],
  doDont: [],
  a11y: [
    'A role is a badge or picker with text, never colour alone (1.4.1).',
    'The email field has a visible label and a linked error message (3.3.1). A duplicate is flagged as it is typed; an empty or malformed address only after the first submit, then live.',
    'Per-row names keep the visible word first: "Role for Ian Hyde", "Remove Ian Hyde", "Resend invite to …" (2.4.6, 2.5.3).',
    'Removing and revoking ask for a click confirmation and then offer Undo: both are reversible, so nothing has to be typed.',
  ],
};
