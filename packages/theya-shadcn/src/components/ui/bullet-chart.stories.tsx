import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { BulletChart } from './bullet-chart';
import { bulletChartGuidelines } from './bullet-chart.guidelines';
import { testOnly } from '../../lib/test-only';

const EUR: Intl.NumberFormatOptions = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 };

/**
 * BulletChart — a target meter: the value to date against a track (last
 * period), with an optional target tick, projection, qualitative ranges and a
 * figures row. One scale for every part.
 */
const meta = {
  title: 'Charts/BulletChart',
  component: BulletChart,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'How much now, against a target and against last period — value, target tick, projection, ranges and figures on one scale.',
      },
    },
    layout: 'centered',
    guidelines: bulletChartGuidelines,
  },
  decorators: [
    (Story) => (
      <div className="w-[420px] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    tone: { control: 'inline-radio', options: ['primary', 'success', 'warning', 'danger'], description: 'Value bar tone.' },
    size: { control: 'inline-radio', options: ['sm', 'md'], description: 'Bar height: sm 8px, md 12px.' },
  },
  args: { value: 412300, max: 829000, target: 389000, projected: 912950, format: EUR },
} satisfies Meta<typeof BulletChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Billing on a dashboard at its largest numbers: December so far against November. */
export const MonthToDate: Story = {
  name: 'Month to date vs last month',
  args: {
    value: 412300,
    max: 829000,
    target: 389000,
    projected: 912950,
    format: EUR,
    figures: [
      { label: 'December so far', value: 412300 },
      { label: 'November by this day', value: 389000 },
      { label: 'On pace for, against €829,000 in November', value: 912950 },
    ],
  },
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole('img');
    await expect(img.getAttribute('aria-label')).toMatch(/of .*829,000.*target .*389,000.*on pace for .*912,950/);
    // Figures stay plain text: the value of each is readable outside the image.
    await expect(canvas.getByText('November by this day')).toBeInTheDocument();
    // Values stay on one line and share one baseline, even when a label wraps.
    const values = [...canvasElement.querySelectorAll('[data-slot=bullet-chart-figures] dd')];
    for (const dd of values) await expect(dd.getBoundingClientRect().height).toBeLessThan(28);
    const tops = values.map((dd) => Math.round(dd.getBoundingClientRect().top));
    await expect(new Set(tops).size).toBe(1);
  }),
};

/** Few's qualitative zones behind a half-height value bar. */
export const WithRanges: Story = {
  args: {
    value: 72,
    max: 100,
    target: 80,
    projected: undefined,
    format: { style: 'decimal' },
    ranges: [
      { to: 50, label: 'Poor' },
      { to: 75, label: 'OK' },
      { to: 100, label: 'Good' },
    ],
  },
  play: testOnly(async ({ canvasElement }) => {
    const img = within(canvasElement).getByRole('img');
    await expect(img.getAttribute('aria-label')).toMatch(/72 of 100, target 80, in the OK range/);
  }),
};

/** Tone says ahead / at risk / behind; the figures and the target still say it in numbers. */
export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      {(['primary', 'success', 'warning', 'danger'] as const).map((tone) => (
        <BulletChart key={tone} {...args} tone={tone} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <BulletChart {...args} size="sm" />
      <BulletChart {...args} size="md" />
    </div>
  ),
};

/** Value and track only. */
export const Minimal: Story = {
  args: { value: 61, max: 100, target: undefined, projected: undefined, format: { style: 'decimal' } },
};
