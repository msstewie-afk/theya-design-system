import type { ComponentGuidelines } from '../../docs/guidelines';

export const confirmDialogGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Irreversible actions with a high cost, where a click is too easy: deleting a client portal, an archive, an organization.',
    'With confirmValue, people type the exact name or address before the button turns on.',
  ],
  whenNotToUse: [
    { text: 'An ordinary "Are you sure?"', instead: 'AlertDialog' },
    { text: 'An action that can be undone', instead: 'ActionToast' },
  ],
  anatomy: [
    { part: 'Header', description: 'title and an optional description.' },
    { part: 'Body', description: 'your content, then the field that asks for the exact value.', optional: true },
    { part: 'Footer', description: 'Cancel and the action; the action stays off until the value matches.' },
  ],
  doDont: [],
  a11y: [
    'Focus, Escape and the dialog name come from AlertDialog; focus starts on Cancel.',
    'The field label says exactly what to type, and the action is disabled until it matches.',
    'The action label follows the tone: "Delete" for danger, "Confirm" for neutral (2.4.6).',
    'When the action removes the row that opened the dialog, focus moves to the nearest surviving region instead of being lost (2.4.3).',
  ],
};
