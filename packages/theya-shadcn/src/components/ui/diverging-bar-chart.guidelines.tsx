import { C, type ComponentGuidelines } from '../../docs/guidelines';
import { DivergingBarChart } from './diverging-bar-chart';

const WEEK = [
  { label: 'Mon', up: 18, down: 2 },
  { label: 'Tue', up: 24, down: 3 },
  { label: 'Wed', up: 15, down: 6 },
  { label: 'Thu', up: 21, down: 1 },
  { label: 'Fri', up: 27, down: 4 },
];

export const divergingBarChartGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Two measures that pull in opposite directions, per period: new orders and cancellations, sign-ups and churn, deposits and withdrawals.',
    'When the comparison per period matters more than the totals.',
  ],
  whenNotToUse: [
    { text: 'Several measures in the same direction', instead: 'BarChart' },
    { text: 'A trend over many points', instead: 'LineChart' },
    { text: 'One value against a target', instead: 'BulletChart' },
  ],
  anatomy: [
    {
      part: 'Zero line',
      description: 'through the middle; up bars grow above it, down bars below.',
    },
    {
      part: 'Bars',
      description: (
        <>
          one scale for both sides; chart series 1 up, series 2 down. Pass <C>down</C> values as positive numbers.
        </>
      ),
    },
    {
      part: 'Value labels',
      description: (
        <>
          at each bar’s end, up to <C>labelLimit</C> periods (14).
        </>
      ),
      optional: true,
    },
    {
      part: 'Legend',
      description: 'colour and direction (↑ / ↓) for each measure.',
    },
    {
      part: 'Table',
      description: (
        <>
          visually hidden: every period and both values, captioned with <C>ariaLabel</C> or a built summary.
        </>
      ),
    },
  ],
  doDont: [
    {
      do: {
        example: (
          <div className="w-72">
            <DivergingBarChart data={WEEK} upName="New orders" downName="Cancellations" height={160} />
          </div>
        ),
        caption: 'Opposite measures on one zero line, one scale.',
      },
      dont: {
        example: (
          <div className="w-72">
            <DivergingBarChart data={WEEK.map((d) => ({ ...d, down: d.down * 10 }))} upName="Orders" downName="Revenue, €" height={160} />
          </div>
        ),
        caption: 'Two measures in different units on one scale.',
      },
    },
  ],
  a11y: [
    'The drawing is hidden from assistive tech; a hidden table carries every value.',
    'Direction (above / below the line) and the legend tell the measures apart, not colour alone.',
    'Bars use chart series colours, 3:1 or more against the page and cards.',
  ],
};
