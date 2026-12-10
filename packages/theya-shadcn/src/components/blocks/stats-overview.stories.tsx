import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { StatsOverview } from './stats-overview';
import { statsOverviewGuidelines } from './stats-overview.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof StatsOverview> = {
  title: 'Patterns: App/StatsOverview',
  component: StatsOverview,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: statsOverviewGuidelines,
    docs: {
      description: {
        component: 'The first screen of an account: what needs attention first, then the key numbers, gallery views, usage and recent activity.',
      },
    },
  },
  argTypes: {
    title: { description: 'Page heading.' },
    summary: { description: 'Subtitle line below the title.' },
    attention: { control: false, description: 'Worst-first items needing action; the lede. Empty = healthy state.' },
    attentionTotal: { description: 'Total count the attention badge is "n of" (e.g. all galleries).' },
    stats: { control: false, description: 'KPI cards (renders a 2-up / lg:4-up grid).' },
    requests: { control: false, description: 'AreaChart data points for the gallery-views chart.' },
    requestsAriaLabel: { description: 'Accessible label for the gallery-views chart.' },
    quotas: { control: false, description: 'Metered resource bars: one Progress bar each.' },
    capacity: { control: false, description: 'Breakdown of one pool, shown as a segmented QuotaBar below the quota bars.' },
    capacityTotal: { description: 'Denominator for the capacity QuotaBar segments.' },
    capacityFormat: { control: false, description: 'Custom formatter for values shown on the capacity QuotaBar.' },
    activity: { control: false, description: 'Recent-activity items, rendered as a Timeline. Hidden entirely when empty.' },
    onAttentionAction: { control: false, description: "Fires when an attention item's action button is clicked." },
    onViewAll: { control: false, description: 'Fires when the "View all" footer control is clicked (renders as a button instead of a link).' },
    viewAllHref: { description: '"View all" link target. Renders the footer as an anchor.' },
  },
};
export default meta;
type Story = StoryObj<typeof StatsOverview>;

/** Attention actions are named with their target and report the item; quotas expose their numbers. */
export const Default: Story = {
  args: { onAttentionAction: fn(), onViewAll: fn() },
};

/** Nothing to act on: the all-clear message, no "View all". */
export const Healthy: Story = {
  args: { attention: [] },
};

/** Without a handler the attention rows show no (dead) action buttons. */
export const ReadOnly: Story = {};

/** Interaction test for Default, kept apart so Default opens untouched. */
export const TestInteractions: Story = {
  args: { onAttentionAction: fn(), onViewAll: fn() },
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Investigate: othrys.aether.photo' }));
    await expect(args.onAttentionAction).toHaveBeenCalledWith(expect.objectContaining({ id: 'othrys.aether.photo' }));
    await userEvent.click(canvas.getByRole('button', { name: 'View all' }));
    await expect(args.onViewAll).toHaveBeenCalled();
    await expect(canvas.getByRole('progressbar', { name: 'Storage: 346 GB of 384 GB, 90 percent, near limit' })).toBeVisible();
  }),
};
