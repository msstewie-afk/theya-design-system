import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { StatusStrip, type StatusStripCell } from './status-strip';
import { statusStripGuidelines } from './status-strip.guidelines';
import { testOnly } from '../../lib/test-only';

const RUNS: StatusStripCell[] = Array.from({ length: 24 }, (_, i) => ({
  label: `${String(i).padStart(2, '0')}:00`,
  status: i === 7 || i === 15 ? 'failed' : i === 20 ? 'none' : 'ok',
  count: i === 7 ? 3 : 1,
}));

/** StatusStrip — a run timeline: equal cells, ok / failed with a count / no run. */
const meta = {
  title: 'Charts/StatusStrip',
  component: StatusStrip,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'N equal cells, each ok, failed (with its count) or empty; read as a list.' } },
    layout: 'centered',
    guidelines: statusStripGuidelines,
  },
  decorators: [
    (Story) => (
      <div className="w-[520px] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
  args: { cells: RUNS, ariaLabel: 'Automation runs, last 24 hours' },
} satisfies Meta<typeof StatusStrip>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Automation runs by hour: two failed hours (3 and 1 failures), one hour with no run. */
export const Default: Story = {
  play: testOnly(async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: /Automation runs, last 24 hours\. 2 of 24 with failures/ });
    const items = within(list).getAllByRole('listitem');
    await expect(items).toHaveLength(24);
    await expect(items[7]).toHaveTextContent('07:00, 3 failed');
    // The count is visible in the failed cell, not colour alone.
    await expect(items[7].querySelector('[aria-hidden=true]')?.textContent).toBe('3');
    await expect(items[0]).toHaveTextContent('00:00, OK');
    await expect(items[20]).toHaveTextContent('20:00, No runs');
  }),
};

/** All ok: the summary says so. */
export const AllOk: Story = { args: { cells: RUNS.map((c) => ({ ...c, status: 'ok' as const })), ariaLabel: 'Backups, last 24 hours' } };
