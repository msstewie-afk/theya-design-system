import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { Star, Check, ArrowRight, ArrowLeft, NavArrowLeft, NavArrowRight, Xmark, Trash, Plus, Bell, Cart } from 'iconoir-react';
import { Button } from './button';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import { buttonGuidelines } from './button.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof Button> = {
  title: 'Actions/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    guidelines: buttonGuidelines,
    docs: {
      description: {
        component:
          'An action people take: save, submit, create, delete, open a flow. ' +
          'Three independent axes — `appearance` (filled, tonal, outlined, ghost) × `tone` × `size` — ' +
          'plus loading, success and soft-disabled states.',
      },
    },
  },
  argTypes: {
    appearance: {
      control: 'select',
      options: ['filled', 'tonal', 'outlined', 'ghost'],
      description:
        'Surface treatment: solid fill, softly-tinted fill, outlined, or borderless.',
      table: { category: 'Appearance', defaultValue: { summary: 'filled' } },
    },
    tone: {
      control: 'select',
      options: ['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'],
      description: 'Semantic color tone.',
      table: { category: 'Appearance', defaultValue: { summary: 'primary' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl'],
      description: 'Controls height, padding, and typography together. 28 / 32 / 36 / 40 / 48px — 40px (xl) is the shared default row height, aligned with TextField/Select/Filter.',
      table: { category: 'Appearance', defaultValue: { summary: 'xl' } },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Stretches the button to the width of its container.',
      table: { category: 'Layout' },
    },
    iconOnly: {
      control: 'boolean',
      description: 'Renders as a square icon-only button (no label). Provide the icon via leftIcon.',
      table: { category: 'Layout' },
    },
    asChild: {
      control: 'boolean',
      description:
        "Renders Button's styles onto its child element via Radix Slot instead of " +
        'a <button> — e.g. to make a router <Link> look like a Button.',
      table: { category: 'Behavior' },
    },
    disabled: {
      control: 'boolean',
      description: 'Hard-disables the button (removed from the tab order, no events). See softDisabled for the focusable variant.',
      table: { category: 'Behavior' },
    },
    softDisabled: {
      control: 'boolean',
      description:
        'Looks disabled and ignores clicks/Enter/Space, but stays focusable and hoverable (aria-disabled). ' +
        'Pair it with a Tooltip that explains why the action is unavailable.',
      table: { category: 'Behavior' },
    },
    loading: {
      control: 'boolean',
      description: 'Shows a spinner in place of leftIcon and disables the button.',
      table: { category: 'Behavior' },
    },
    // ReactNode props (JSX icons) can't be meaningfully edited via the
    // Controls panel — Storybook falls back to an auto-generated "object"
    // editor for them by default, which breaks the moment you interact
    // with it. Disable the control explicitly; set these via code instead
    // (a render function, like WithIcons/InteractiveLoading below).
    leftIcon: { control: false, description: 'Icon before the label.', table: { category: 'Content' } },
    rightIcon: { control: false, description: 'Icon after the label.', table: { category: 'Content' } },
    // badge also takes { value, dot, tone }; Controls would offer an object
    // editor that starts as {} and crashed the story. Text covers "5" / "9+";
    // the dot and tone forms are shown in the With Badge story.
    badge: {
      control: 'text',
      description: 'Count or short text pinned to the top-right corner ("5", "9+"). Also takes `{ value, dot, tone }` in code.',
      table: { category: 'Content' },
    },
    badgeLabel: {
      control: 'text',
      description: 'What the badge means, read after the button name ("5 unread"). The badge itself is aria-hidden.',
      table: { category: 'Content' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// A "pick an icon" select for the Playground only — leftIcon/rightIcon are
// real ReactNode props (disabled above for Controls), so this is a synthetic
// arg, not a Button prop: the render function below maps the chosen name to
// a real icon element and passes it into leftIcon/rightIcon for you.
const ICONS = { none: undefined, star: <Star />, check: <Check />, arrowRight: <ArrowRight />, close: <Xmark />, trash: <Trash />, plus: <Plus /> } as const;
type IconName = keyof typeof ICONS;

/** The interactive example: set `appearance`, `tone`, `size` and the states in the Controls below, and pick a `leftIcon` or `rightIcon` from the icon lists. */
export const Playground: Story = {
  args: {
    children: 'Button',
    appearance: 'filled',
    tone: 'primary',
    size: 'xl',
    // @ts-expect-error — synthetic args below aren't real Button props
    leftIconName: 'none',
    rightIconName: 'none',
  },
  argTypes: {
    leftIconName: { control: 'select', options: Object.keys(ICONS), description: 'Preview only — picks an icon for leftIcon.', table: { category: 'Content' } },
    rightIconName: { control: 'select', options: Object.keys(ICONS), description: 'Preview only — picks an icon for rightIcon.', table: { category: 'Content' } },
  } as Partial<Record<string, unknown>>,
  render: ({ leftIconName, rightIconName, ...args }: React.ComponentProps<typeof Button> & { leftIconName?: IconName; rightIconName?: IconName }) => (
    <Button {...args} leftIcon={leftIconName ? ICONS[leftIconName] : undefined} rightIcon={rightIconName ? ICONS[rightIconName] : undefined} />
  ),
};

/** `appearance="filled"` in every `tone` — the loudest treatment, for the one main action in a view. */
export const AllIntentsFilled: Story = {
  name: 'All tones (Filled)',
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'] as const).map(
        (tone) => (
          <Button key={tone} appearance="filled" tone={tone}>
            {tone}
          </Button>
        ),
      )}
    </div>
  ),
};

/** `appearance="tonal"` in every `tone`: a softly tinted fill for secondary actions that still need presence. */
export const AllIntentsTonal: Story = {
  name: 'All tones (Tonal)',
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'] as const).map(
        (tone) => (
          <Button key={tone} appearance="tonal" tone={tone}>
            {tone}
          </Button>
        ),
      )}
    </div>
  ),
};

/** `appearance="outlined"` in every `tone`: a bordered button that sits quietly next to a filled primary action. */
export const AllIntentsOutlined: Story = {
  name: 'All tones (Outlined)',
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'] as const).map(
        (tone) => (
          <Button key={tone} appearance="outlined" tone={tone}>
            {tone}
          </Button>
        ),
      )}
    </div>
  ),
};

/** `appearance="ghost"` in every `tone`: no fill or border until hover, for low-emphasis actions and toolbars. */
export const AllIntentsGhost: Story = {
  name: 'All tones (Ghost)',
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(['primary', 'secondary', 'neutral', 'success', 'warning', 'danger', 'info'] as const).map(
        (tone) => (
          <Button key={tone} appearance="ghost" tone={tone}>
            {tone}
          </Button>
        ),
      )}
    </div>
  ),
};

/** The four appearances side by side in `tone="primary"`, from the loudest (`filled`) to the quietest (`ghost`). */
export const AllTypesPrimary: Story = {
  name: 'All appearances (Primary)',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button appearance="filled" tone="primary">
        Filled
      </Button>
      <Button appearance="tonal" tone="primary">
        Tonal
      </Button>
      <Button appearance="outlined" tone="primary">
        Outlined
      </Button>
      <Button appearance="ghost" tone="primary">
        Ghost
      </Button>
    </div>
  ),
};

/** The five sizes from `sm` to `2xl`; `xl` is the default and matches the height of text fields, selects and filters. */
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Button size="sm">SM · 28</Button>
      <Button size="md">MD · 32</Button>
      <Button size="lg">LG · 36</Button>
      <Button size="xl">XL · 40 (default)</Button>
      <Button size="2xl">2XL · 48</Button>
    </div>
  ),
};

/** `leftIcon` and `rightIcon` sit beside the label; `iconOnly` makes a square button that needs an `aria-label`. */
export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Button leftIcon={<Star />}>Left icon</Button>
      <Button rightIcon={<Star />}>Right icon</Button>
      <Button iconOnly leftIcon={<Star />} aria-label="Favorite" />
    </div>
  ),
};

export const WithBadge: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A count or status dot pinned to the top-right corner. The badge is aria-hidden; ' +
          '`badgeLabel` is read after the button name instead ("Inbox, 5 unread").',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', padding: 8 }}>
      <Button leftIcon={<Plus />} appearance="filled" tone="secondary" badge={5} badgeLabel="5 new">
        Button
      </Button>
      <Button iconOnly leftIcon={<Bell />} appearance="tonal" tone="neutral" badge={12} badgeLabel="12 unread" aria-label="Notifications" />
      <Button leftIcon={<Plus />} appearance="outlined" tone="success" badge="9+" badgeLabel="more than 9 new">
        Button
      </Button>
      <Button iconOnly leftIcon={<Bell />} appearance="ghost" tone="neutral" badge={{ dot: true }} badgeLabel="new activity" aria-label="Activity" />
      <Button appearance="tonal" tone="primary" badge={{ value: 3, tone: 'info' }} badgeLabel="3 drafts">
        Drafts
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Notifications, 12 unread' })).toBeInTheDocument();
    // The sr-only badge text sits inside the label span, so the name reads
    // "Drafts, 3 drafts" (whitespace around the comma isn't meaningful).
    await expect(canvas.getByRole('button', { name: /^Drafts\s*,\s*3 drafts$/ })).toBeInTheDocument();
  },
};

/**
 * A cart counter on an icon button (FUME T3): a square badge takes its corners
 * from the theme's radius (square in a radius-0 theme), and at 0 it is not
 * rendered — pass `badge={count || undefined}`.
 */
export const IconCounter: Story = {
  render: function Render() {
    const [count, setCount] = useState(2);
    return (
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 8 }}>
        <Button
          iconOnly
          leftIcon={<Cart />}
          appearance="ghost"
          tone="neutral"
          aria-label="Cart"
          badge={count ? { value: count, shape: 'square', tone: 'neutral' } : undefined}
          badgeLabel={count ? `${count} items` : undefined}
        />
        <Button size="sm" appearance="outlined" tone="neutral" onClick={() => setCount((n) => (n ? 0 : 2))}>
          {count ? 'Empty the cart' : 'Add two'}
        </Button>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Cart, 2 items' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Empty the cart' }));
    await expect(canvas.getByRole('button', { name: 'Cart' })).toBeInTheDocument();
    await expect(canvasElement.querySelector('[data-slot="button-badge"]')).toBeNull();
  },
};

/** `fullWidth` stretches the button to the width of its container — handy in narrow forms, dialogs and mobile layouts. */
/**
 * `opticalIcon`: a chevron or arrow is pulled toward the edge by the empty
 * space around its drawing, so the padding reads the same on both sides.
 * Left column without it, right column with it.
 */
export const OpticalIcon: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 280px))', gap: 12 }}>
      {[false, true].map((optical) => (
        <div key={String(optical)} style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
          <Button size="2xl" fullWidth opticalIcon={optical} rightIcon={<NavArrowRight />} data-testid={optical ? 'next' : undefined}>
            Next step
          </Button>
          <Button size="2xl" fullWidth appearance="outlined" tone="neutral" opticalIcon={optical} leftIcon={<NavArrowLeft />} data-testid={optical ? 'back' : undefined}>
            Back
          </Button>
          <Button opticalIcon={optical} rightIcon={<ArrowRight />} data-testid={optical ? 'arrow' : undefined}>
            Continue
          </Button>
          <Button size="md" appearance="ghost" opticalIcon={optical} leftIcon={<ArrowLeft />}>
            All recipes
          </Button>
          <Button iconOnly opticalIcon={optical} leftIcon={<NavArrowRight />} aria-label="Next" data-testid={optical ? 'icon-only' : undefined} />
        </div>
      ))}
    </div>
  ),
  // Measures only (no input): the visible gap from the edge to the label
  // equals the gap from the drawn icon to the other edge, within 1px.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ink = (button: HTMLElement) => {
      const svg = button.querySelector('svg')!;
      const path = svg.querySelector('path')!;
      const r = path.getBoundingClientRect();
      const half = ((parseFloat(getComputedStyle(path).strokeWidth) || 0) / 2) * (svg.getBoundingClientRect().width / svg.viewBox.baseVal.width);
      return { left: r.left - half, right: r.right + half };
    };
    const label = (button: HTMLElement) => button.querySelector('[data-slot=button] > span > span')!.getBoundingClientRect();
    for (const id of ['next', 'arrow']) {
      const button = canvas.getByTestId(id);
      const b = button.getBoundingClientRect();
      const before = label(button).left - b.left;
      const after = b.right - ink(button).right;
      await expect(Math.abs(before - after)).toBeLessThanOrEqual(1);
    }
    const back = canvas.getByTestId('back');
    const b = back.getBoundingClientRect();
    await expect(Math.abs(ink(back).left - b.left - (b.right - label(back).right))).toBeLessThanOrEqual(1);
    // Icon-only stays centred: no margin set.
    const icon = canvas.getByTestId('icon-only').querySelector('svg')!;
    await expect(icon.style.marginInlineStart).toBe('');
  },
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Button fullWidth>Full width</Button>
    </div>
  ),
};

export const AsChild: Story = {
  name: 'asChild — button-styled link',
  parameters: {
    docs: {
      description: {
        story:
          'With `asChild`, Button styles apply to the child element directly instead ' +
          'of wrapping it in a <button> — useful for router links that need to look ' +
          'like a Button but keep their own semantics/navigation behavior. Note this ' +
          'is `asChild` + Button\'s default `appearance="filled"` look — see the next story ' +
          'for `asChild` used without any Button visual styling.',
      },
    },
  },
  render: () => (
    <Button asChild>
      <a href="#">I am an &lt;a&gt;, styled as a Button</a>
    </Button>
  ),
};

export const AsChildPlainLink: Story = {
  name: 'asChild — mechanism only, no Button look',
  parameters: {
    docs: {
      description: {
        story:
          '`asChild` only decides *what element renders* (Slot clones Button\'s ' +
          'classes onto your child instead of wrapping it in a <button>) — it has ' +
          'no opinion on visual style. Here `className` overrides Button\'s own ' +
          'classes entirely, so the result reads as an ordinary text link (color, ' +
          'hover underline) rather than a button-shaped one. Use this when you want ' +
          'a real <a> in the DOM without inheriting Button\'s look at all.',
      },
    },
  },
  render: () => (
    <Button
      asChild
      className="h-auto! w-auto! bg-transparent! border-none! p-0! text-[var(--color-text-text-link)]! underline-offset-4 hover:underline"
    >
      <a href="#">Plain text link, via asChild</a>
    </Button>
  ),
};

/** `disabled` takes the button out of the tab order and ignores every event; use `softDisabled` when people need to learn why. */
export const Disabled: Story = {
  args: { children: 'Disabled', disabled: true },
};

// Soft-disable: the button stays in the tab order, so keyboard and
// screen-reader users can reach it and hear the tooltip's reason.
/** `softDisabled` looks disabled and ignores clicks, Enter and Space, but stays focusable so a Tooltip can say why the action is unavailable. */
export const SoftDisabledWithReason: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button softDisabled onClick={args.onClick}>
          Publish
        </Button>
      </TooltipTrigger>
      <TooltipContent>Add a title before publishing</TooltipContent>
    </Tooltip>
  ),
  // Guards the softDisabled contract: reachable by Tab, reason exposed as
  // a tooltip, click/Enter/Space swallowed.
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Publish' });

    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).not.toBeDisabled();

    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(
      await within(document.body).findByRole('tooltip'),
    ).toHaveTextContent('Add a title before publishing');

    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).not.toHaveBeenCalled();
  }),
};

/** `loading` shows a spinner where the left icon goes and disables the button — here across appearances and as an icon-only button. */
export const Loading: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Button loading>Filled</Button>
      <Button appearance="tonal" loading>
        Tonal
      </Button>
      <Button appearance="outlined" loading>
        Outlined
      </Button>
      <Button iconOnly loading aria-label="Loading" />
    </div>
  ),
};

function LoadingToggleDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      {/* No leftIcon on purpose: this is the case that used to grow on loading. */}
      <Button loading={loading} data-testid="subject">
        Save
      </Button>
      <Button appearance="outlined" tone="neutral" onClick={() => setLoading((v) => !v)}>
        Toggle loading
      </Button>
    </div>
  );
}

/**
 * Turning on loading keeps the button's width, with or without a leftIcon.
 * The play function toggles loading and checks that the width stays the
 * same, the spinner shows, and the button keeps its accessible name while
 * busy.
 */
export const LoadingKeepsWidth: Story = {
  name: 'Test: loading keeps width',
  render: () => <LoadingToggleDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const subject = canvas.getByTestId('subject');
    const before = subject.getBoundingClientRect().width;

    await userEvent.click(canvas.getByRole('button', { name: 'Toggle loading' }));

    await waitFor(() => expect(subject).toHaveAttribute('aria-busy', 'true'));
    await expect(subject.querySelector('[data-slot="spinner"]')).not.toBeNull();
    await expect(Math.abs(subject.getBoundingClientRect().width - before)).toBeLessThan(0.5);
    // Label hidden with opacity, not visibility — still the accessible name.
    await expect(canvas.getByRole('button', { name: 'Save' })).toBe(subject);

    await userEvent.click(canvas.getByRole('button', { name: 'Toggle loading' }));
    await waitFor(() => expect(subject).not.toHaveAttribute('aria-busy'));
    await expect(Math.abs(subject.getBoundingClientRect().width - before)).toBeLessThan(0.5);
  },
};

function LoadingFocusDemo() {
  const [loading, setLoading] = useState(false);
  const [saves, setSaves] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button
        loading={loading}
        onClick={() => {
          setSaves((n) => n + 1);
          setLoading(true);
          setTimeout(() => setLoading(false), 600);
        }}
      >
        Save
      </Button>
      <span data-testid="saves">{saves}</span>
    </div>
  );
}

/** While `loading`, the button keeps keyboard focus and ignores further presses; focus is still there when it finishes. */
export const LoadingKeepsFocus: Story = {
  name: 'Test: loading keeps focus',
  render: () => <LoadingFocusDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const save = canvas.getByRole('button', { name: 'Save' });
    save.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(save).toHaveAttribute('aria-busy', 'true'));
    await expect(save).toHaveAttribute('aria-disabled', 'true');
    await expect(save).not.toBeDisabled();
    await expect(save).toHaveFocus();
    // A second press while busy does nothing.
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByTestId('saves')).toHaveTextContent('1');
    await waitFor(() => expect(save).not.toHaveAttribute('aria-busy'));
    await expect(save).toHaveFocus();
  },
};

function InteractiveLoadingDemo() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleClick = () => {
    if (status !== 'idle') return;
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1600);
    setTimeout(() => setStatus('idle'), 3200);
  };

  return (
    <>
      {/* Scoped keyframe for the checkmark's entrance — a quick scale+fade
          pop, not just an instant swap. Kept local to this story; if this
          feels right, it's a good candidate to promote into globals.css
          as a reusable `animate-pop-in` utility. */}
      <style>{`
        @keyframes button-check-pop {
          0% { opacity: 0; transform: scale(0.4) rotate(-15deg); }
          60% { opacity: 1; transform: scale(1.15) rotate(4deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
      `}</style>
      <Button
        onClick={handleClick}
        loading={status === 'loading'}
        tone={status === 'success' ? 'success' : 'primary'}
        className="w-[160px]" // fixed to fit the widest label ("Save changes") so width doesn't jump between states — content stays centered via Button's own justify-center
        leftIcon={
          status === 'success' ? (
            <Check style={{ animation: 'button-check-pop 320ms cubic-bezier(0.34,1.56,0.64,1)' }} />
          ) : undefined
        }
      >
        {status === 'idle' && 'Save changes'}
        {status === 'loading' && 'Saving…'}
        {status === 'success' && 'Saved'}
      </Button>
    </>
  );
}

export const InteractiveLoading: Story = {
  name: 'Interactive: loading → success',
  parameters: {
    docs: {
      description: {
        story:
          'Click to trigger a simulated async action: Filled Primary → loading ' +
          'spinner → Filled Success with an animated checkmark → back to idle. ' +
          'The tone color transition (primary → success) rides the same ' +
          'background-color transition every Button already has, so it crossfades ' +
          'smoothly on its own — only the checkmark needed its own pop-in keyframe.',
      },
    },
  },
  render: () => <InteractiveLoadingDemo />,
};

/** `success`: a tick draws itself in place of the icon — pair it with a label that says so. */
export const Success: Story = {
  render: () => {
    const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
    return (
      <Button
        appearance="tonal"
        tone={state === 'done' ? 'success' : 'primary'}
        loading={state === 'busy'}
        success={state === 'done'}
        onClick={() => {
          if (state === 'done') return setState('idle');
          setState('busy');
          setTimeout(() => setState('done'), 1200);
        }}
      >
        {state === 'done' ? 'Exported' : 'Export'}
      </Button>
    );
  },
};
