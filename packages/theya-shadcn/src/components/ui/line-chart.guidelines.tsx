import type { ComponentGuidelines } from '../../docs/guidelines';

export const lineChartGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['Several trends over the same time, up to five: downloads against views, this week against last.'],
  whenNotToUse: [
    { text: 'One series where volume matters', instead: 'AreaChart' },
    { text: 'More than five series', instead: 'several small charts, or let people pick series' },
    { text: 'Categories without an order', instead: 'BarChart' },
  ],
  anatomy: [
    { part: 'Lines', description: '2 px, smoothed; each series the next chart colour plus its own dash.' },
    { part: 'Legend', description: 'repeats each series name next to its key (colour and dash).', optional: true },
  ],
  doDont: [],
  a11y: [
    'One image with a name: write the takeaway. Without one, a summary gives each series\' range.',
    'Series differ without colour: dashes, repeated in the legend and tooltip (1.4.1). With seriesPatterns off, only the legend tells them apart.',
    'The legend is hidden from screen readers; the summary carries it.',
  ],
};
