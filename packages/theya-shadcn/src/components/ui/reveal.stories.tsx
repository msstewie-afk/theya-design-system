import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Button } from './button';
import { Reveal, RevealGroup } from './reveal';
import { revealGuidelines } from './reveal.guidelines';

/**
 * Reveal — content eases in the first time it scrolls into view (landing
 * pages). Each story plays the entrance when it opens, and "Play again"
 * mounts the content afresh so the entrance runs once more (Мария 22.12:
 * it was unclear what the animation is). With prefers-reduced-motion the
 * content is simply there.
 */
const meta = {
  title: 'Motion/Reveal',
  component: Reveal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Content that eases in the first time it scrolls into view, on landing and marketing pages. With reduced motion it is simply there.',
      },
    },
    layout: 'padded',
    guidelines: revealGuidelines,
  },
  argTypes: {
    effect: { control: 'inline-radio', options: ['rise', 'fade', 'scale', 'blur'], description: 'How the content enters.' },
    delay: { control: 'number', description: 'Wait this long (ms) after it comes into view.' },
    threshold: { control: { type: 'range', min: 0, max: 1, step: 0.1 }, description: 'Share of the element that must be visible.' },
    once: { control: 'boolean', description: 'Play once, or every time it scrolls back into view.' },
  },
  args: { effect: 'rise', delay: 0, threshold: 0.2, once: true },
} satisfies Meta<typeof Reveal>;
export default meta;
type Story = StoryObj<typeof meta>;

const BOX = 'rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] p-5';

/** Plays the entrance again: a new key mounts the content hidden, then it comes into view. */
function Replay({ children }: { children: React.ReactNode }) {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      <Button size="sm" appearance="outlined" tone="secondary" onClick={() => setRun((n) => n + 1)}>
        Play again
      </Button>
      <div key={run} className="w-full">
        {children}
      </div>
    </div>
  );
}

/** One card that rises into view the first time it scrolls in. "Play again" runs the entrance once more; try another `effect` in the Controls below. */
export const Default: Story = {
  render: (args) => (
    <Replay>
      <div className="max-w-md">
        <Reveal {...args} className={BOX}>
          <p className="text-body-l font-semibold">Archived every hour</p>
          <p className="mt-1 text-body-m text-[var(--color-text-text-subtle)]">Restore any album to a point in the last 30 days.</p>
        </Reveal>
      </div>
    </Replay>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Archived every hour')).toBeVisible();
  },
};

/** The four effects side by side. Keep to one effect per page. */
export const Effects: Story = {
  render: () => (
    <Replay>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {(['rise', 'fade', 'scale', 'blur'] as const).map((effect) => (
          <Reveal key={effect} effect={effect} className={BOX}>
            <p className="font-mono text-body-m">{effect}</p>
          </Reveal>
        ))}
      </div>
    </Replay>
  ),
};

/** RevealGroup: direct children arrive one after another, 90ms apart. List markup stays a list. */
export const Staggered: Story = {
  render: () => (
    <Replay>
      <div className="max-w-md">
        <RevealGroup className="flex flex-col gap-3" stagger={90}>
          {['A license with every download', 'Daily archive, kept 30 days', 'Client portal in one click', 'Support that answers in minutes'].map((t) => (
            <div key={t} className={BOX}>
              <p className="text-body-m">{t}</p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </Replay>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Support that answers in minutes')).toBeVisible();
  },
};
