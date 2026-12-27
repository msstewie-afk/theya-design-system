'use client';

import { forwardRef, useId, useRef } from 'react';
import { useMissingNameWarning } from '../../lib/a11y-dev';
import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { cn } from '../../lib/utils';

/** Requires: npm i @radix-ui/react-radio-group */

/**
 * Vertical list by default with a 12px gap between options (same rhythm as
 * CheckboxGroup md); `orientation="horizontal"` lays them out in a row.
 * Pass `className` to override (e.g. `gap-0` for rows with their own padding).
 *
 * Keyboard (#203):
 * - `orientation` is layout only. It isn't passed to Radix, which would then
 *   ignore Up/Down in a row; per the APG radio group all four arrows move
 *   between options, whatever the layout.
 * - An arrow press always selects the option it moves to. After a programmatic
 *   `.focus()` on the checked radio, Radix moved focus on the first arrow but
 *   didn't check the option (a form saved the wrong payment method). The group
 *   remembers the last arrow press and checks the radio that receives focus
 *   right after it.
 */
const ARROWS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export const RadioGroup = forwardRef<ElementRef<typeof RadioGroupPrimitive.Root>, ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>>(function RadioGroup(
  { className, orientation, onKeyDownCapture, onFocusCapture, ...props },
  ref,
) {
  const lastArrow = useRef(0);
  return (
    <RadioGroupPrimitive.Root data-slot="radio-group"
      ref={ref}
      className={cn('flex', orientation === 'horizontal' ? 'flex-row flex-wrap gap-x-6 gap-y-3' : 'flex-col gap-3', className)}
      onKeyDownCapture={(e) => {
        if (ARROWS.has(e.key)) lastArrow.current = performance.now();
        onKeyDownCapture?.(e);
      }}
      onFocusCapture={(e) => {
        const radio = e.target as HTMLElement;
        if (radio.getAttribute('role') === 'radio' && radio.getAttribute('aria-checked') !== 'true' && performance.now() - lastArrow.current < 300) {
          lastArrow.current = 0;
          radio.click();
        }
        onFocusCapture?.(e);
      }}
      {...props}
    />
  );
});

export interface RadioProps extends ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Radio = forwardRef<ElementRef<typeof RadioGroupPrimitive.Item>, RadioProps>(
  function Radio(
    { label, description, disabled, className, id, 'aria-label': ariaLabel, ...rest },
    ref,
  ) {

    const generatedId = useId();
    const resolvedId = id ?? generatedId;
    useMissingNameWarning('Radio', resolvedId);
    const descriptionId = description ? `${resolvedId}-description` : undefined;

    const box = (
      <RadioGroupPrimitive.Item
        ref={ref}
        id={resolvedId}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-describedby={descriptionId}
        className={cn(
          'peer relative inline-flex size-[var(--size-size-control-size-control-xs)] shrink-0',
          // 20px circle, 24px invisible hit area (WCAG 2.5.8).
          "after:absolute after:-inset-0.5 after:content-['']",
          'items-center justify-center rounded-full',
          'bg-[var(--color-bg-input-bg-input)] shadow-track border border-solid border-[var(--color-border-border)]',
          'transition-[background-color,border-color,box-shadow,transform] duration-standard ease-enter motion-reduce:transition-none',
          'cursor-pointer disabled:cursor-not-allowed',
          'motion-safe:active:not-disabled:scale-[0.9]',
          'hover:not-disabled:data-[state=unchecked]:border-[var(--color-border-border-primary)]',
          // border-primary, not bg-primary: in dark it's the lighter #63acff, so the
          // checked ring keeps contrast on the dark input fill (1.4.11).
          'data-[state=checked]:border-[var(--color-border-border-primary)]',
          'focus-visible:outline-none focus-visible:focus-ring',
          'disabled:data-[state=unchecked]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
          'disabled:data-[state=unchecked]:border-[var(--color-border-border)]',
          'disabled:data-[state=checked]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
          'disabled:data-[state=checked]:border-[var(--color-border-border)]',
          className,
        )}
        {...rest}
      >
        <RadioGroupPrimitive.Indicator
          forceMount
          className={cn(
            'size-[10px] rounded-full bg-[var(--color-icon-icon-primary)]',
            // The dot is a fill, which forced colors would remove.
            'forced-colors:forced-color-adjust-none forced-colors:bg-[CanvasText]',
            'scale-0 opacity-0 transition-[opacity,transform] duration-fast ease-enter motion-reduce:transition-none',
            'data-[state=checked]:scale-100 data-[state=checked]:opacity-100',
            'data-[state=checked]:duration-moderate data-[state=checked]:ease-spring',
            disabled && 'data-[state=checked]:opacity-40 bg-[var(--color-icon-icon-subtler)] data-[state=unchecked]:opacity-0',
          )}
        />
      </RadioGroupPrimitive.Item>
    );

    if (!label) return box;

    return (
      <div data-slot="radio" className="inline-flex flex-col items-start gap-[var(--size-margin-margin-2xs)]">
        <label
          htmlFor={resolvedId}
          className={cn(
            'inline-flex items-center gap-[var(--size-margin-margin-xs)] cursor-pointer',
            disabled && 'cursor-not-allowed',
          )}
        >
          {box}
          <span className={cn(disabled && 'text-[var(--color-text-text-subtler)] opacity-[0.48]')}>{label}</span>
        </label>
        {description && (
          <span id={descriptionId} className="font-body font-normal text-body-s text-[var(--color-text-text-subtler)] ps-[28px]">
            {description}
          </span>
        )}
      </div>
    );
  },
);
