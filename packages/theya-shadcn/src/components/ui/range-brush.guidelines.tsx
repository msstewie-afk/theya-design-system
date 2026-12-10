import type { ComponentGuidelines } from '../../docs/guidelines';

export const rangeBrushGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Selecting a range along an ordered X axis to zoom or filter: "show views from Aug 3 to Aug 6".',
    'Wraps an AreaChart, LineChart or BarChart (or a composed Recharts chart); show the chosen interval as text outside, with a way to clear it.',
  ],
  whenNotToUse: [
    { text: 'Categories without an order (studios, teams)', instead: 'Filter, or toggles in the legend' },
    { text: 'Exact dates', instead: 'DateRangePicker' },
  ],
  anatomy: [
    { part: 'Band', description: 'the selection, in chart colour 01: translucent fill, fully opaque edges (1.4.11).' },
    { part: 'Keyboard cursor', description: 'a one-category frame, shown only while focused.' },
  ],
  doDont: [],
  a11y: [
    'One tab stop: arrows move the cursor, Shift + arrows extend from where Shift was first held, Home / End jump to the ends, Escape clears (2.1.1).',
    'The cursor position and the selection are announced politely.',
    'The chart itself is drawn for the eyes; where the data matters, give it a text alternative such as a table.',
  ],
};
