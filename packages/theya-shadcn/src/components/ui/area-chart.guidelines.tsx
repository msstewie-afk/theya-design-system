import type { ComponentGuidelines } from '../../docs/guidelines';

export const areaChartGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'One quantity over time where volume matters: gallery views, downloads, storage used.',
    'Several series that add up to a whole (stacked) or overlap.',
  ],
  whenNotToUse: [
    { text: 'Several trends that don\'t add up', instead: 'LineChart' },
    { text: 'Categories without an order', instead: 'BarChart' },
    { text: 'A trend inside a row or card', instead: 'Sparkline' },
  ],
  anatomy: [
    { part: 'Area', description: 'a soft gradient of the series colour with a 2 px line; rest dots on the peak and the last point (single series).' },
    { part: 'Axes', description: 'value ticks from 0 to a rounded maximum, time labels thinned by width; floatingAxis puts value labels inside the plot on a chip.' },
    { part: 'Legend', description: 'series only, with each key\'s colour and dash.', optional: true },
  ],
  doDont: [],
  a11y: [
    'One image with a name: the takeaway ("Gallery views this week, peak 4.8k on Friday"). Without one, a summary gives each series\' range and peak.',
    'Series differ without colour: dashes, repeated in the legend and tooltip (1.4.1).',
    'Loading is marked busy. The tooltip is pointer-only: keep the key number in the text next to the chart.',
  ],
};
