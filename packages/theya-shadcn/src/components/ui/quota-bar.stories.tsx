import type { Meta, StoryObj } from '@storybook/react';
import { QuotaBar } from './quota-bar';
import { quotaBarGuidelines } from './quota-bar.guidelines';

const meta: Meta<typeof QuotaBar> = {
  title: 'Status & Feedback/QuotaBar',
  component: QuotaBar,
  tags: ['autodocs'],
  parameters: {
    guidelines: quotaBarGuidelines,
    docs: {
      description: {
        component:
          'One total split into up to four labelled parts — storage by type, downloads by gallery, seats by role — with a text legend. Against a limit, the rest of the track stays free.',
      },
    },
  },
  argTypes: {
    segments: { control: false, description: 'label, value and an optional colour variable.' },
    total: { description: 'Denominator for the widths. Defaults to the sum of the parts.' },
    showLegend: { description: 'Text legend with every label and value.' },
    formatValue: { control: false, description: 'How a value reads, e.g. "18.2 GB".' },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[420px] max-w-full">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof QuotaBar>;

/** Storage on a 384 GB plan: four kinds of files and the free space left. */
export const Default: Story = {
  args: {
    segments: [
      { label: 'RAW originals', value: 142.6 },
      { label: 'Edited exports', value: 61.3 },
      { label: 'Video', value: 38.4 },
      { label: 'Previews', value: 12.8 },
    ],
    total: 384,
    formatValue: (n) => `${n} GB`,
    showLegend: true,
  },
};

/** No limit: the parts fill the whole track (the total is their sum). */
export const SharePerClient: Story = {
  args: {
    segments: [
      { label: 'Selene Weddings', value: 212 },
      { label: 'Helios Studio', value: 148 },
      { label: 'Eos Portraits', value: 86 },
      { label: 'Othrys Lodge', value: 31 },
    ],
    formatValue: (n) => `${n} GB`,
    showLegend: true,
  },
};

/** Without the legend: only where the values already sit beside the bar as text. */
export const LegendHidden: Story = {
  args: {
    segments: [
      { label: 'Editorial', value: 612 },
      { label: 'Commercial', value: 248 },
      { label: 'Print', value: 96 },
    ],
    total: 1000,
    formatValue: (n) => `${n} licenses`,
    showLegend: false,
  },
};
