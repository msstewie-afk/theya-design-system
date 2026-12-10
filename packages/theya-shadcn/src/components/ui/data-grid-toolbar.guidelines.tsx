import type { ComponentGuidelines } from '../../docs/guidelines';

export const dataGridToolbarGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'The bar above a DataGrid with selection, with "select all" moved out of the header.',
    'At rest: a checkbox, a result count and a search filter. With a selection: the count, bulk actions and Clear on the primary fill.',
  ],
  whenNotToUse: [{ text: 'A table without selection', instead: 'a filter above the table, no toolbar' }],
  anatomy: [
    { part: 'Checkbox', description: 'select all; it stays in place in both states.' },
    { part: 'Count', description: '"N selected", announced on every change.', optional: true },
    { part: 'Actions', description: 'as many inline as fit; the rest in a "more" menu.', optional: true },
  ],
  doDont: [],
  a11y: [
    'The actions are a real toolbar: one tab stop, arrows between actions. The rest state is not, on purpose: the filter has its own keyboard.',
    'The count is announced politely about 0.7 s after each change, the first selection included (4.1.3).',
    'After switching states focus lands on the checkbox, which sits in the same place.',
    'Disabled actions stay in place and explain why in a tooltip reachable by keyboard.',
  ],
};
