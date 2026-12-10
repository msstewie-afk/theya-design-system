import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import { Label } from './label';
import { TimeField, type TimeFieldProps } from './time-field';
import { timeFieldGuidelines } from './time-field.guidelines';

const meta: Meta<typeof TimeField> = {
  title: 'Date & Time/TimeField',
  component: TimeField,
  tags: ['autodocs'],
  parameters: { guidelines: timeFieldGuidelines },
};
export default meta;
type Story = StoryObj<typeof TimeField>;

/** A labelled field: the label sits above, linked by id. */
function Labelled({ id, label, ...props }: TimeFieldProps & { id: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <TimeField id={id} {...props} />
    </div>
  );
}

function WithValue() {
  const [value, setValue] = useState('');
  return (
    <div className="w-[200px]">
      <Labelled id="meta-time" label="Time" value={value} onChange={setValue} />
      <p className="font-mono text-body-xs text-[var(--color-text-text-subtler)] mt-1">value: &quot;{value}&quot;</p>
    </div>
  );
}

/** Times every 30 minutes with AM / PM; the value below is what the field reports. */
export const Default: Story = { render: () => <WithValue /> };

/** Opens on a chosen time. */
export const Preselected: Story = {
  render: () => (
    <div className="w-[200px]">
      <Labelled id="preselected-time" label="Time" defaultValue="09:30" />
    </div>
  ),
};

/** The 24-hour clock; the value is "HH:MM" either way. */
export const HourCycle24: Story = {
  render: () => (
    <div className="w-[160px]">
      <Labelled id="hourcycle24-time" label="Time" defaultValue="14:30" hourCycle={24} />
    </div>
  ),
};

/** The label written right next to the field. */
export const WithLabel: Story = {
  render: () => (
    <div className="flex flex-col gap-1 w-[200px]">
      <Label htmlFor="mtg">Meeting time</Label>
      <TimeField id="mtg" />
    </div>
  ),
};

/** A finer list: every 15 minutes. */
export const CustomStep: Story = {
  render: () => (
    <div className="w-[200px]">
      <Labelled id="customstep-time" label="Time" step={15} />
    </div>
  ),
};

/** Business hours only, 9:00 AM to 5:00 PM. */
export const MinMax: Story = {
  render: () => (
    <div className="flex w-[200px] flex-col gap-1">
      <Labelled id="minmax-business-hours" label="Business hours" min="09:00" max="17:00" />
    </div>
  ),
};

/** Not editable; the time still reads. */
export const Disabled: Story = {
  render: () => (
    <div className="w-[200px]">
      <Labelled id="disabled-time" label="Time" defaultValue="09:00" disabled />
    </div>
  ),
};

/** The list opens with every half hour of the day. */
export const TestInteractions: Story = {
  render: () => <WithValue />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open options' }));
    const list = await within(document.body).findByRole('listbox');
    await expect(within(list).getAllByRole('option')).toHaveLength(48);
    await userEvent.keyboard('{Escape}');
  },
};
