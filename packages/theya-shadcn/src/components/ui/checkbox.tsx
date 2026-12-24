'use client';

import { forwardRef, useId } from 'react';
import { useMissingNameWarning } from '../../lib/a11y-dev';
import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check, Minus } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { FieldErrorIcon } from './field-error-icon';

/**
 * Rebuilt on Radix Checkbox instead of a visually-hidden native `<input>`.
 * Radix's Root renders as a real `<button role="checkbox">` and natively
 * supports a three-state `checked` (true | false | 'indeterminate') —
 * so indeterminate no longer needs a manual useEffect setting
 * `.indeterminate` on a ref.
 *
 * State is controlled via Radix's own `checked` / `defaultChecked` /
 * `onCheckedChange` (not the native `checked`/`onChange` pair, since the
 * interactive element is a button, not an `<input>`). `indeterminate` is
 * kept as a convenience alias for checked="indeterminate".
 *
 * On-primary surface: wrap an ancestor in `data-surface="primary"` (e.g.
 * DataGridToolbar's selected/bulk-action bar, which is itself painted
 * with --color-bg-primary-bg-primary) and this checkbox reverses its
 * palette automatically — white outline/fill, primary-blue check mark.
 * This is done with the `[[data-surface=primary]_&]:` ancestor variant
 * rather than remapping --color-bg-primary-bg-primary itself in
 * globals.css, because that same token colors the ancestor bar's own
 * background — a blanket remap scoped to that element would repaint the
 * bar white along with the checkbox. Scoping per-utility to "descendant
 * of [data-surface=primary]" only touches the checkbox.
 *
 * Requires: npm i @radix-ui/react-checkbox
 */

const checkboxVariants = cva(
  [
    'peer relative inline-flex shrink-0 items-center justify-center',
    // Invisible hit area, at least 24px (WCAG 2.5.8); the inset is per size below.
    "after:absolute after:content-['']",
    'rounded-[var(--size-border-radius-border-radius-md)]',
    'bg-[var(--color-bg-input-bg-input)] shadow-track border border-solid',
    'transition-[background-color,border-color,box-shadow] duration-standard ease-enter',
    'motion-reduce:transition-none',
    'cursor-pointer disabled:cursor-not-allowed',
    'motion-safe:active:not-disabled:scale-[0.9]',
    'focus-visible:outline-none',
    // State selectors use aria-checked, not data-state: a Tooltip (or any
    // Radix trigger) wrapped around the box with asChild overwrites data-state
    // with its own ("closed"), and the box then drew as unchecked (2026-11-23,
    // DataGridToolbar's indeterminate select-all on the primary bar).
    // Disabled always wins, regardless of checked/indeterminate/error —
    // each combined with aria-checked so it has the same (two-attribute)
    // specificity as the checked/error color rules below and can't lose
    // to them regardless of class source order. This is the fix for the
    // bug where Disabled+checked/indeterminate stayed blue instead of
    // turning gray like Disabled+unchecked.
    'disabled:aria-[checked=false]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
    'disabled:aria-[checked=false]:border-[var(--color-border-border)]',
    'disabled:aria-checked:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
    'disabled:aria-checked:border-[var(--color-border-border)]',
    'disabled:aria-[checked=mixed]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
    'disabled:aria-[checked=mixed]:border-[var(--color-border-border)]',
  ],
  {
    variants: {
      size: {
        sm: 'size-[16px] after:-inset-1', // 16px box, 24px hit area
        md: 'size-[var(--size-size-control-size-control-xs)] after:-inset-0.5', // 20px box, 24px hit area
      },
      error: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        error: false,
        class: [
          // WCAG 1.4.11 non-text contrast fix: border-subtle (slate-100,
          // #bec0e9) was only 1.76:1 on white — well under the 3:1 floor
          // for a UI-component boundary. border-default (= border-subtle:
          // slate-350 light / slate-400 dark) clears 3:1 in both themes.
          'border-[var(--color-border-border)]',
          // On a table header's fill (neutral-subtle, #edeef8 light) border-default fell to 2.60:1 (1.4.11, select-all in
          // DataGrid, issue #107). border-secondary is the next ramp step: 4.06:1 there; in dark it equals border-default.
          '[[data-slot=table-head]_&]:not-disabled:aria-[checked=false]:border-[var(--color-border-border-secondary)]',
          '[[data-slot=table-head]_&]:hover:not-disabled:aria-[checked=false]:border-[var(--color-border-border-primary)]',
          'hover:not-disabled:aria-[checked=false]:border-[var(--color-border-border-primary)]',
          // The edge is the primary border: it matches the fill in most themes, and
          // shows where the fill is pale (Lime light #9fe870, 1.47:1 on white).
          'aria-checked:bg-[var(--color-bg-primary-bg-primary)] aria-checked:border-[var(--color-border-border-primary)]',
          'aria-[checked=mixed]:bg-[var(--color-bg-primary-bg-primary)] aria-[checked=mixed]:border-[var(--color-border-border-primary)]',
          // Dark: the blue fill is 2.71:1 on the surface, under the 3:1 a box's edge
          // needs (WCAG 1.4.11), so the light primary edge (5.95:1) outlines it.
          // Not on a primary surface, where the box is white.
          '[[data-theme=dark]_&:not([data-surface=primary]_*)]:not-disabled:aria-checked:border-[var(--color-border-border-primary)]',
          '[[data-theme=dark]_&:not([data-surface=primary]_*)]:not-disabled:aria-[checked=mixed]:border-[var(--color-border-border-primary)]',
          'focus-visible:focus-ring',
          // --- on-primary surface overrides (not disabled, not error) ---
          // Unchecked: default border swaps for the on-primary outline.
          '[[data-surface=primary]_&]:not-disabled:aria-[checked=false]:border-[var(--color-border-border-on-primary)]',
          '[[data-surface=primary]_&]:hover:not-disabled:aria-[checked=false]:border-[var(--color-border-border-on-primary)]',
          // Checked/indeterminate: white fill instead of the brand-blue
          // fill, since the surface itself already is that blue.
          '[[data-surface=primary]_&]:aria-checked:bg-[var(--color-bg-primary-on-primary)]',
          '[[data-surface=primary]_&]:aria-checked:border-transparent',
          '[[data-surface=primary]_&]:aria-[checked=mixed]:bg-[var(--color-bg-primary-on-primary)]',
          '[[data-surface=primary]_&]:aria-[checked=mixed]:border-transparent',
          // Focus ring: low-alpha white instead of the brand focus ring,
          // which would be nearly invisible against the primary fill.
          '[[data-surface=primary]_&]:focus-visible:focus-ring-on-primary',
        ],
      },
      {
        error: true,
        class: [
          'border-[var(--color-border-border-danger)]',
          // The danger edge stays on checked and mixed, as on the primary box: it
          // matches the fill in most themes and shows where the fill is pale
          // (Lime light #ff9686, 2.11:1 on white; its edge is 4.0:1, issue #225).
          // Dark: the red fill is 1.84:1 on the surface; the danger edge is 3.6:1.
          'aria-checked:bg-[var(--color-bg-danger-bg-danger)] aria-checked:border-[var(--color-border-border-danger)]',
          'aria-[checked=mixed]:bg-[var(--color-bg-danger-bg-danger)] aria-[checked=mixed]:border-[var(--color-border-border-danger)]',
          // Translucent like every other ring (accepted deviation 2026-09-27:
          // the ring's contrast is changed by the token, never per component).
          'focus-visible:focus-ring-error',
        ],
      },
    ],
    defaultVariants: {
      size: 'md',
      error: false,
    },
  },
);

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, 'checked'>,
    VariantProps<typeof checkboxVariants> {
  /** Convenience for checked="indeterminate" — shows a dash instead of a checkmark. */
  indeterminate?: boolean;
  /** Controlled checked state. Accepts a plain boolean, or 'indeterminate' directly. */
  checked?: boolean | 'indeterminate';
  /** Label shown next to the box. Omit for a bare checkbox with no text. */
  label?: ReactNode;
  /** Small helper text below the label — only rendered when `label` is set. */
  description?: ReactNode;
}

export const Checkbox = forwardRef<ElementRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  function Checkbox(
    {
      indeterminate = false,
      checked,
      size = 'md',
      error = false,
      label,
      description,
      disabled,
      className,
      id,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...rest
    },
    ref,
  ) {

    const resolvedChecked = indeterminate ? 'indeterminate' : checked;
    const iconSize = size === 'sm' ? 12 : 16;

    const generatedId = useId();
    const resolvedId = id ?? generatedId;
    useMissingNameWarning('Checkbox', resolvedId);
    const descriptionId = description ? `${resolvedId}-description` : undefined;

    const box = (
      <CheckboxPrimitive.Root
        ref={ref}
        id={resolvedId}
        disabled={disabled}
        checked={resolvedChecked}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        // Ties the checkbox to its description text (WCAG 1.3.1 / 4.1.2) —
        // without this, a screen reader announces the label but never
        // reads the description span, since it's just a visual sibling.
        aria-describedby={descriptionId}
        // The danger color alone doesn't say "invalid" (WCAG 1.4.1 / 3.3.1).
        aria-invalid={error || undefined}
        className={cn(checkboxVariants({ size, error }), className)}
        {...rest}
      >
        {/* forceMount + CSS-driven visibility instead of Radix's default
            conditional mount/unmount — the icon fades/scales in via
            data-state instead of being inserted/removed from the DOM,
            which is what was causing the docs canvas height to jump on
            every checked/unchecked toggle. */}
        <CheckboxPrimitive.Indicator
          forceMount
          className={cn(
            'flex items-center justify-center',
            disabled
              ? 'text-[var(--color-icon-icon-subtle)]'
              : [
                  // Default (on the brand primary fill): the on-primary
                  // color — white in Theya, dark for a light brand fill
                  // (product profiles, e.g. a lime primary).
                  'text-[var(--color-text-text-on-primary)]',
                  // On a primary surface the box itself is filled white
                  // (see checkboxVariants above), so the mark takes the
                  // bar's own fill color, cut out of the white box. A light
                  // brand fill (lime, ash dark) sets --checkbox-tick-on-primary
                  // to its dark ink (build-profiles). icon-primary was light in
                  // dark themes and vanished on the white box (issue #228).
                  // Important: gradient-canvas.css gives everything inside a field
                  // box on the primary surface the field's own text color (light
                  // in dark), and the unchecked box carries bg-input.
                  '[[data-surface=primary]_&]:text-[var(--checkbox-tick-on-primary,var(--color-bg-primary-bg-primary))]! [[data-surface=primary]_&]:[&_*]:text-[var(--checkbox-tick-on-primary,var(--color-bg-primary-bg-primary))]!',
                ],
            'group/mark',
            // Checked: the tick is drawn along its stroke (see the Check below), so the
            // indicator itself just appears. Indeterminate: the dash pops in on the spring.
            'scale-50 opacity-0 transition-[opacity,scale] duration-fast ease-enter motion-reduce:transition-none',
            'data-[state=checked]:scale-100 data-[state=checked]:opacity-100 data-[state=checked]:duration-0',
            'data-[state=indeterminate]:scale-100 data-[state=indeterminate]:opacity-100 data-[state=indeterminate]:duration-moderate data-[state=indeterminate]:ease-spring',
            disabled && 'opacity-40 data-[state=unchecked]:opacity-0',
          )}
        >
          {resolvedChecked === 'indeterminate' ? (
            // strokeWidth 2.25 (Iconoir default 1.5 ≈ 1px at 16px read too thin on the filled box, issue #168).
            <Minus width={iconSize} height={iconSize} strokeWidth={2.25} aria-hidden="true" />
          ) : (
            <Check
              width={iconSize}
              height={iconSize}
              strokeWidth={2.25}
              aria-hidden="true"
              className={cn(
                // Iconoir's tick path ("M5 13L9 17L19 7") is ~19.8 units long: a 20-unit dash
                // hidden by a 20-unit offset, drawn on by easing the offset to 0.
                '[&_path]:[stroke-dasharray:20] [&_path]:[stroke-dashoffset:20]',
                '[&_path]:transition-[stroke-dashoffset] [&_path]:duration-fast [&_path]:ease-enter motion-reduce:[&_path]:transition-none',
                'group-data-[state=checked]/mark:[&_path]:[stroke-dashoffset:0] group-data-[state=checked]/mark:[&_path]:duration-slow group-data-[state=checked]/mark:[&_path]:ease-glide',
              )}
            />
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );

    if (!label) {
      return box;
    }

    return (
      <div className="inline-flex flex-col items-start gap-[var(--size-margin-margin-2xs)]">
        <label
          htmlFor={resolvedId}
          className={cn(
            'inline-flex items-center gap-[var(--size-margin-margin-xs)] cursor-pointer',
            disabled && 'cursor-not-allowed',
          )}
        >
          {box}
          <span
            className={cn(
              disabled && 'text-[var(--color-text-text-subtler)] opacity-[0.48]',
              '[[data-surface=primary]_&]:text-[var(--color-text-text-on-primary)]',
            )}
          >
            {label}
          </span>
        </label>
        {description && (
          <span
            id={descriptionId}
            className={cn(
              'font-body font-normal text-body-s text-[var(--color-text-text-subtler)]',
              size === 'sm' ? 'ps-[24px]' : 'ps-[28px]',
              '[[data-surface=primary]_&]:text-[var(--color-text-text-subtle-on-primary)]',
              // With `error` the description is the error message: danger text
              // plus the error icon, like a field's message, not color alone.
              error && !disabled && 'inline-flex items-start gap-1 text-[var(--color-text-text-danger)]',
            )}
          >
            {error && !disabled && <FieldErrorIcon className="mt-0.5 shrink-0 text-[var(--color-icon-icon-danger)]" />}
            {description}
          </span>
        )}
      </div>
    );
  },
);
