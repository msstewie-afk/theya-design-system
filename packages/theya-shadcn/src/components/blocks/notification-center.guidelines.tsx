import type { ComponentGuidelines } from '../../docs/guidelines';

export const notificationCenterGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'A notification center made of ListItem rows, an All / Unread toggle and two filters.',
    'Pure content: the host owns the trigger and the surface — a SidePanel, a Popover from the top bar, or a page section.',
  ],
  whenNotToUse: [{ text: 'A one-off message about something just done', instead: 'toast' }],
  anatomy: [
    { part: 'Header', description: 'title and description; Mark all read (only while something is unread), Settings, Close.' },
    { part: 'Filters', description: 'Status (tone) and a renameable second filter (object), then All / Unread with the unread count.' },
    { part: 'Rows', description: 'grouped under Today / Earlier: a tone icon, the title with an unread dot, description and time, a row menu (Mark as read or unread, Dismiss with undo).' },
  ],
  doDont: [],
  a11y: [
    'Unread is a visible dot plus a hidden word, never colour alone (1.4.1).',
    'The filter result is announced by an always-mounted live line (4.1.3).',
    'Each row menu is named "Actions for {title}"; groups are named "{label} notifications".',
    'When an action removes the control just used, focus moves to the next row or the section, never to the page (2.4.3).',
    'Without a border, the host gives the surface and the list runs to its edges.',
  ],
};
