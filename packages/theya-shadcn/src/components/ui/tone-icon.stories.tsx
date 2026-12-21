import type { Meta, StoryObj } from '@storybook/react';
import { Rocket } from 'iconoir-react';
import { ToneIcon } from './tone-icon';
import { toneIconGuidelines } from './tone-icon.guidelines';

/**
 * ToneIcon — a tone-tinted glyph (subtle-fill circle/square + a
 * shape-distinct icon in the matching darker ink). Stacks three
 * signals — fill color, icon shape, icon color — so tone still reads
 * in grayscale, unlike a bare StatusDot or a text-only label.
 *
 * Decorative by default (`aria-hidden="true"`) — always pair with a
 * visible text label, status is never color-alone.
 */
const meta: Meta<typeof ToneIcon> = {
  title: 'Labels/ToneIcon',
  component: ToneIcon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "An icon on a tinted shape that leads a row or a card whose meaning is a tone — warning, success, info. Fill, shape and color together, so it still reads in grayscale.",
      },
    },
    guidelines: toneIconGuidelines, layout: 'centered',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger', 'neutral', 'primary'],
      description: 'Semantic tone driving the background and default icon.',
    },
    shape: { control: 'select', options: ['circle', 'square'], description: 'Outer silhouette.' },
    size: { control: 'select', options: ['sm', 'md', 'lg'], description: 'Overall size of the icon and its container.' },
    icon: { control: false, description: "Overrides the tone's default icon." },
  },
  args: { tone: 'success', shape: 'circle', size: 'md' },
};

export default meta;
type Story = StoryObj<typeof ToneIcon>;

/** Switch tone/shape/size in the Controls panel. Always shown beside a label here. */
export const Default: Story = {
  render: (args) => (
    <span className="inline-flex items-center gap-2 font-body text-body-m text-[var(--color-text-text)]">
      <ToneIcon {...args} />
      Export succeeded
    </span>
  ),
};

/** Every tone with its default icon — shape alone still distinguishes them in grayscale. */
export const ColorTones: Story = {
  parameters: { controls: { exclude: ['tone'] } },
  render: () => (
    <ul className="flex flex-col gap-3 font-body text-body-m text-[var(--color-text-text)]">
      {(
        [
          ['info', 'Update available'],
          ['success', 'Export succeeded'],
          ['warning', 'Storage almost full'],
          ['danger', 'Upload failed'],
          ['neutral', 'New notification'],
          ['primary', 'Upgraded to Pro'],
        ] as const
      ).map(([tone, label]) => (
        <li key={tone} className="inline-flex items-center gap-2">
          <ToneIcon tone={tone} />
          {label}
        </li>
      ))}
    </ul>
  ),
};

/** `sm` / `md` / `lg` side by side. */
export const Sizes: Story = {
  parameters: { controls: { exclude: ['tone', 'size'] } },
  render: () => (
    <div className="flex items-center gap-4">
      <ToneIcon tone="success" size="sm" />
      <ToneIcon tone="success" size="md" />
      <ToneIcon tone="success" size="lg" />
    </div>
  ),
};

/** `circle` (default) vs `square` — square uses the standard control radius. */
export const IconForms: Story = {
  parameters: { controls: { exclude: ['tone', 'shape'] } },
  render: () => (
    <div className="flex items-center gap-4">
      <ToneIcon tone="info" shape="circle" />
      <ToneIcon tone="info" shape="square" />
    </div>
  ),
};

/** `icon` overrides the tone's default glyph — any node, not just the built-in set. */
export const OwnGlyph: Story = {
  parameters: { controls: { exclude: ['tone', 'icon'] } },
  render: () => (
    <span className="inline-flex items-center gap-2 font-body text-body-m text-[var(--color-text-text)]">
      <ToneIcon tone="primary" icon={<Rocket />} />
      Launch scheduled
    </span>
  ),
};

/**
 * `surface="sunken"` on a neutral-subtle strip (a dashboard counters row): the tonal square
 * would vanish there, so the square takes the surface colour and the tone moves to the icon.
 */
export const OnSunkenSurface: Story = {
  name: 'On a sunken surface',
  parameters: { controls: { exclude: ['tone', 'surface'] } },
  render: () => (
    <div className="flex flex-wrap gap-6 rounded-[var(--size-border-radius-border-radius-lg)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] p-4 font-body text-body-m text-[var(--color-text-text)]">
      {(
        [
          ['primary', 'Orders 4'],
          ['success', 'Paid 128'],
          ['warning', 'Overdue 3'],
          ['danger', 'Failed 1'],
          ['info', 'Tickets 7'],
          ['neutral', 'Drafts 2'],
        ] as const
      ).map(([tone, label]) => (
        <span key={tone} className="inline-flex items-center gap-2">
          <ToneIcon tone={tone} shape="square" surface="sunken" />
          {label}
        </span>
      ))}
    </div>
  ),
};
