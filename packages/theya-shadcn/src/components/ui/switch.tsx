'use client';

import { forwardRef, useId } from 'react';
import { useMissingNameWarning } from '../../lib/a11y-dev';
import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check } from 'iconoir-react';
import { cn } from '../../lib/utils';

/** Requires: npm i @radix-ui/react-switch */

const switchVariants = cva(
  [
    'group/switch relative inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full border-0',
    // 20px tall track, 24px tall invisible hit area (WCAG 2.5.8).
    "after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-['']",
    // Forced colors drop the fills: draw the track and its on state with system colors.
    'forced-colors:forced-color-adjust-none forced-colors:bg-[Canvas]! forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] forced-colors:data-[state=checked]:bg-[Highlight]! forced-colors:data-[state=checked]:border-[Highlight]',
    // Off track: secondary-strong, 4.69:1 on white and 3.01:1 on the dark surface
    // (WCAG 1.4.11); it was 2.62 / 1.87. The white thumb on it is 4.69:1.
    'bg-[var(--color-bg-secondary-bg-secondary-strong)] shadow-track',
    // Off — big jump to a dark fill on hover per the Figma spec.
    'hover:not-disabled:data-[state=unchecked]:bg-[var(--color-bg-secondary-bg-secondary-hover)]',
    // Disabled off — combined with data-state so specificity always wins
    // over the checked/hover color rules (same fix as Checkbox/Radio).
    'disabled:data-[state=unchecked]:bg-[var(--color-bg-secondary-bg-secondary-subtle)]',
    'transition-[background-color,transform] duration-standard ease-enter motion-reduce:transition-none',
    'cursor-pointer disabled:cursor-not-allowed',
    'motion-safe:active:not-disabled:scale-[0.95]',
    'focus-visible:outline-none',
    'focus-visible:data-[state=unchecked]:focus-ring',
  ],
  {
    variants: {
      tone: {
        primary: '',
        warning: '',
        danger: '',
      },
    },
    compoundVariants: [
      {
        tone: 'primary',
        class: [
          'data-[state=checked]:bg-[var(--color-bg-primary-bg-primary)]',
          'hover:not-disabled:data-[state=checked]:bg-[var(--color-bg-primary-bg-primary-hover)]',
          'disabled:data-[state=checked]:bg-[var(--color-bg-primary-bg-primary-subtle)] disabled:data-[state=checked]:border-transparent',
          'focus-visible:data-[state=checked]:focus-ring',
          // A 1px primary edge outlines the checked track (WCAG 1.4.11). Dark: blue on
          // the surface is 2.71:1, the light-primary edge 5.95:1. Light: the edge
          // matches the fill in most themes; in Lime the fill #9fe870 is 1.47:1 on
          // white and the edge (forest green) is what shows.
          'not-disabled:data-[state=checked]:inset-ring not-disabled:data-[state=checked]:inset-ring-[var(--color-border-border-primary)]',
        ],
      },
      {
        tone: 'warning',
        class: [
          'data-[state=checked]:bg-[var(--color-bg-warning-bg-warning)]',
          'hover:not-disabled:data-[state=checked]:bg-[var(--color-bg-warning-bg-warning-hover)]',
          'disabled:data-[state=checked]:bg-[var(--color-bg-warning-bg-warning-subtle)] disabled:data-[state=checked]:border-transparent',
          'focus-visible:data-[state=checked]:focus-ring-warning',
          // The amber track is 1.89:1 on white and 2.41:1 on the dark surface: the warning edge is 6.5:1+.
          'not-disabled:data-[state=checked]:inset-ring not-disabled:data-[state=checked]:inset-ring-[var(--color-border-border-warning)]',
        ],
      },
      {
        tone: 'danger',
        class: [
          'data-[state=checked]:bg-[var(--color-bg-danger-bg-danger)]',
          'hover:not-disabled:data-[state=checked]:bg-[var(--color-bg-danger-bg-danger-hover)]',
          'disabled:data-[state=checked]:bg-[var(--color-bg-danger-bg-danger-subtle)] disabled:data-[state=checked]:border-transparent',
          'focus-visible:data-[state=checked]:focus-ring-error',
          // Dark: the red track is 1.84:1; the danger edge is 3.6:1.
          '[[data-theme=dark]_&]:not-disabled:data-[state=checked]:inset-ring [[data-theme=dark]_&]:not-disabled:data-[state=checked]:inset-ring-[var(--color-border-border-danger)]',
        ],
      },
    ],
    defaultVariants: { tone: 'primary' },
  },
);

// Thumb edge when on: the ink that belongs on that tone's fill (see Thumb).
const THUMB_EDGE: Record<'primary' | 'warning' | 'danger', string> = {
  primary: 'data-[state=checked]:inset-ring-[color:var(--color-icon-icon-on-primary)]',
  warning: 'data-[state=checked]:inset-ring-[color:var(--color-icon-icon-on-warning)]',
  danger: 'data-[state=checked]:inset-ring-[color:var(--color-icon-icon-on-danger)]',
};

export interface SwitchProps
  extends ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    VariantProps<typeof switchVariants> {
  label?: ReactNode;
  description?: ReactNode;
  /** Shows a checkmark inside the thumb when on. Default true — set false to hide it. */
  checkIcon?: boolean;
}

export const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  function Switch(
    {
      tone = 'primary',
      checkIcon = true,
      label,
      description,
      disabled,
      className,
      id,
      'aria-label': ariaLabel,
      ...rest
    },
    ref,
  ) {

    const generatedId = useId();
    const resolvedId = id ?? generatedId;
    useMissingNameWarning('Switch', resolvedId);
    const descriptionId = description ? `${resolvedId}-description` : undefined;

    const track = (
      <SwitchPrimitive.Root
        ref={ref}
        id={resolvedId}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-describedby={descriptionId}
        className={cn(switchVariants({ tone }), className)}
        {...rest}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            'group relative flex items-center justify-center',
            'size-[14px] rounded-full bg-[var(--color-icon-icon-on-dark)] shadow-thumb',
            'forced-colors:bg-[ButtonText] forced-colors:group-data-[state=checked]:bg-[HighlightText] forced-colors:data-[state=checked]:bg-[HighlightText]',
            // Mirrored in RTL: the thumb starts at the inline-start edge.
            'translate-x-[3px] data-[state=checked]:translate-x-[19px] rtl:-translate-x-[3px] rtl:data-[state=checked]:-translate-x-[19px]',
            // Squish: while the track is pressed the thumb stretches to 20px toward
            // the side it will move to (from the checked side it grows inward, so
            // its start shifts left by the extra 6px), then springs across on release.
            'group-enabled/switch:group-active/switch:w-[20px]',
            'data-[state=checked]:group-enabled/switch:group-active/switch:translate-x-[13px] rtl:data-[state=checked]:group-enabled/switch:group-active/switch:-translate-x-[13px]',
            'transition-[translate,width] duration-moderate ease-spring motion-reduce:transition-none',
            // The white thumb gets an edge in the track's own ink (on-<fill>): white,
            // so invisible, where the fills are dark; dark where a theme makes them
            // pale (Lime: primary #9fe870 1.47:1, secondary-strong #bacce5 1.63:1
            // against white — #197). Off track = secondary-strong; on = the tone.
            'inset-ring inset-ring-[color:var(--color-icon-icon-on-secondary)]',
            THUMB_EDGE[tone ?? 'primary'],
          )}
        >
          {checkIcon && (
            <Check
              width={10}
              height={10}
              aria-hidden="true"
              className={cn(
                // Thumb is a fixed white circle in both themes (bg-icon-
                // on-dark, a primitive white, not theme-reactive) — the
                // checkmark needs a fixed dark color to match, not the
                // theme-reactive icon-icon token (slate-500 in light, but
                // slate-005/near-white in dark, so it vanished against the
                // white thumb once dark mode flipped it). icon-on-light is
                // the fixed dark glyph for a light surface in both themes.
                'text-[var(--color-icon-icon-on-light)]',
                'scale-50 opacity-0 transition-[opacity,transform] duration-fast ease-enter motion-reduce:transition-none',
                'group-data-[state=checked]:scale-100 group-data-[state=checked]:opacity-100',
                'group-data-[state=checked]:duration-moderate group-data-[state=checked]:ease-spring',
              )}
            />
          )}
        </SwitchPrimitive.Thumb>
      </SwitchPrimitive.Root>
    );

    if (!label) return track;

    return (
      <div className="inline-flex flex-col items-start gap-[var(--size-margin-margin-2xs)]">
        <label
          htmlFor={resolvedId}
          className={cn(
            'inline-flex items-center gap-[var(--size-margin-margin-xs)] cursor-pointer',
            disabled && 'cursor-not-allowed',
          )}
        >
          {track}
          <span className={cn(disabled && 'text-[var(--color-text-text-subtler)] opacity-[0.48]')}>{label}</span>
        </label>
        {description && (
          <span id={descriptionId} className="font-body font-normal text-body-s text-[var(--color-text-text-subtler)] ps-[44px]">
            {description}
          </span>
        )}
      </div>
    );
  },
);
