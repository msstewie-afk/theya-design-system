import { C, type ComponentGuidelines } from '../../docs/guidelines';
import { BulletChart } from './bullet-chart';
import { Meter } from './meter';

export const bulletChartGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'How much now, against a target and against last period: month to date against last month, sales against quota.',
    <>A dashboard figure that needs a target tick or a projection (“on pace for”).</>,
  ],
  whenNotToUse: [
    { text: 'How full something is, with limits', instead: 'Meter' },
    { text: 'A trend over time', instead: 'LineChart / Sparkline' },
    { text: 'How far along a running task is', instead: 'Progress' },
  ],
  anatomy: [
    { part: 'Track', description: <>the whole scale (<C>max</C>), e.g. last month’s total.</> },
    { part: 'Value bar', description: <><C>value</C> to date; <C>tone</C> primary, or success / warning / danger for ahead / at risk / behind.</> },
    { part: 'Projection', description: <>a lighter, dash-outlined extension to <C>projected</C>.</>, optional: true },
    { part: 'Target tick', description: <>a line at <C>target</C>, e.g. last month by this day.</>, optional: true },
    { part: 'Ranges', description: <>2–3 qualitative zones (<C>ranges</C>), labelled under the bar.</>, optional: true },
    { part: 'Figures', description: <>up to 3 (<C>figures</C>): value on top, label under it.</>, optional: true },
  ],
  doDont: [
    {
      do: {
        example: (
          <div className="w-72">
            <BulletChart
              value={412}
              max={829}
              target={389}
              projected={913}
              figures={[
                { label: 'So far', value: 412 },
                { label: 'Last month by today', value: 389 },
                { label: 'On pace for', value: 913 },
              ]}
            />
          </div>
        ),
        caption: 'The figures say what the tick and the projection mean.',
      },
      dont: {
        example: (
          <div className="w-72">
            <Meter value={412} max={829} label="Revenue" />
          </div>
        ),
        caption: 'A Meter has no target or pace: “412 of 829” says nothing about being ahead.',
      },
    },
  ],
  a11y: [
    <>The bar is <C>role="img"</C> with a sentence: value of max, target, projection, range. Pass <C>ariaLabel</C> for a better sentence (“December €412,300 so far; November had €389,000 by this day”).</>,
    'Figures stay plain text (a description list), so their values are read as they are shown.',
    'Every part is at least 3:1 against the surface in light and dark; the projection is outlined, the target is a line — neither is colour-only.',
  ],
};
