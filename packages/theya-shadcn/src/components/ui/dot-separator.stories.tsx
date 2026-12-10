import type { Meta, StoryObj } from '@storybook/react';
import { DotSeparator } from './dot-separator';
import { dotSeparatorGuidelines } from './dot-separator.guidelines';

const meta: Meta<typeof DotSeparator> = {
  title: 'Labels/DotSeparator',
  component: DotSeparator,
  tags: ['autodocs'],
  parameters: { guidelines: dotSeparatorGuidelines, layout: 'centered' },
};
export default meta;
type Story = StoryObj<typeof DotSeparator>;

/** A file's name, size and studio on one line. */
export const Default: Story = {
  render: () => (
    <p className="font-body text-body-m text-[var(--color-text-text-subtler)]">
      <span className="font-mono">DAWN_0412.jpg</span>
      <DotSeparator />
      24.6 MB
      <DotSeparator />
      Eos Portraits
    </p>
  ),
};

const STUDIOS = [
  { name: 'Helios Studio', status: 'Active', galleries: 48 },
  { name: 'Selene Weddings', status: 'Active', galleries: 31 },
  { name: 'Othrys Lodge', status: 'Suspended', galleries: 6 },
];

/** Name first, then status and count, row after row. */
export const StudioList: Story = {
  render: () => (
    <ul className="w-full max-w-sm space-y-2 font-body text-body-m">
      {STUDIOS.map((s) => (
        <li key={s.name} className="text-[var(--color-text-text-subtler)]">
          <span className="text-[var(--color-text-text)]">{s.name}</span>
          <DotSeparator />
          {s.status}
          <DotSeparator />
          {`${s.galleries} galleries`}
        </li>
      ))}
    </ul>
  ),
};

/** Licence facts with identifiers in mono. */
export const LicenseMeta: Story = {
  render: () => (
    <p className="font-body text-body-m text-[var(--color-text-text-subtler)]">
      Commercial license
      <DotSeparator />
      <span className="font-mono">LIC-2048</span>
      <DotSeparator />
      Renews in 28 days
      <DotSeparator />
      <span className="font-mono">GOLDEN_0907.tif</span>
    </p>
  ),
};
