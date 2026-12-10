import type { Meta, StoryObj } from '@storybook/react';
import { DonutChart } from './donut-chart';
import { donutChartGuidelines } from './donut-chart.guidelines';

const STORAGE = [
  { label: 'RAW files', value: 62 },
  { label: 'JPEGs', value: 32 },
  { label: 'Exports', value: 18 },
];

/**
 * DonutChart — a proportional part-of-whole ring (up to 7 slices). Slices
 * cycle the shared chart palette (--color-bg-chart-01..07), the center
 * shows the total, and the legend repeats each slice's name + value +
 * percent beside its swatch, so meaning never rides on color alone. Give
 * the wrapper a width; the ring height is a prop. Pass an `ariaLabel`
 * summarizing the split (the chart is exposed as one `role="img"`).
 */
const meta = {
  title: 'Charts/DonutChart',
  component: DonutChart,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "Shows the parts of one whole, up to seven slices, with the total in the center. The legend repeats every name, value and percent, so color is never the only cue.",
      },
    },
    guidelines: donutChartGuidelines, layout: 'padded',
  },
  argTypes: {
    data: { control: false, description: '{ label, value } slices (up to 7).' },
    height: { control: { type: 'number' }, description: 'Ring area height in px (width is fluid).' },
    unit: { control: 'text', description: 'Suffix on the default formatter (e.g. " GB").' },
    format: { control: false, description: 'Custom value formatter; overrides `unit`.' },
    centerLabel: { control: 'text', description: 'Caption under the center number.' },
    centerValue: { control: 'text', description: 'Override the center number (defaults to the sum).' },
    legend: { control: 'boolean', description: 'Show the slice legend.' },
    thickness: {
      control: 'radio',
      options: ['default', 'thin'],
      description: 'Ring band width — "thin" for a slim indicator ring beside a headline metric.',
    },
    layout: {
      control: 'radio',
      options: ['vertical', 'horizontal'],
      description: 'Legend below the ring (default) or beside it.',
    },
    slicePatterns: { control: 'boolean', description: 'Fill slices after the first with patterns as well as colors (WCAG 1.4.1).' },
    loading: { control: 'boolean', description: 'Show the first-load skeleton instead of the chart.' },
    ariaLabel: { control: 'text', description: 'Accessible summary of the breakdown.' },
    className: { control: false, description: 'Class on the root element.' },
  },
  args: {
    data: STORAGE,
    height: 200,
    unit: ' GB',
    centerLabel: 'Storage',
    legend: true,
    ariaLabel: 'Storage by file type: RAW files 62 GB, JPEGs 32 GB, exports 18 GB.',
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[420px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Three environments, total in the center; hover a slice for value + percent. */
export const Default: Story = {};

/** Legend beside the ring instead of below it, once the container has room (`@min-[22rem]/donut`). */
/** `slicePatterns`: slices after the first also get a fill pattern, so they can be told apart without color (print, color-blind readers). The legend keys show the same patterns. */
export const SlicePatterns: Story = {
  name: 'Slice patterns',
  args: { slicePatterns: true, layout: 'horizontal' },
};

export const Horizontal: Story = {
  args: { layout: 'horizontal' },
};

/** Percent unit with an overridden center value. */
export const PercentValues: Story = {
  name: 'Percent values',
  args: {
    data: [
      { label: 'Used', value: 68 },
      { label: 'Free', value: 32 },
    ],
    unit: '%',
    centerLabel: 'Used',
    centerValue: '68%',
    ariaLabel: 'Storage usage: 68% used, 32% free.',
  },
};

/** No legend: rely on the center total + the role="img" summary (e.g. when the legend lives elsewhere in the card). */
export const LegendHidden: Story = {
  name: 'Legend hidden',
  args: { legend: false },
};

/** A slim indicator ring for a compact widget (e.g. beside a headline metric). */
export const SlimRing: Story = {
  args: { thickness: 'thin' },
};

/**
 * First-load state: a skeleton ring + one legend placeholder per slice
 * already in `data` (falls back to 3 when `data` is empty), sized from
 * `height`/`thickness`/`layout` — shown here at the defaults, and
 * combined with a thin ring + horizontal (legend-beside-ring) layout.
 */
export const Loading: Story = {
  parameters: { controls: { exclude: ['loading', 'thickness', 'layout'] } },
  render: (args) => (
    <div className="flex flex-wrap items-start gap-8">
      {[{}, { thickness: 'thin', layout: 'horizontal' } as const].map((shape, i) => (
        <div key={i} className="w-[280px] max-w-full">
          <DonutChart {...args} {...shape} loading />
        </div>
      ))}
    </div>
  ),
};
