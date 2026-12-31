import * as React from 'react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Check, HelpCircle, StarSolid, Star } from 'iconoir-react';
import { Chip, ChipRemove } from './chip';
import { Button } from './button';
import { StatusDot } from './status-dot';
import { TruncatedText } from './truncated-text';
import { chipGuidelines } from './chip.guidelines';
import { testOnly } from '../../lib/test-only';
import { iconLineOffset, iconBox } from '../../test/icon-line';

/**
 * Chip — a compact pill for one value that can be selected and/or removed.
 * Unlike Badge (a static label), Chip is interactive by default — it renders
 * with the house pressed-state contract (`role="button"`, `data-pressed`)
 * out of the box, toggling on click or Enter/Space with no wiring required.
 * Pass `interactive={false}` for a purely static status pill.
 */
const meta = {
  title: 'Labels/Chip',
  component: Chip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "One value people can select or remove: a quick filter, a selected tag, a suggestion. Unlike Badge, it’s interactive.",
      },
    },
    guidelines: chipGuidelines, layout: 'centered',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'primary', 'success', 'warning', 'danger', 'info'],
      description: 'The canonical StatusTone vocabulary (shared with StatusDot/Badge).',
    },
    appearance: {
      control: 'inline-radio',
      options: ['tonal', 'filled', 'outlined'],
      description: 'Tinted background (default) vs full tone background + on-dark text.',
    },
    bordered: {
      control: 'boolean',
      description: 'Adds a tone-colored border on top of `appearance`. Off by default — every tone is borderless at rest.',
    },
    pill: {
      control: 'boolean',
      description: 'Fully rounded ends instead of the size\'s corner radius, with a little more room at the sides.',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
      description: '24px (sm) / 26px (md) / 32px (lg) — all clear the 24px remove-target floor.',
    },
    icon: { control: false, description: 'Leading icon. Swapped for a checkmark automatically on a selected `appearance="filled"` chip.' },
    interactive: { control: 'boolean', description: 'On by default — a real role="button" with press/keyboard handling.' },
    pressed: { control: 'boolean', description: 'Controlled selected state.' },
    defaultPressed: { control: 'boolean', description: 'Uncontrolled initial selected state.' },
    onPressedChange: { control: false, description: 'Fires with the new pressed state when interactive.' },
    asChild: { control: false, description: 'Renders the child element instead of a span, merging props.' },
    disabled: { control: 'boolean', description: 'Disables interaction and dims the chip.' },
    onClick: { control: false, description: 'Fires on click when interactive.' },
    onKeyDown: { control: false, description: 'Fires on keydown when interactive (handles Enter/Space activation).' },
    children: { control: 'text', description: 'Chip label.' },
  },
  args: { children: 'Chip' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = React.ComponentProps<typeof Chip> & { showIcon: boolean; removable: boolean };

/** Every slot driven by controls — mirrors the Figma Chip component
 * (label, icon, removable) so the two can be compared variant by variant. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: { children: 'Chip', showIcon: true, removable: true },
  render: ({ showIcon, removable, children, ...args }) => (
    <Chip {...args} icon={showIcon ? <HelpCircle /> : undefined} aria-label={typeof children === 'string' ? children : undefined}>
      {children}
      {removable && <ChipRemove aria-label={`Remove ${typeof children === 'string' ? children : 'chip'}`} />}
    </Chip>
  ),
};

/** Interactive by default: click or press Enter/Space to toggle — no props needed. */
export const Pressable: Story = {
  args: { children: 'Critical' },
  play: testOnly(async ({ canvasElement }) => {
    const chip = within(canvasElement).getByRole('button', { name: 'Critical' });
    await expect(chip).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(chip).toHaveAttribute('aria-pressed', 'false');
  }),
};

/** Controlled: the parent owns `pressed` via `onPressedChange`, same shape as Toggle. */
export const Controlled: Story = {
  parameters: { controls: { disable: true } },
  render: function ControlledExample() {
    const [pressed, setPressed] = useState(false);
    return (
      <Chip pressed={pressed} onPressedChange={setPressed}>
        Critical
      </Chip>
    );
  },
};

/**
 * Selection changes the look, not just via CSS state: a selected `subtle`
 * (tonal) chip switches to the full solid tone coloring — Button's own
 * hover/press shades throughout, not a fixed "primary means selected"
 * override. A selected `solid` chip stays solid but swaps in a checkmark
 * ahead of the label. Click either to toggle.
 */
export const SelectedLooks: Story = {
  name: 'Selected looks',
  parameters: { controls: { disable: true } },
  render: function SelectedLooksExample() {
    const [tonalPressed, setTonalPressed] = useState(true);
    const [solidPressed, setSolidPressed] = useState(true);
    return (
      <div className="flex items-center gap-3">
        <Chip tone="success" appearance="tonal" pressed={tonalPressed} onPressedChange={setTonalPressed}>
          Tonal, selected
        </Chip>
        <Chip tone="success" appearance="filled" pressed={solidPressed} onPressedChange={setSolidPressed}>
          Solid, selected
        </Chip>
      </div>
    );
  },
};

// Tone → the label shown on its swatch, in display order.
const CHIP_TONES = [
  ['neutral', 'Neutral'],
  ['primary', 'Primary'],
  ['success', 'Success'],
  ['warning', 'Warning'],
  ['danger', 'Destructive'],
  ['info', 'Info'],
] as const;

/** A purely static pill (`interactive={false}`) — every tone in the canonical StatusTone vocabulary. */
export const ColorTones: Story = {
  args: { interactive: false },
  parameters: { controls: { exclude: ['tone', 'interactive'] } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-1">
      {CHIP_TONES.map(([tone, label]) => (
        <Chip key={tone} {...args} tone={tone}>
          {label}
        </Chip>
      ))}
    </div>
  ),
};

/** `appearance="filled"` — full tone background + on-dark text, next to the default `subtle` tint. */
export const Solid: Story = {
  args: { interactive: false },
  parameters: { controls: { exclude: ['tone', 'appearance', 'interactive'] } },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1">
        {(['neutral', 'primary', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
          <Chip key={tone} {...args} tone={tone} appearance="tonal">
            {tone}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1">
        {(['neutral', 'primary', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
          <Chip key={tone} {...args} tone={tone} appearance="filled">
            {tone}
          </Chip>
        ))}
      </div>
    </div>
  ),
};

/** `bordered` — an explicit opt-in, not tied to any one tone: every tone stays
 * borderless at rest (see `Tones`/`Solid` above) unless `bordered` is set. */
export const Bordered: Story = {
  args: { interactive: false },
  parameters: { controls: { exclude: ['tone', 'appearance', 'interactive', 'bordered'] } },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1">
        {(['neutral', 'primary', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
          <Chip key={tone} {...args} tone={tone} appearance="tonal">
            {tone}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1">
        {(['neutral', 'primary', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
          <Chip key={tone} {...args} tone={tone} appearance="tonal" bordered>
            {tone}
          </Chip>
        ))}
      </div>
    </div>
  ),
};

/**
 * Each tone, interactive (the default) — at rest next to pressed. Pressed
 * always resolves to the same primary-subtle "selected" look regardless of
 * tone: pressed means "this one is selected", not "this tone is more
 * intense", so a Warning or Destructive chip does not stay yellow/red once
 * pressed.
 */
export const PressableTones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-2">
      {(['neutral', 'primary', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
        <div key={tone} className="flex items-center gap-3">
          <span className="w-20 font-body text-body-xs text-[var(--color-text-text-subtler)] capitalize">{tone}</span>
          <Chip tone={tone}>{tone}</Chip>
          <Chip tone={tone} defaultPressed>
            {tone}
          </Chip>
        </div>
      ))}
    </div>
  ),
};

/** With a leading `StatusDot`, another way to pair "dot + label" besides Badge. */
export const WithStatusDot: Story = {
  name: 'With status dot',
  args: { interactive: false },
  render: () => (
    <div className="flex gap-2">
      <Chip interactive={false} tone="success">
        <StatusDot tone="success" /> Running
      </Chip>
      <Chip interactive={false} tone="danger">
        <StatusDot tone="danger" /> Failed
      </Chip>
    </div>
  ),
};

/** `sm` / `md` / `lg` — all clear the 24px remove-target floor. */
export const Sizes: Story = {
  args: { interactive: false },
  parameters: { controls: { exclude: ['size', 'interactive'] } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-1">
      <Chip {...args} size="sm">
        Small
      </Chip>
      <Chip {...args} size="md">
        Medium
      </Chip>
      <Chip {...args} size="lg">
        Large
      </Chip>
      <Chip {...args} size="xl">
        Extra large
      </Chip>
    </div>
  ),
};

/**
 * `appearance="outlined"` with `size="xl"` (44px): a shop's choice of scent or
 * amount. No fill at rest, the primary border on hover, the primary fill when
 * selected (`tone="primary"`). A single choice is ToggleGroup with
 * `chipAppearance="outlined"` (same look, radio semantics).
 */
export const OutlinedXl: Story = {
  name: 'Outlined, xl',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Chip appearance="outlined" tone="primary" size="xl">
        Cedar
      </Chip>
      <Chip appearance="outlined" tone="primary" size="xl" defaultPressed>
        Fig leaf
      </Chip>
      <Chip appearance="outlined" tone="primary" size="xl" disabled>
        Amber
      </Chip>
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const chips = canvasElement.querySelectorAll<HTMLElement>('[data-slot=chip]');
    await expect(chips[0].getBoundingClientRect().height).toBe(44);
    await expect(getComputedStyle(chips[0]).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(chips[1]).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await userEvent.click(within(chips[0]).getByRole('button'));
    await waitFor(() => expect(chips[0]).toHaveAttribute('data-pressed'));
  }),
};

/** `pill`: fully rounded ends, in every size, also with an icon and a remove button. */
export const Pill: Story = {
  args: { interactive: false, pill: true },
  parameters: { controls: { exclude: ['size', 'interactive', 'pill'] } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-1">
      <Chip {...args} size="sm">
        Small
      </Chip>
      <Chip {...args} size="md">
        Medium
      </Chip>
      <Chip {...args} size="lg">
        Large
      </Chip>
      <Chip {...args} size="md" icon={<Check />}>
        Approved
      </Chip>
      <Chip {...args} size="md" tone="primary" aria-label="Wedding">
        Wedding
        <ChipRemove aria-label="Remove Wedding" />
      </Chip>
    </div>
  ),
};

/** A leading icon via the `icon` prop (unstyled — sized automatically by the chip's size variant). */
export const WithIcon: Story = {
  name: 'With icon',
  args: {
    interactive: false,
    tone: 'success',
    icon: <Check />,
    children: 'Verified',
  },
};

/**
 * `asChild`: the chip renders as the element you pass — here a link — with
 * the chip's look merged onto it and the icon placed inside it, before its text.
 * An asChild chip has no toggle overlay: the child is the control.
 */
export const AsLink: Story = {
  name: 'As link (asChild)',
  parameters: { controls: { disable: true } },
  render: () => (
    <Chip asChild tone="primary" icon={<HelpCircle />}>
      <a href="#help">Help centre</a>
    </Chip>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: 'Help centre' });
    // One element: the link is the chip (no wrapping span), and the icon sits inside it.
    await expect(link).toHaveAttribute('href', '#help');
    await expect(link.className).toContain('inline-flex');
    await expect(link.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    await expect(canvas.queryByRole('button')).toBeNull();
  },
};

/** A count-led label: the numeral carries `tabular-nums` (not `font-mono`, which this system reserves for machine identifiers). */
export const CountInside: Story = {
  name: 'Count inside',
  args: { interactive: false, tone: 'danger' },
  render: (args) => (
    <Chip {...args}>
      <StatusDot tone="danger" />
      <span className="tabular-nums">5</span> critical
    </Chip>
  ),
};

function RemovableDemo() {
  const [chips, setChips] = useState(['Critical', 'Open', 'Assigned to me']);
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((label) => (
        <Chip key={label} interactive={false} aria-label={label}>
          <span className="min-w-0 truncate">{label}</span>
          <ChipRemove aria-label={`Remove ${label}`} onClick={() => setChips((c) => c.filter((x) => x !== label))} />
        </Chip>
      ))}
    </div>
  );
}

/** Removability is independent of selectability: `interactive={false}` here, so only the trailing X is interactive. */
export const Dismissable: Story = {
  render: () => <RemovableDemo />,
};

/**
 * Interactive + removable together: clicking the X removes the chip without
 * also toggling its pressed state — `ChipRemove` stops the click from
 * bubbling to the chip's own press handler. Note the explicit `aria-label`
 * on the Chip itself: without it, a screen reader would announce the whole
 * chip as "Critical Remove Critical" (accessible-name-from-content recurses
 * into the nested ChipRemove's own label) instead of just "Critical".
 */
export const RemoveKeepsPressedState: Story = {
  name: 'Remove keeps pressed state',
  parameters: { controls: { disable: true } },
  render: function Example() {
    const [pressed, setPressed] = useState(false);
    const [removed, setRemoved] = useState(false);
    if (removed) {
      return (
        <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">
          Removed (pressed was {pressed ? 'toggled' : 'never toggled'})
        </p>
      );
    }
    return (
      <Chip aria-label="Critical" pressed={pressed} onPressedChange={setPressed}>
        Critical
        <ChipRemove aria-label="Remove Critical" onClick={() => setRemoved(true)} />
      </Chip>
    );
  },
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The chip's own name excludes the nested remove button's label.
    await expect(canvas.getByRole('button', { name: 'Critical' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Critical' }));
    await expect(canvas.getByText('Removed (pressed was never toggled)')).toBeInTheDocument();
  }),
};

/** Simple on/off toggle, no tone or icon involved. */
export const Toggle: Story = {
  render: () => (
    <div className="flex gap-2">
      <Chip defaultPressed>Selected</Chip>
      <Chip>Unselected</Chip>
    </div>
  ),
};

/** Disabled blocks interaction and dims, in both the off and on states. */
export const Disabled: Story = {
  parameters: { controls: { exclude: ['disabled'] } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-1">
      <Chip {...args} disabled>
        Critical
      </Chip>
      <Chip {...args} disabled defaultPressed icon={<Check />}>
        Critical
      </Chip>
    </div>
  ),
};

/** A long value truncates (`min-w-0 truncate` on the label span, `max-w-full` on the chip itself) instead of stretching the pill or its wrapping row. */
export const LongLabelCut: Story = {
  args: { interactive: false },
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="w-40">
      <Chip {...args}>
        <TruncatedText className="min-w-0">A very long value that should truncate</TruncatedText>
        <ChipRemove aria-label="Remove value" onClick={() => {}} />
      </Chip>
    </div>
  ),
};

/**
 * A leading icon at every size: sized per size (sm 12px, md 12px, lg 13px) and
 * its drawing centred on the label's cap middle, within half a pixel.
 */
export const IconSizes: Story = {
  name: 'Icon sizes',
  args: { interactive: false },
  parameters: { controls: { exclude: ['size', 'interactive', 'icon', 'children'] } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-1">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <span key={size} className="contents">
          <Chip {...args} size={size} tone="warning" icon={<StarSolid />} data-testid={`star-${size}`}>
            VIP
          </Chip>
          <Chip {...args} size={size} tone="success" icon={<Check />} data-testid={`check-${size}`}>
            Verified
          </Chip>
          <Chip {...args} size={size} icon={<Star />} data-testid={`outline-${size}`}>
            Featured
          </Chip>
        </span>
      ))}
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    for (const el of canvasElement.querySelectorAll('[data-testid]')) {
      console.log('[icon-line]', el.getAttribute('data-testid'), iconBox(el), iconLineOffset(el));
      await expect(Math.abs(iconLineOffset(el))).toBeLessThanOrEqual(0.5);
    }
  }),
};

/**
 * Chip and Button both follow `data-density` (issue #165): in every density the
 * md button and the lg chips share one height, so a filter row with an action
 * stays in line.
 */
export const WithButtonInDensities: Story = {
  name: 'Next to a button, every density',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      {(['compact', 'default', 'comfortable'] as const).map((density) => (
        <div key={density} data-density={density} data-testid={density} className="flex flex-wrap items-center gap-2">
          <span className="w-28 font-body text-body-s text-[var(--color-text-text-subtler)]">{density}</span>
          <Chip size="lg" defaultPressed>All</Chip>
          <Chip size="lg">Active</Chip>
          <Chip size="lg">Suspended</Chip>
          <Button size="md" appearance="outlined" tone="secondary">
            Export
          </Button>
        </div>
      ))}
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const expected = { compact: 28, default: 32, comfortable: 36 } as const;
    for (const density of ['compact', 'default', 'comfortable'] as const) {
      const row = canvasElement.querySelector<HTMLElement>(`[data-testid=${density}]`)!;
      const chip = row.querySelector<HTMLElement>('[data-slot=chip]') ?? (row.children[1] as HTMLElement);
      const button = row.querySelector<HTMLElement>('button[data-slot=button]') ?? (row.lastElementChild as HTMLElement);
      await expect(Math.round(chip.getBoundingClientRect().height)).toBe(expected[density]);
      await expect(Math.round(button.getBoundingClientRect().height)).toBe(expected[density]);
    }
  }),
};
