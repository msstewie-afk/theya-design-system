import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Copy, InfoCircle, Refresh } from 'iconoir-react';
import { Tooltip, TooltipTrigger, TooltipContent } from './tooltip';
import { Button } from './button';
import { tooltipGuidelines } from './tooltip.guidelines';
import { testOnly } from '../../lib/test-only';

/**
 * Tooltip — short hint on hover/focus, built on @radix-ui/react-tooltip and
 * themed as a small dark surface. Opens on focus as well as hover and
 * dismisses on blur, pointer-leave, and Esc.
 *
 * A tooltip is supplementary, never a substitute for an accessible name: an
 * icon-only trigger still needs its own aria-label. Don't put essential or
 * interactive content here — tooltips don't open on touch.
 */
const meta: Meta<typeof TooltipContent> = {
  title: 'Overlays/Tooltip',
  component: TooltipContent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "Names an icon-only control or adds a short hint to something focusable, on hover and focus. It repeats what is already there; never the only place for information.",
      },
    },
    guidelines: tooltipGuidelines, layout: 'centered',
  },
  argTypes: {
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Preferred side to render against the trigger (collision-aware).',
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'Alignment against the trigger along the chosen side.',
    },
    sideOffset: {
      control: 'number',
      description: 'Gap in pixels between the trigger and the content.',
    },
    children: { control: 'text', description: 'The hint text to display.' },
  },
  args: { side: 'top', align: 'center', sideOffset: 6, children: 'Copy API key' },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** The default hint on an icon-only button. The trigger carries its own
 * aria-label — the tooltip is supplementary, not the accessible name. */
export const Default: Story = {
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button appearance="ghost" tone="secondary" iconOnly leftIcon={<Copy />} aria-label="Copy API key" />
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

/** All four sides. Radix is collision-aware, so a side flips automatically
 * when it would render off-screen. */
export const Placement: Story = {
  argTypes: { side: { control: false }, children: { control: false } },
  render: (args) => (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button appearance="outlined" tone="secondary">Top</Button>
        </TooltipTrigger>
        <TooltipContent {...args} side="top">Opens above</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button appearance="outlined" tone="secondary">Right</Button>
        </TooltipTrigger>
        <TooltipContent {...args} side="right">Opens to the right</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button appearance="outlined" tone="secondary">Bottom</Button>
        </TooltipTrigger>
        <TooltipContent {...args} side="bottom">Opens below</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button appearance="outlined" tone="secondary">Left</Button>
        </TooltipTrigger>
        <TooltipContent {...args} side="left">Opens to the left</TooltipContent>
      </Tooltip>
    </div>
  ),
};

/** A tooltip works on any focusable trigger, not just icon buttons. */
export const LabelledButton: Story = {
  args: { side: 'bottom', children: 'Regenerates web-size previews from the originals' },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button appearance="outlined" tone="secondary" leftIcon={<Refresh />}>
          Re-export previews
        </Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Re-export previews' });
    // Keyboard focus shows it too (not hover-only), and it describes the trigger.
    trigger.focus();
    const tip = await within(document.body).findByRole('tooltip');
    await expect(tip).toHaveTextContent('Regenerates web-size previews from the originals');
    await expect(trigger).toHaveAccessibleDescription('Regenerates web-size previews from the originals');
    // Escape dismisses without moving focus.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(within(document.body).queryByRole('tooltip')).toBeNull());
    await expect(trigger).toHaveFocus();
  }),
};

/** Hints scale to short identifiers too. */
export const IdContent: Story = {
  args: { children: <span className="font-mono">GOLDEN_0907.tif</span> },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button appearance="ghost" tone="secondary" iconOnly leftIcon={<InfoCircle />} aria-label="File details" />
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

/** Open by default so the surface, gap, and typography are visible without hovering. */
export const ShownOnLoad: Story = {
  args: { children: 'Visible without hovering' },
  render: (args) => (
    <Tooltip defaultOpen>
      <TooltipTrigger asChild>
        <Button appearance="outlined" tone="secondary">Hover or focus me</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

/** Long content stays on screen: the popup caps at 600px and wraps with break-words. */
export const LengthyTip: Story = {
  args: {
    children:
      'The print license renews 30 days before it expires for l4.aether.photo/mnemosyne/moonrise-over-othrys/L4_moonrise.raw; no action needed.',
  },
  render: (args) => (
    <Tooltip defaultOpen>
      <TooltipTrigger asChild>
        <Button appearance="outlined" tone="secondary">Renewal details</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

/**
 * `tone` reports the RESULT of an action rather than hinting at one - e.g.
 * confirming a copy succeeded or flagging that it failed. Click each button
 * to see the tooltip flip to its result state; it resets a moment later.
 */
export const ResultIntents: Story = {
  argTypes: { side: { control: false }, children: { control: false }, tone: { control: false } },
  render: () => {
    function CopyResultDemo({ shouldFail = false }: { shouldFail?: boolean }) {
      const [state, setState] = useState<'idle' | 'success' | 'danger'>('idle');

      const handleClick = () => {
        setState(shouldFail ? 'danger' : 'success');
        window.setTimeout(() => setState('idle'), 1500);
      };

      return (
        <Tooltip open={state !== 'idle' ? true : undefined}>
          <TooltipTrigger asChild>
            <Button
              appearance="ghost"
              tone="secondary"
              iconOnly
              leftIcon={<Copy />}
              aria-label="Copy API key"
              onClick={handleClick}
            />
          </TooltipTrigger>
          <TooltipContent side="top" tone={state === 'idle' ? 'neutral' : state}>
            {state === 'success' ? 'Copied' : state === 'danger' ? 'Failed to copy' : 'Copy API key'}
          </TooltipContent>
        </Tooltip>
      );
    }

    return (
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <CopyResultDemo />
          <span className="font-body text-body-xs text-[var(--color-text-text-subtler)]">Success</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CopyResultDemo shouldFail />
          <span className="font-body text-body-xs text-[var(--color-text-text-subtler)]">Failure</span>
        </div>
      </div>
    );
  },
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    // The tooltip is supplementary; the icon button's name is its aria-label.
    const trigger = within(canvasElement).getByRole('button', { name: 'Copy API key' });
    await userEvent.hover(trigger);
    await within(document.body).findByRole('tooltip');
    await expect(trigger).toHaveAccessibleName('Copy API key');
    await userEvent.unhover(trigger);
    // Radix keeps the tooltip open while the pointer could still be heading
    // for it (grace area) and re-checks on the next pointermove — a real
    // mouse always sends one; the test has to move it away explicitly.
    await userEvent.pointer({ target: document.body, coords: { clientX: 0, clientY: 0 } });
    await waitFor(() => expect(within(document.body).queryByRole('tooltip')).toBeNull());
  },
};
