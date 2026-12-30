import { C, type ComponentGuidelines } from '../../docs/guidelines';
import { ErrorSummary } from './error-summary';

export const errorSummaryGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'After a failed submit: every problem on the page, each a link to its field, at the top, taking focus.',
    'From one error on: a one-question page has one error, and the summary is still where the person lands.',
  ],
  whenNotToUse: [
    { text: 'Checking a field while the person types', instead: 'the field’s own error' },
    { text: 'A problem that isn’t about a field (the server failed)', instead: 'Alert' },
    { text: 'A whole create / edit form with Save and Cancel', instead: 'EntityForm (uses ErrorSummary from two errors)' },
  ],
  anatomy: [
    { part: 'Region', description: <>focusable (<C>tabIndex=-1</C>), named by the title and described by the list: focus reads both once.</> },
    { part: 'Title', description: <>a heading; <C>headingLevel</C> 2–6 (default 2). Default text counts the fields, singular for one; replace it with <C>title</C>.</> },
    { part: 'List', description: <>one link per error, in field order. A link moves focus to its field (<C>id</C>); for a radio group pass the first radio’s id.</> },
  ],
  doDont: [
    {
      do: {
        example: <ErrorSummary className="w-80" focusKey={false} errors={[{ id: 'g-email', message: 'Enter an email address, like name@example.com' }]} />,
        caption: 'One error still gets the summary; the message says how to fix it.',
      },
      dont: {
        example: <ErrorSummary className="w-80" focusKey={false} errors={[{ id: 'g-email', message: 'Invalid input' }]} />,
        caption: 'A message that doesn’t say what to do.',
      },
    },
  ],
  a11y: [
    'Focus moves to the summary after each failed submit (pass a submit counter as focusKey); it is not a live region, so nothing is read twice.',
    'Use the same text as the field’s own error, so the link and the field say the same thing.',
    'WCAG 1.3.1, 1.4.1, 1.4.10, 2.4.3, 3.3.1, 4.1.2.',
  ],
};
