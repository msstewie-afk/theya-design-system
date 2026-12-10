import type { Meta, StoryObj } from '@storybook/react';
import { BarChart } from './bar-chart';
import { barChartGuidelines } from './bar-chart.guidelines';

const meta: Meta<typeof BarChart> = {
  title: 'Charts/BarChart',
  component: BarChart,
  tags: ['autodocs'],
  parameters: { guidelines: barChartGuidelines },
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof BarChart>;

export const Vertical: Story = {
  args: {
    valueStep: 4,
    data: [
      { label: 'Mon', value: 4 },
      { label: 'Tue', value: 7 },
      { label: 'Wed', value: 3 },
      { label: 'Thu', value: 8 },
      { label: 'Fri', value: 11 },
      { label: 'Sat', value: 2 },
      { label: 'Sun', value: 1 },
    ],
    ariaLabel: 'Exports per day this week, peaking Friday at 11.',
  },
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    unit: '%',
    valueStep: 10,
    data: [
      { label: 'Selene Weddings', value: 42 },
      { label: 'Helios Studio', value: 31 },
      { label: 'Eos Portraits', value: 18 },
      { label: 'Othrys Lodge', value: 9 },
    ],
    ariaLabel: 'Storage by studio, led by Selene Weddings at 42%.',
  },
};

export const Empty: Story = {
  args: { data: [], ariaLabel: 'No exports yet.' },
};
