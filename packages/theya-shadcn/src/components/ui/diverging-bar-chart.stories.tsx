import type { Meta, StoryObj } from '@storybook/react';
import { expect } from '@storybook/test';
import { DivergingBarChart } from './diverging-bar-chart';
import { divergingBarChartGuidelines } from './diverging-bar-chart.guidelines';
import { testOnly } from '../../lib/test-only';

const MONTH = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, i) => ({ label, up: [42, 51, 38, 60, 57, 66, 48][i], down: [6, 4, 9, 5, 12, 7, 3][i] }));

/** DivergingBarChart — two opposite measures per period on one zero line, one scale. */
const meta = {
  title: 'Charts/DivergingBarChart',
  component: DivergingBarChart,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Two measures per period, one above and one below a zero line, with direct labels and a hidden table.' } },
    layout: 'centered',
    guidelines: divergingBarChartGuidelines,
  },
  decorators: [
    (Story) => (
      <div className="w-[480px] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
  args: { data: MONTH, upName: 'New orders', downName: 'Cancellations' },
} satisfies Meta<typeof DivergingBarChart>;
export default meta;
type Story = StoryObj<typeof meta>;

/** New orders against cancellations, by month (the owner dashboard). */
export const Default: Story = {
  play: testOnly(async ({ canvasElement }) => {
    const up = canvasElement.querySelectorAll<HTMLElement>('[data-slot=diverging-bar-chart-up]');
    const down = canvasElement.querySelectorAll<HTMLElement>('[data-slot=diverging-bar-chart-down]');
    // One scale: the biggest bar (66) is the tallest, and up 6 = down 6 would be the same length.
    await expect(up.length).toBe(7);
    await expect(Math.round(up[5].getBoundingClientRect().height)).toBeGreaterThan(Math.round(down[4].getBoundingClientRect().height));
    // Every value is in the hidden table.
    const table = canvasElement.querySelector('table')!;
    await expect(table.querySelectorAll('tbody tr').length).toBe(7);
    await expect(table.textContent).toContain('Cancellations');
  }),
};

/** With a takeaway as the caption. */
export const WithTakeaway: Story = { args: { ariaLabel: 'Cancellations stayed under 20% of new orders every month' } };

/** 24 hours: past `labelLimit` the values move to the table only, and every other period is labelled. */
export const ManyPeriods: Story = {
  args: {
    data: Array.from({ length: 24 }, (_, i) => ({ label: `${String(i).padStart(2, '0')}h`, up: Math.round(8 + 6 * Math.sin(i / 3) + (i % 5)), down: (i * 7) % 5 })),
    upName: 'Sign-ups',
    downName: 'Churned',
  },
};
