'use client';

import { createContext, useContext } from 'react';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';
import { decorativeChildren } from '../../lib/decorative-icon';
import { isIconOnlyContent } from '../../lib/icon-only';
import { toggleVariants } from './toggle';
import { chipShapeClass, type ChipSize } from './chip';
import { reserveBoldWidth } from '../../lib/reserve-bold';

/**
 * Segmented set of Toggles on Radix ToggleGroup. appearance/size flow to
 * every item via context; an item's own appearance/size overrides them.
 *
 * For appearance="outlined" specifically, adjacent items do NOT each
 * draw a real `border` — two real 1px borders side by side at a shared
 * seam always add up to something visibly thicker than the group's own
 * outer edge, and trimming the start border off every item but the
 * first still leaves the neighbor's border on the other side of that
 * seam. Instead, each item's frame is an inset box-shadow, and
 * `not-first:-ms-px` pulls every item but the first back by exactly one
 * pixel so two neighbors' frames land on the SAME pixel column rather
 * than beside each other. The later item paints on top (plus `z-[1]` on
 * pressed), so the seam always shows exactly one line, never two.
 *
 * Items are NOT `flex-1` — each sizes to its own content (padding +
 * label/icon), not an equal share of the group's width. `flex-1` was
 * the earlier bug: text items of very different lengths ("All" vs.
 * "Unread 3") got stretched to the same width, which also threw off
 * how their own padding read. `min-w-0` is removed too, since without
 * `flex-1` there is no reason to let content shrink below its own
 * intrinsic size - `toggleVariants`' own `min-w-[...]` per size is
 * only a floor (keeps icon-only items square), not a target width.
 */
type ToggleSize = VariantProps<typeof toggleVariants>['size'];
/**
 * `chip` (issue #167): items look exactly like a neutral Chip of the same
 * size — own corners, 4px apart, solid when selected — so a single choice
 * reads as one row with the Chips next to it, while keeping ToggleGroup's
 * semantics (type="single": radio group, arrow keys, one tab stop).
 */
export type ToggleGroupAppearance = VariantProps<typeof toggleVariants>['appearance'] | 'chip';

/** Chip items' own look: `tonal` (default, neutral, grey when on) or `outlined` (no fill and the plain border, primary fill when on — FUME T5 #332). */
export type ToggleGroupChipAppearance = 'tonal' | 'outlined';

const ToggleGroupContext = createContext<{ appearance?: ToggleGroupAppearance; size?: ToggleSize; chipSize?: ChipSize; chipAppearance?: ToggleGroupChipAppearance }>({
  size: 'md',
  appearance: 'ghost',
});

export type ToggleGroupProps = React.ComponentProps<typeof ToggleGroupPrimitive.Root> & {
  appearance?: ToggleGroupAppearance;
  size?: ToggleSize;
  /** appearance="chip" only: the chip size, Chip's own scale incl. `xl` (44px). Defaults to `size`. */
  chipSize?: ChipSize;
  /** appearance="chip" only: `tonal` (default) or `outlined` (primary fill when on). */
  chipAppearance?: ToggleGroupChipAppearance;
};

function ToggleGroup({ className, appearance = 'ghost', size, chipSize, chipAppearance, children, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive.Root
      className={cn('flex w-fit items-center', appearance === 'chip' ? 'flex-wrap gap-1' : 'rounded-[var(--theme-radius-field,var(--size-border-radius-border-radius-md))]', className)}
      data-slot="toggle-group"
      data-appearance={appearance}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ appearance, size, chipSize, chipAppearance }}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

// border-0 (below) takes the outlined item's 1px border out of its box; this
// gives it back as padding, so a grouped outlined item keeps a standalone
// Toggle's width and label inset (toggleVariants' px-2 / px-3 / px-4 + 1px).
const OUTLINED_ITEM_PX = { sm: 'px-[calc(0.5rem+1px)]', md: 'px-[calc(0.75rem+1px)]', lg: 'px-[calc(1rem+1px)]' } as const;

export interface ToggleGroupItemProps extends React.ComponentProps<typeof ToggleGroupPrimitive.Item> {
  appearance?: ToggleGroupAppearance;
  size?: ToggleSize;
  /** Square, icon-only item. Detected automatically when the only child is an icon; pass it to override. */
  iconOnly?: boolean;
}

function ToggleGroupItem({ className, children, appearance, size, iconOnly, ...props }: ToggleGroupItemProps) {
  const context = useContext(ToggleGroupContext);
  // An item's own appearance/size wins when set; otherwise it follows the
  // group. (The group always provides an appearance, so checking the
  // context first would make the item prop dead.)
  const resolvedAppearance = appearance ?? context.appearance;
  const resolvedSize = size ?? context.size;
  const square = iconOnly ?? isIconOnlyContent(children);

  if (resolvedAppearance === 'chip') {
    // Neutral Chip, tonal at rest, solid when on — Chip's own classes for
    // these states (chip.tsx TONE_CLASS / SOLID_TONE_CLASS / HOVER_CLASS),
    // keyed on Radix's data-state instead of Chip's own pressed state.
    return (
      <ToggleGroupPrimitive.Item
        data-slot="toggle-group-item"
        data-appearance="chip"
        className={cn(
          'relative inline-flex shrink-0 cursor-pointer items-center gap-1 border border-solid border-transparent ps-2',
          'font-body text-body-xs font-medium whitespace-nowrap outline-none focus-visible:focus-ring',
          'transition-[background-color,border-color,color] duration-standard ease-enter motion-reduce:transition-none',
          '[&_svg]:pointer-events-none [&_svg]:shrink-0',
          chipShapeClass(context.chipSize ?? resolvedSize ?? 'md'),
          'shadow-control hover:shadow-control-hover',
          context.chipAppearance === 'outlined'
            ? cn(
                // Outlined: Chip's outlined rest; on = Chip's solid primary.
                // Literal classes (Tailwind reads them from source); same values as chip.tsx's OUTLINED_CHIP_*.
                'data-[state=off]:border-[var(--color-border-border)] data-[state=off]:bg-transparent data-[state=off]:text-[var(--color-text-text)]',
                'data-[state=off]:hover:border-[var(--color-border-border-primary)]',
                'data-[state=on]:border-transparent data-[state=on]:bg-[var(--color-bg-primary-bg-primary)] data-[state=on]:text-[var(--color-text-text-on-primary)] data-[state=on]:shadow-control-pressed',
                'data-[state=on]:hover:bg-[var(--color-bg-primary-bg-primary-hover)]',
              )
            : cn(
                'data-[state=off]:bg-[var(--color-bg-neutral-bg-neutral-subtle)] data-[state=off]:text-[var(--color-text-text-subtle)]',
                'data-[state=off]:hover:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]',
                'data-[state=on]:bg-[var(--color-bg-neutral-bg-neutral-strong)] data-[state=on]:text-[var(--color-text-text-on-neutral)] data-[state=on]:shadow-control-pressed',
                'data-[state=on]:hover:bg-[var(--color-bg-neutral-bg-neutral-strong-hover)]',
              ),
          // On is also semibold, not only another fill (1.4.1, #327); the width is reserved below.
          'data-[state=on]:font-semibold',
          'disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {reserveBoldWidth(decorativeChildren(children, props.asChild), props.asChild)}
      </ToggleGroupPrimitive.Item>
    );
  }

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-appearance={resolvedAppearance}
      data-icon-only={square ? '' : undefined}
      className={cn(
        toggleVariants({ appearance: resolvedAppearance, size: resolvedSize, iconOnly: square }),
        'shrink-0 rounded-none first:rounded-s-[var(--theme-radius-field,var(--size-border-radius-border-radius-md))]',
        'last:rounded-e-[var(--theme-radius-field,var(--size-border-radius-border-radius-md))]',
        // outlined only: cancel toggleVariants' own real border and draw
        // the seam as an inset shadow instead — see the file-level note.
        'data-[appearance=outlined]:border-0',
        resolvedAppearance === 'outlined' && !square && OUTLINED_ITEM_PX[resolvedSize ?? 'md'],
        'data-[appearance=outlined]:not-first:-ms-px',
        // One frame per item, recolored by state rather than stacked:
        // the grey border token at rest, the primary border token when
        // pressed.
        // In the inset-shadow slot, so the focus ring (the shadow slot) is
        // drawn with it instead of being replaced by it (#277, 2.4.7).
        'data-[appearance=outlined]:data-[state=off]:inset-shadow-[0_0_0_1px_var(--color-border-border)]',
        'data-[appearance=outlined]:data-[state=on]:inset-shadow-[0_0_0_1px_var(--color-border-border-primary)]',
        'data-[appearance=outlined]:data-[state=on]:z-[1]',
        'focus-visible:z-10',
        className,
      )}
      {...props}
    >
      {reserveBoldWidth(decorativeChildren(children, props.asChild), props.asChild)}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
