import type { ComponentGuidelines } from '../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs.
export const entityFormGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['Creating or editing one thing from a list of field definitions: a gallery, a project, a client.'],
  whenNotToUse: [
    { text: 'A flow over several steps', instead: 'SetupFlow' },
    { text: 'Editing one value in place', instead: 'InlineEdit' },
    { text: 'Account settings in sections', instead: 'Preferences' },
  ],
  anatomy: [
    { part: 'Header', description: 'h2 title and a line of description.' },
    { part: 'Sections', description: 'h3 title, description and fields; a rule between sections.' },
    { part: 'Fields', description: 'text, email, password, textarea, number, select (up to 5 options as radios, more as a Select) and checkbox; `switch` is deprecated here and renders a checkbox.' },
    { part: 'Actions', description: 'Cancel (with `onCancel`) and Save with a spinner while saving; full width on a phone.' },
  ],
  doDont: [],
  a11y: [
    'With two or more errors after submit, a summary Alert lists links to the fields and takes focus; with one, focus goes to that field.',
    'The error text is part of the control\'s description, so it is read again when the field is revisited (3.3.1).',
    'Numbers start empty: an untouched required number says it is required instead of sending 0.',
    'Email errors name the actual problem; an empty optional email passes.',
  ],
};
