import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { testOnly } from '../../lib/test-only';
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

// Dashboard: 30 days of new orders against cancellations (Lumendesk, System overview).
const ORDERS = [31, 34, 29, 36, 38, 33, 30, 35, 37, 41, 39, 36, 34, 38, 42, 40, 37, 39, 43, 45, 41, 38, 40, 44, 46, 43, 41, 44, 47, 48];
const CANCELLED = [1, 0, 2, 1, 1, 0, 2, 1, 0, 1, 2, 1, 1, 0, 1, 2, 1, 1, 0, 1, 1, 2, 1, 4, 5, 3, 2, 1, 2, 3];
const MONTH = ORDERS.map((o, i) => ({ label: `Nov ${i + 1}`, orders: o, cancelled: CANCELLED[i] }));

/** Series tone: the measure the block is about in primary, the partner measure in neutral. */
export const SeriesTones: Story = {
  args: {
    data: MONTH,
    series: [
      { key: 'orders', name: 'New orders', tone: 'primary' },
      { key: 'cancelled', name: 'Cancellations', tone: 'neutral' },
    ],
    yStep: 10,
    ariaLabel: 'New orders over 30 days, rising from 31 to 48; cancellations stay low.',
  },
};

/** Band + event + out-of-range + end labels, at full size (30 points, two series). */
export const Dashboard: Story = {
  name: 'Dashboard: band, event, out of range',
  args: {
    data: MONTH,
    series: [
      { key: 'orders', name: 'New orders', tone: 'neutral', endLabel: 'new' },
      { key: 'cancelled', name: 'Cancellations', tone: 'primary', alertAbove: 2, endLabel: 'cancelled' },
    ],
    yStep: 10,
    band: { from: 0, to: 2, label: 'Usual cancellations' },
    events: [{ label: 'Nov 24', text: 'web-03 down' }],
    endLabels: true,
  },
  play: testOnly(async ({ canvasElement }) => {
    const img = within(canvasElement).getByRole('img');
    const name = img.getAttribute('aria-label') ?? '';
    await expect(name).toMatch(/Cancellations above 2 at Nov 24, Nov 25, Nov 26, Nov 30/);
    await expect(name).toMatch(/Usual cancellations 0–2/);
    await expect(name).toMatch(/web-03 down \(Nov 24\)/);
    // End labels never overlap.
    const labels = [...canvasElement.querySelectorAll('[data-slot=line-chart-end-labels] > span')].map((el) => el.getBoundingClientRect());
    await expect(labels).toHaveLength(2);
    const [a, b] = labels.sort((x, y) => x.top - y.top);
    await expect(a.bottom).toBeLessThanOrEqual(b.top + 1);
  }),
};

/** End labels without the y axis: the values are at the line ends. */
export const EndLabelsNoAxis: Story = {
  args: {
    data: MONTH,
    series: [
      { key: 'orders', name: 'New orders', tone: 'primary', endLabel: 'new' },
      { key: 'cancelled', name: 'Cancellations', tone: 'danger', endLabel: 'cancelled' },
    ],
    yStep: 10,
    height: 180,
    showYAxis: false,
    legend: false,
    endLabels: true,
    ariaLabel: 'New orders rising to 48 a day; 3 cancellations on the last day.',
  },
};

/**
 * A reference series (issue #173): the previous period as a second series with
 * `tone="neutral"` — drawn in the quiet text colour and, with `seriesPatterns`
 * (default), dashed; the legend and tooltip repeat the dash.
 */
export const ReferenceSeries: Story = {
  name: 'Reference series (last month, dashed)',
  args: {
    data: Array.from({ length: 12 }, (_, i) => ({ label: `${i * 2 + 1}`, now: Math.round(40 + i * 18 + (i % 3) * 6), last: Math.round(35 + i * 16 + ((i + 1) % 4) * 5) })),
    series: [
      { key: 'now', name: 'Revenue this month', tone: 'primary' },
      { key: 'last', name: 'Last month', tone: 'neutral' },
    ],
    yStep: 50,
    unit: '€',
    ariaLabel: 'Revenue to date runs ahead of last month from day 5',
  },
};
