import { C, type ComponentGuidelines } from '../../docs/guidelines';

export const lineChartGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Several trends over the same time, up to five: downloads against views, this week against last.',
    <>A dashboard trend with context: a normal band (<C>band</C>), what happened when (<C>events</C>), where a line left the band (<C>alertAbove</C>), and the latest values at the line ends (<C>endLabels</C>).</>,
  ],
  whenNotToUse: [
    { text: 'One series where volume matters', instead: 'AreaChart' },
    { text: 'More than five series', instead: 'several small charts, or let people pick series' },
    { text: 'Categories without an order', instead: 'BarChart' },
  ],
  anatomy: [
    { part: 'Lines', description: <>2 px, smoothed; each series the next chart colour plus its own dash, or a semantic <C>tone</C> (primary for the series the block is about, neutral for context, danger · warning · success · info).</> },
    { part: 'Normal band', description: <>a quiet filled range behind the lines (<C>band</C>), named in the legend.</>, optional: true },
    { part: 'Event markers', description: <>a dashed vertical line with a short label (<C>events</C>).</>, optional: true },
    { part: 'Out of range', description: <>the part of a line above <C>alertAbove</C>, in danger, 3 px, with a dot where it ends.</>, optional: true },
    { part: 'End labels', description: <>value and short text at each line end (<C>endLabels</C>, <C>series[].endLabel</C>), spread so they never overlap; works without the y axis.</>, optional: true },
    { part: 'Legend', description: 'repeats each series name next to its key (colour and dash).', optional: true },
  ],
  doDont: [],
  a11y: [
    'One image with a name: write the takeaway. Without one, a summary gives each series\' range.',
    'Series differ without colour: dashes, repeated in the legend and tooltip (1.4.1). With seriesPatterns off, only the legend tells them apart.',
    'The legend is hidden from screen readers; the summary carries it.',
    'The built summary also names the band, each event with its point, and where a line went above its alert value; end labels are hidden from screen readers (the summary has the values).',
    'Tones are icon tokens (text-subtler for neutral): every line is at least 3:1 against the surface in light and dark. Out of range is not colour-only: the line is thicker and ends with a dot.',
  ],
};
