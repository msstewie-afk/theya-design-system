import type { ComponentGuidelines } from '../../docs/guidelines';

export const timeFieldGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'One time of day: a pick-up, a reminder, a meeting start. People type it or pick it from a list.',
    'When the usual answers fall on a grid (every 15 or 30 minutes) but any exact time should still be accepted.',
    'Inside a larger picker: DateTimePicker and TimeRangePicker are built on it.',
  ],
  whenNotToUse: [
    { text: 'A start and an end time', instead: 'TimeRangePicker' },
    { text: 'A date together with a time', instead: 'DateTimePicker' },
    { text: 'A length of time (25 minutes, 2 hours), not a time of day', instead: 'NumberField' },
  ],
  anatomy: [
    { part: 'Field', description: 'the Combobox input: type a time or filter the list.' },
    { part: 'List', description: 'times from min to max every step minutes, plus a typed time between the steps, in order.' },
    { part: 'Reason', description: 'hidden text with why an entry was refused, when no message is shown under the field.', optional: true },
  ],
  doDont: [],
  a11y: [
    'Keyboard, filtering and announcements come from Combobox.',
    'Name it with a visible Label through aria-labelledby, or aria-label when there is no room for one.',
    'A refused entry never disappears silently: the field becomes invalid and the reason stays attached as its description until a valid time is picked (3.3.1).',
    'With onInvalidInput, show the reason in a FieldError under the field and link it with aria-describedby; the field then does not announce it a second time.',
  ],
};
