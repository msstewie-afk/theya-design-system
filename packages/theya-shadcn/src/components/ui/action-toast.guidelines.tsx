import type { ComponentGuidelines } from '../../docs/guidelines';

export const actionToastGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'A destructive action that can wait a few seconds before it is final: deleting a file, archiving a gallery, removing a member.',
    'Instead of a confirmation dialog for frequent, low-risk deletions: act at once, offer Undo.',
  ],
  whenNotToUse: [
    { text: 'The action cannot be held back (data erased, e-mail sent, payment made)', instead: 'ConfirmDialog' },
    { text: 'A plain "Saved" confirmation', instead: 'toast.success' },
  ],
  anatomy: [
    { part: 'Icon', description: 'a trash can by default; decorative.', optional: true },
    { part: 'Title', description: 'what was done, with a thin bar under it that drains over the grace period.' },
    { part: 'Description', description: 'the object, when the title does not name it.', optional: true },
    { part: 'Undo', description: 'the only button. There is no close button: closing would commit the action early.' },
  ],
  doDont: [],
  a11y: [
    'The Toaster announces it politely.',
    'The default window is 10 seconds, so Undo can be reached by keyboard or screen reader; pass the person\'s "more time" setting into duration (2.2.1).',
    'Hovering or focusing the toasts pauses the timer and the bar.',
    'The bar is hidden from screen readers and drawn at 60 % opacity of the text colour, enough contrast on every toast surface (1.4.11).',
    'After Undo, put the object back where it was, and focus it again if it had focus.',
  ],
};
