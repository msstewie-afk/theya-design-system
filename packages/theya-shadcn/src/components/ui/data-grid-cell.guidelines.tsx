import type { ComponentGuidelines } from '../../docs/guidelines';

export const dataGridCellGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Every cell of a DataGrid column, and values in DetailsGrid: one vocabulary with the house rules fixed once.',
    'Status is a dot and a word, identifiers are mono, quota, sparkline and slider always say their number.',
  ],
  whenNotToUse: [{ text: 'Layout outside a table or details grid', instead: 'the component itself (Badge, StatusDot, TextField…)' }],
  anatomy: [
    { part: 'Box', description: 'one row tall, content centred; heights come from variables DataGrid declares. Plain text kinds sit in the tight row, the rest in the tall one.' },
    { part: 'Content', description: 'text, mono, primary, status, badge, usage, sparkline, the editable kinds, selector, menu or custom.' },
  ],
  doDont: [],
  a11y: [
    'Editable kinds need a label naming the row ("Licence, Golden hour"); it is not shown.',
    'Errors are a visible message tied to the control, not only a red border (3.3.1).',
    'Read-only stays in the tab order; reveal-on-hover controls also appear on focus.',
    'Truncated text shows the full value in a tooltip that opens on focus and closes with Escape (1.4.13).',
  ],
};
