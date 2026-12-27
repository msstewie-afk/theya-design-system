'use client';

import { forwardRef, useId } from 'react';
import { useMissingNameWarning } from '../../lib/a11y-dev';
import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check } from 'iconoir-react';
import { cn } from '../../lib/utils';

/** Requires: npm i @radix-ui/react-switch */

// Switch look (Maria, 21.12.2026):
// - no edges anywhere — no inset rings on the track or the thumb;
// - disabled = the same switch, see-through (40% light, 50% dark), thumb and
//   check included, instead of separate pale fills and a white thumb;
// - every colour a theme may need to change is a local variable with the
//   default look as its fallback, so a brand profile sets them without new
//   tokens:
//     --switch-track-off         off track            (secondary-strong)
//     --switch-thumb-off         off thumb            (white)
//     --switch-thumb-on          on thumb, primary    (white)
//     --switch-thumb-on-warning  on thumb, warning    (yellow-700 light / white dark)
//     --switch-thumb-on-danger   on thumb, danger     (white)
//     --switch-check             check, primary       (icon-on-light)
//     --switch-check-danger      check, danger        (icon-on-light)
//     --switch-check-warning     check, warning       (white light / icon-on-light dark)
//   Lime sets them to coloured thumbs with white checks (#197).
// In light themes the white thumb on the amber track is 1.89:1, so the
// warning thumb there is yellow-700 (4.43:1) with a white check.
const switchVariants = cva(
  [
    'group/switch relative inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full border-0',
    // 20px tall track, 24px tall invisible hit area (WCAG 2.5.8).
    "after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-['']",
    // Forced colors drop the fills: draw the track and its on state with system colors.
    'forced-colors:forced-color-adjust-none forced-colors:bg-[Canvas]! forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] forced-colors:data-[state=checked]:bg-[Highlight]! forced-colors:data-[state=checked]:border-[Highlight]',
    // Off track: secondary-strong, 4.69:1 on white and 3.01:1 on the dark surface (WCAG 1.4.11).
    'bg-[var(--switch-track-off,var(--color-bg-secondary-bg-secondary-strong))]',
    'hover:not-disabled:data-[state=unchecked]:bg-[var(--switch-track-off-hover,var(--color-bg-secondary-bg-secondary-hover))]',
    // Disabled: the same colours, see-through.
    'disabled:opacity-40 [[data-theme=dark]_&]:disabled:opacity-50',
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
          'focus-visible:data-[state=checked]:focus-ring',
        ],
      },
      {
        tone: 'warning',
        class: [
          'data-[state=checked]:bg-[var(--color-bg-warning-bg-warning)]',
          'hover:not-disabled:data-[state=checked]:bg-[var(--color-bg-warning-bg-warning-hover)]',
          'focus-visible:data-[state=checked]:focus-ring-warning',
        ],
      },
      {
        tone: 'danger',
        class: [
          'data-[state=checked]:bg-[var(--color-bg-danger-bg-danger)]',
          'hover:not-disabled:data-[state=checked]:bg-[var(--color-bg-danger-bg-danger-hover)]',
          'focus-visible:data-[state=checked]:focus-ring-error',
        ],
      },
    ],
    defaultVariants: { tone: 'primary' },
  },
);

// Thumb and check colours when on, per tone (see the variables above).
// Literal class strings: Tailwind reads the source, it doesn't run it.
const THUMB_ON: Record<'primary' | 'warning' | 'danger', string> = {
  primary: 'data-[state=checked]:bg-[var(--switch-thumb-on,var(--color-icon-icon-on-dark))]',
  warning: 'data-[state=checked]:bg-[var(--switch-thumb-on-warning,var(--color-yellow-yellow-700))] [[data-theme=dark]_&]:data-[state=checked]:bg-[var(--switch-thumb-on-warning,var(--color-icon-icon-on-dark))]',
  danger: 'data-[state=checked]:bg-[var(--switch-thumb-on-danger,var(--color-icon-icon-on-dark))]',
};
const CHECK: Record<'primary' | 'warning' | 'danger', string> = {
  primary: 'text-[var(--switch-check,var(--color-icon-icon-on-light))]',
  warning: 'text-[var(--switch-check-warning,var(--color-icon-icon-on-dark))] [[data-theme=dark]_&]:text-[var(--switch-check-warning,var(--color-icon-icon-on-light))]',
  danger: 'text-[var(--switch-check-danger,var(--color-icon-icon-on-light))]',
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
            'size-[14px] rounded-full bg-[var(--switch-thumb-off,var(--color-icon-icon-on-dark))]',
            THUMB_ON[tone ?? 'primary'],
            'forced-colors:bg-[ButtonText] forced-colors:group-data-[state=checked]:bg-[HighlightText] forced-colors:data-[state=checked]:bg-[HighlightText]',
            // Mirrored in RTL: the thumb starts at the inline-start edge.
            'translate-x-[3px] data-[state=checked]:translate-x-[19px] rtl:-translate-x-[3px] rtl:data-[state=checked]:-translate-x-[19px]',
            // Squish: while the track is pressed the thumb stretches to 20px toward
            // the side it will move to (from the checked side it grows inward, so
            // its start shifts left by the extra 6px), then springs across on release.
            'group-enabled/switch:group-active/switch:w-[20px]',
            'data-[state=checked]:group-enabled/switch:group-active/switch:translate-x-[13px] rtl:data-[state=checked]:group-enabled/switch:group-active/switch:-translate-x-[13px]',
            'transition-[translate,width] duration-moderate ease-spring motion-reduce:transition-none',
          )}
        >
          {checkIcon && (
            <Check
              width={10}
              height={10}
              aria-hidden="true"
              className={cn(
                CHECK[tone ?? 'primary'],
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
      <div data-slot="switch" className="inline-flex flex-col items-start gap-[var(--size-margin-margin-2xs)]">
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
