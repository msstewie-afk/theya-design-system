import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Globe } from 'iconoir-react';
import { HoverCard, HoverCardTrigger, HoverCardContent } from './hover-card';
import { StatusDot } from './status-dot';
import { hoverCardGuidelines } from './hover-card.guidelines';
import { Link } from './link';
import { resetFocus, tabTo } from '../../test/keyboard';

/**
 * HoverCard — a preview surface that opens when a real interactive trigger (a
 * link or button) is hovered or focused, on @radix-ui/react-hover-card. It
 * opens on keyboard focus too, so keyboard users get it; Esc and blur close
 * it. It is progressive enhancement: the trigger's primary action must work
 * without the card because hover doesn't fire on touch, and the card must
 * never hold the only path to an action. For tap-reachable info, reach for
 * Popover or Tooltip.
 */
const meta: Meta<typeof HoverCard> = {
  title: 'Overlays/HoverCard',
  component: HoverCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "A quick preview of what a link points to — a user, a gallery, a client portal — on hover or focus. People can always get the same by clicking.",
      },
    },
    guidelines: hoverCardGuidelines,
    // Padded: the trigger sits at the start, the card lines up with it on a phone.
    layout: 'padded',
  },
  argTypes: {
    openDelay: { control: { type: 'number', min: 0, step: 100 }, description: 'Delay in ms before the card opens on hover.' },
    closeDelay: { control: { type: 'number', min: 0, step: 100 }, description: 'Delay in ms before the card closes after the pointer leaves.' },
    open: { control: 'boolean', description: 'Controlled open state.' },
  },
  args: { openDelay: 200, closeDelay: 200 },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** The canonical pattern: hover or focus the portal link to glance at its
 * status, studio, and license. The link still navigates on its own —
 * the card is a preview, not the only path. */
export const Default: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Link href="#" size="md" className="font-mono">
          selene-weddings.aether.photo
        </Link>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="font-mono text-body-m font-medium text-[var(--color-text-text)]">selene-weddings.aether.photo</p>
        {/* The dot sits on the first line ("Online"), not on the middle of a wrapped line. */}
        <p className="mt-2 flex items-start gap-1 font-body text-body-s text-[var(--color-text-text-subtler)]">
          <span className="flex h-[1lh] shrink-0 items-center">
            <StatusDot tone="success" />
          </span>
          <span>Online · Selene Weddings · Print license active</span>
        </p>
        <p className="mt-1 font-body text-body-s text-[var(--color-text-text-subtler)]">1,284 views today</p>
      </HoverCardContent>
    </HoverCard>
  ),
};

/** `align` and `sideOffset` position the card against the trigger. The
 * default is `start` (the trigger's leading edge); here a trigger at the
 * end of a row gets `align="end"`, and the card sits further off it. On a
 * phone it keeps 16px to the screen edge. */
export const EndOfRow: Story = {
  render: (args) => (
    <div className="flex justify-end">
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <button type="button" className="font-body text-body-m text-[var(--color-text-text)] underline underline-offset-4">
          Owner
        </button>
      </HoverCardTrigger>
      <HoverCardContent align="end" sideOffset={12}>
        <p className="font-body text-body-m font-medium text-[var(--color-text-text)]">Thea Marlow</p>
        <p className="mt-1 font-mono text-body-s text-[var(--color-text-text-subtler)]">thea@aether.photo</p>
        <p className="mt-2 font-body text-body-s text-[var(--color-text-text-subtler)]">Owner since March 2024 · 6 studios</p>
      </HoverCardContent>
    </HoverCard>
    </div>
  ),
};

/** A richer preview: an icon, a portal address, a status row (never color-alone —
 * `StatusDot` is paired with a text label), and a short metadata list. The
 * card caps its width and wraps long text so it stays inside a 360px
 * viewport. */
export const PortalPreview: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Link href="#" size="md" className="font-mono">
          eos-portraits.aether.photo
        </Link>
      </HoverCardTrigger>
      <HoverCardContent className="w-96">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[var(--size-border-radius-border-radius-md)] border border-solid border-[var(--color-border-border-subtler)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-text-text-subtler)]">
            <Globe />
          </span>
          <div className="min-w-0">
            <p className="truncate font-mono text-body-m font-medium text-[var(--color-text-text)]">eos-portraits.aether.photo</p>
            <p className="mt-1 flex items-center gap-1 font-body text-body-s text-[var(--color-text-text-subtler)]">
              <StatusDot tone="danger" />
              Error · last export failed
            </p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-body text-body-s">
              <dt className="text-[var(--color-text-text-subtler)]">Studio</dt>
              <dd className="text-[var(--color-text-text)]">Eos Portraits</dd>
              <dt className="text-[var(--color-text-text-subtler)]">Plan</dt>
              <dd className="text-[var(--color-text-text)]">Business</dd>
              <dt className="text-[var(--color-text-text-subtler)]">Downloads</dt>
              <dd className="text-[var(--color-text-text)]">1,920 / day</dd>
            </dl>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};

/** Open by default so the card layout is visible without interaction.
 * HoverCard is non-modal — no focus trap, no aria-hiding — so this is safe
 * to leave open on the combined autodocs page (unlike a Dialog). */
export const ShownOnLoad: Story = {
  args: { open: true },
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Link href="#" size="md" className="font-mono">
          helios.aether.photo
        </Link>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="font-mono text-body-m font-medium text-[var(--color-text-text)]">helios.aether.photo</p>
        <p className="mt-2 flex items-center gap-1 font-body text-body-s text-[var(--color-text-text-subtler)]">
          <StatusDot tone="success" />
          Online · Helios Studio
        </p>
      </HoverCardContent>
    </HoverCard>
  ),
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'selene-weddings.aether.photo' });
    // Opens on hover (after the delay) and on keyboard focus too.
    await userEvent.hover(link);
    await expect(await within(document.body).findByText('1,284 views today')).toBeVisible();
    await userEvent.unhover(link);
    await waitFor(() => expect(within(document.body).queryByText('1,284 views today')).toBeNull(), { timeout: 3000 });
    resetFocus();
    await tabTo(link);
    await expect(await within(document.body).findByText('1,284 views today')).toBeVisible();
    // Tabbing on closes it: the card holds no tab stops of its own.
    await userEvent.tab();
    await expect(link).not.toHaveFocus();
    await waitFor(() => expect(within(document.body).queryByText('1,284 views today')).toBeNull(), { timeout: 3000 });
  },
};
