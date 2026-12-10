import type { ComponentGuidelines } from '../../docs/guidelines';

export const sparklineGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'The shape of a series next to its number: in a Stat card, a table cell, a list row.',
    'No axes, grid or tooltip on purpose: the exact figures belong in the text beside it.',
  ],
  whenNotToUse: [
    { text: 'People need values, axes or comparisons', instead: 'AreaChart or LineChart' },
    { text: 'There is no number next to it', instead: 'show the number, or use a full chart' },
  ],
  anatomy: [
    { part: 'Line', description: '1.75 px, smoothed, in the tone\'s icon colour.' },
    { part: 'Area', description: 'a soft gradient under the line, fading to transparent.', optional: true },
    { part: 'Last point', description: 'a dot on the latest value, ringed in the surface colour.', optional: true },
  ],
  doDont: [],
  a11y: [
    'One image with a name; the inner SVG is hidden.',
    'Name the metric and the takeaway ("Uptime rising over the last 7 days"). Without a name it reads the line: from, to, low and high.',
    'Line colours are icon tokens, at least 3:1 against the surface in both themes (1.4.11).',
    'No tooltip and no pointer interaction: keep the number in the text next to it.',
  ],
};
