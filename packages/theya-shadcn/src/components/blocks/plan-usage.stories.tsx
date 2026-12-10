import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { PlanUsage } from './plan-usage';
import { planUsageGuidelines } from './plan-usage.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof PlanUsage> = {
  title: 'Patterns: App/PlanUsage',
  component: PlanUsage,
  tags: ['autodocs'],
  parameters: {
    guidelines: planUsageGuidelines,
    docs: {
      description: {
        component:
          'Billing & usage in one block: the current plan with an upgrade action, KPI cards, a bar per quota with a storage breakdown, and recent invoices. Status is always a word, never only a colour.',
      },
    },
  },
  argTypes: {
    title: { description: 'Visually hidden heading that names the block.' },
    plan: { control: false, description: 'Plan name, price, renewal line and badge tone.' },
    stats: { control: false, description: 'KPI cards: label, value, hint, tone and the tone in words.' },
    quotas: { control: false, description: 'One bar per quota; from 85% the row says "near limit".' },
    storageBreakdown: { control: false, description: 'Parts of one storage pool, drawn as a single stacked bar.' },
    storageTotal: { description: 'Size of the pool. Defaults to the sum of the parts.' },
    storageUnit: { description: 'Unit for the breakdown values.' },
    invoices: { control: false, description: 'Recent invoices with a status of paid, due or failed.' },
    onUpgrade: { description: 'Shows the upgrade button. Without it there is no button.' },
    upgradeLabel: { description: 'Text of the upgrade button.' },
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof PlanUsage>;

/** A Pro plan with spend, quotas, the storage split and five invoices, one of them failed. */
export const Default: Story = { args: { onUpgrade: fn() } };

/** Storage at 92%: the row says "near limit" in words, and the bar's name says it too. */
export const NearLimit: Story = {
  args: {
    onUpgrade: fn(),
    quotas: [
      { label: 'Downloads', used: 812, total: 1000, unit: 'GB' },
      { label: 'Storage', used: 9.2, total: 10, unit: 'GB' },
      { label: 'Client seats', used: 4, total: 10 },
    ],
  },
};

/** Without `onUpgrade` there is no upgrade button rather than a dead one. */
export const WithoutUpgrade: Story = {};

/** An account with no invoices yet: the section and the separator before it are left out. */
export const NoInvoices: Story = { args: { onUpgrade: fn(), invoices: [] } };

/** On a phone the upgrade button spans the width at 44 px, and the invoice table stacks. */
export const Phone: Story = {
  args: { onUpgrade: fn() },
  parameters: { viewport: { defaultViewport: 'android360' } },
};

/** Interaction test, kept apart so Default opens untouched. */
export const TestInteractions: Story = {
  args: { onUpgrade: fn() },
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Upgrade plan' }));
    await expect(args.onUpgrade).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('progressbar', { name: 'Downloads: 812 GB of 1000 GB, 81 percent' })).toBeVisible();
    await expect(canvas.getByRole('img', { name: /^Usage by segment: Originals 148 GB/ })).toBeVisible();
    await expect(canvas.getByText('Failed')).toBeVisible();
  }),
};
