'use client';

import * as TogglePrimitive from '@radix-ui/react-toggle';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';
import { decorativeChildren } from '../../lib/decorative-icon';
import { isIconOnlyContent } from '../../lib/icon-only';
import { reserveBoldWidth } from '../../lib/reserve-bold';

/**
 * Single two-state (pressed/unpressed) button on Radix Toggle.
 * "tonal" always shows a soft fill: neutral tonal (matching Button's
 * Tonal+Default) when off, switching to blue/primary tonal (matching
 * Button's Tonal+Primary) when on — the transition itself is the
 * "selected" signal, not just a border or text-color change.
 */
const toggleVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    // A brand's field radius (--theme-radius-field) applies here too: toggles pick a
    // value like a field and sit next to fields (Maria, 2026-11-08, T4).
    'rounded-[var(--theme-radius-field,var(--size-border-radius-border-radius-md))]',
    'font-normal text-[var(--color-text-text-subtle)]',
    'transition-[background-color,border-color,color,box-shadow] duration-standard ease-enter motion-reduce:transition-none',
    'outline-none cursor-pointer',
    'focus-visible:focus-ring',
    // State shadows (nm-01): none in the default theme; on = pressed.
    'shadow-control hover:not-disabled:shadow-control-hover data-[state=on]:shadow-control-pressed',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-[state=on]:text-[var(--color-text-text-link-on-tonal)]',
    // On is also shown without colour: the label turns semibold (WCAG 1.4.1;
    // Мария, 2026-12-01, option A — the same cue as Pagination's current page).
    'data-[state=on]:font-semibold',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
  ],
  {
    variants: {
      appearance: {
        tonal: [
          'data-[state=off]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
          'data-[state=off]:hover:not-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]',
          'data-[state=on]:bg-[var(--color-bg-primary-bg-primary-subtle)]',
          'data-[state=on]:hover:not-disabled:bg-[var(--color-bg-primary-bg-primary-subtle-hover)]',
        ],
        outlined: [
          'border border-solid bg-transparent',
          'data-[state=off]:border-[var(--color-border-border)]',
          'data-[state=off]:hover:not-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
          // Selected border switches neutral -> primary, matching
          // ToggleGroupItem's own on-state frame color exactly (see
          // toggle-group.tsx) so a standalone Toggle and a grouped one
          // read as the same control. Fixed 2026-09-26 (dark-theme QA) —
          // was stuck on border-default in every state.
          'data-[state=on]:border-[var(--color-border-border-primary)]',
          'data-[state=on]:bg-[var(--color-bg-primary-bg-primary-subtle)]',
        ],
        ghost: [
          'bg-transparent',
          'data-[state=off]:hover:not-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
          'data-[state=on]:bg-[var(--color-bg-primary-bg-primary-subtle)]',
        ],
      },
      size: {
        sm: 'h-[var(--size-size-control-size-control-lg)] min-w-[var(--size-size-control-size-control-lg)] px-2 text-body-s', // 32px
        md: 'h-[var(--size-size-control-size-control-2xl)] min-w-[var(--size-size-control-size-control-2xl)] px-3 text-body-m', // 40px — shared default row height with TextField/Select/Filter/Button
        lg: 'h-[var(--size-size-control-size-control-4xl)] min-w-[var(--size-size-control-size-control-4xl)] px-4 text-body-m', // 48px
      },
      // Icon-only: drop the side padding so `min-w` (= the row height) makes
      // the control square. With padding kept, sm came out 36x32 and an
      // outlined md 42x40 (border + px-3 + 16px icon > 40).
      iconOnly: {
        true: 'px-0',
        false: '',
      },
    },
    defaultVariants: { appearance: 'ghost', size: 'md', iconOnly: false },
  },
);

export interface ToggleProps
  extends React.ComponentProps<typeof TogglePrimitive.Root>,
    Omit<VariantProps<typeof toggleVariants>, 'iconOnly'> {
  /** Square, icon-only control (no side padding). Detected automatically when the only child is an icon; pass it to override. Needs an `aria-label`. */
  iconOnly?: boolean;
}

function Toggle({ className, appearance, size, iconOnly, children, ...props }: ToggleProps) {
  const square = iconOnly ?? isIconOnlyContent(children);
  return (
    <TogglePrimitive.Root data-slot="toggle"
      data-icon-only={square ? '' : undefined}
      className={cn(toggleVariants({ appearance, size, iconOnly: square }), className)}
      {...props}
    >
      {reserveBoldWidth(decorativeChildren(children, props.asChild), props.asChild)}
    </TogglePrimitive.Root>
  );
}

export { Toggle, toggleVariants };
