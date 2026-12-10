import type { Meta, StoryObj } from '@storybook/react';
import { Sparkline } from './sparkline';
import { sparklineGuidelines } from './sparkline.guidelines';

const meta: Meta<typeof Sparkline> = {
  title: 'Charts/Sparkline',
  component: Sparkline,
  tags: ['autodocs'],
  parameters: { layout: 'centered', guidelines: sparklineGuidelines },
};
export default meta;
type Story = StoryObj<typeof Sparkline>;

const REQUESTS = [3, 5, 4, 6, 5, 7, 9];

export const Default: Story = {
  args: { data: REQUESTS, width: 140, ariaLabel: 'Requests trending up over the last 7 days.' },
};

export const FilledGrowth: Story = {
  args: { data: [99.2, 99.5, 99.4, 99.7, 99.6, 99.9, 99.98], tone: 'success', area: true, width: 140, ariaLabel: 'Uptime trending up over the last 7 days.' },
};

export const FallingRed: Story = {
  args: { data: [4, 6, 5, 10, 9, 12, 8], tone: 'danger', width: 140, ariaLabel: 'Error rate rising slightly over the last 7 days.' },
};

export const BesideFigures: Story = {
  render: () => (
    <div className="flex w-72 items-center justify-between gap-4 rounded-[var(--size-border-radius-border-radius-2xl)] border border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] p-4 shadow-elevation-sm">
      <div className="flex flex-col">
        <span className="text-body-s text-[var(--color-text-text-subtler)]">Requests</span>
        <span className="text-heading-xs font-semibold tabular-nums">4.2M</span>
      </div>
      <Sparkline data={REQUESTS} width={140} ariaLabel="Requests trending up over the last 7 days." />
    </div>
  ),
};
