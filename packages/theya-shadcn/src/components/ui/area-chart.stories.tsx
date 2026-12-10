import type { Meta, StoryObj } from '@storybook/react';
import { AreaChart } from './area-chart';
import { areaChartGuidelines } from './area-chart.guidelines';

const meta: Meta<typeof AreaChart> = {
  title: 'Charts/AreaChart',
  component: AreaChart,
  tags: ['autodocs'],
  parameters: { guidelines: areaChartGuidelines },
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof AreaChart>;

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEK = [3.0, 4.2, 3.6, 5.1, 6.4, 4.8, 4.0].map((value, i) => ({ label: DAYS[i], value }));
const FORTNIGHT = [2.1, 2.8, 2.5, 3.4, 3.0, 3.9, 3.3, 4.6, 4.1, 5.2, 4.7, 6.1, 5.4, 5.9].map((value, i) => ({ label: String(i + 1), value }));
const STORAGE = [40, 50, 57, 60, 63, 69, 78, 88, 96, 100, 103, 108].map((value, i) => ({ label: String(i + 1), value }));

const PORTAL = [1.2, 1.4, 1.3, 1.6, 2.0, 1.5, 1.1];
const LINK = [2.1, 2.3, 2.6, 2.8, 3.2, 2.4, 2.0];
const EMBED = [0.6, 0.7, 0.5, 0.9, 1.1, 0.8, 0.6];
const SOURCES = DAYS.map((label, i) => ({ label, portal: PORTAL[i], link: LINK[i], embed: EMBED[i] }));
const SOURCE_SERIES = [
  { key: 'portal', name: 'Client portal' },
  { key: 'link', name: 'Shared link' },
  { key: 'embed', name: 'Website embed' },
];

const WORK_WEEK = 'Gallery views over the work week, peaking Friday.';

export const Default: Story = { args: { data: WEEK, unit: 'k', ariaLabel: WORK_WEEK } };

export const LongSeries: Story = {
  args: { data: FORTNIGHT, unit: 'k', ariaLabel: 'Gallery views across the last 14 days, trending up.' },
};

export const OwnValueFormat: Story = {
  args: { data: STORAGE, height: 300, yStep: 20, format: (v) => `${v} GB`, ariaLabel: 'Storage used across the billing cycle, climbing steadily.' },
};

export const LayersAddUp: Story = {
  args: {
    data: SOURCES,
    series: SOURCE_SERIES,
    unit: 'k',
    ariaLabel: 'Gallery views from client portals, shared links and website embeds across the week, stacked to show the total.',
  },
};

export const LayersOverlap: Story = {
  args: {
    data: SOURCES,
    series: SOURCE_SERIES,
    stacked: false,
    unit: 'k',
    ariaLabel: 'Gallery views from client portals, shared links and website embeds across the week, overlaid for comparison.',
  },
};

export const InsidePanel: Story = {
  render: () => (
    <div className="rounded-[var(--size-border-radius-border-radius-2xl)] border border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] p-5 shadow-elevation-sm">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-body-s text-[var(--color-text-text-subtler)]">Gallery views / day</span>
          <span className="text-heading-xl font-semibold tabular-nums">6.4k</span>
        </div>
        <span className="text-body-s text-[var(--color-text-text-success)]">+12% vs last week</span>
      </div>
      <div className="mt-4">
        <AreaChart data={WEEK} unit="k" height={200} ariaLabel={WORK_WEEK} />
      </div>
    </div>
  ),
};

export const OneValue: Story = {
  args: { data: [{ label: 'Mon', value: 4.2 }], unit: 'k', ariaLabel: 'Gallery views for a single day.' },
};

export const Empty: Story = { args: { data: [], unit: 'k', ariaLabel: 'No gallery views yet.' } };

export const ChartOnly: Story = {
  args: { data: WEEK, unit: 'k', height: 120, showXAxis: false, showYAxis: false, ariaLabel: WORK_WEEK },
};

export const AxisOverPlot: Story = {
  args: { data: WEEK, unit: 'k', height: 260, floatingAxis: true, ariaLabel: WORK_WEEK },
};

export const ThinWidth: Story = {
  render: () => (
    <div className="w-[280px]">
      <AreaChart data={FORTNIGHT} unit="k" ariaLabel="Gallery views across 14 days in a narrow chart." />
    </div>
  ),
};

export const LowHeight: Story = {
  args: { data: WEEK, unit: 'k', height: 112, ariaLabel: 'Gallery views across the week in a short chart.' },
};

export const Loading: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <AreaChart data={WEEK} loading />
      <AreaChart data={SOURCES} series={SOURCE_SERIES} loading />
    </div>
  ),
};
