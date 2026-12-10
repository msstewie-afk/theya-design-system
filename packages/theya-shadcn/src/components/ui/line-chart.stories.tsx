import type { Meta, StoryObj } from '@storybook/react';
import { LineChart } from './line-chart';
import { lineChartGuidelines } from './line-chart.guidelines';

const meta: Meta<typeof LineChart> = {
  title: 'Charts/LineChart',
  component: LineChart,
  tags: ['autodocs'],
  parameters: { guidelines: lineChartGuidelines },
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof LineChart>;

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DOWNLOADED = [32, 41, 38, 52, 61, 44, 36];
const OPENED = [51, 55, 60, 64, 72, 58, 54];
const FAVORITED = [19, 25, 23, 31, 37, 26, 22];
const WEEK = DAYS.map((label, i) => ({ label, downloaded: DOWNLOADED[i], opened: OPENED[i], favorited: FAVORITED[i] }));

const TWO = [
  { key: 'downloaded', name: 'Downloaded' },
  { key: 'opened', name: 'Opened' },
];

export const PairOfLines: Story = {
  args: { data: WEEK, series: TWO, unit: '%', yStep: 25, ariaLabel: 'Galleries downloaded vs opened across the week; opened runs higher.' },
};

export const ThreeLines: Story = {
  args: {
    data: WEEK,
    series: [...TWO, { key: 'favorited', name: 'Favorited' }],
    unit: '%',
    yStep: 25,
    ariaLabel: 'Galleries downloaded, opened and favorited across the week.',
  },
};

/** No name passed: the summary is built from the data. */
export const DefaultSummary: Story = {
  args: { data: WEEK, series: TWO, unit: '%', yStep: 25 },
};

export const OneLine: Story = {
  args: { data: WEEK, series: [TWO[0]], unit: '%', yStep: 25, ariaLabel: 'Galleries downloaded across the week, peaking Friday.' },
};

export const LinesOnly: Story = {
  args: {
    data: WEEK,
    series: TWO,
    unit: '%',
    yStep: 25,
    height: 120,
    legend: false,
    showXAxis: false,
    showYAxis: false,
    ariaLabel: 'Galleries downloaded vs opened across the week; opened runs higher.',
  },
};
