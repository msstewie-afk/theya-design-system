import type { ComponentGuidelines } from '../../docs/guidelines';

export const barChartGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'One value compared across categories: storage per studio, exports per day, photos per album.',
    'Horizontal for a ranking with long labels.',
  ],
  whenNotToUse: [
    { text: 'Parts of a whole', instead: 'DonutChart' },
    { text: 'Continuous time with many points', instead: 'AreaChart or LineChart' },
    { text: 'Several series per category', instead: 'LineChart or separate charts' },
  ],
  anatomy: [
    { part: 'Bars', description: 'one brand fill (chart colour 01), 5 px rounded ends on the growing side; up to 48 px wide (22 px horizontal).' },
    { part: 'Grid and labels', description: 'light lines on the value steps; muted, small labels, thinned to fit.' },
  ],
  doDont: [],
  a11y: [
    'One image with a name: write the takeaway ("Storage by studio, Selene Weddings leads with 42 %"). Without one, a summary names the leader.',
    'One colour that means nothing, so no legend.',
    'The tooltip is pointer-only: keep the key number in the text next to the chart.',
  ],
};
