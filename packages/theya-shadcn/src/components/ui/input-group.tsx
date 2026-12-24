'use client';

import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

/**
 * Plain div composition on Theya tokens, no library dependency. A
 * borderless InputGroupInput sits with InputGroupAddon segments inside
 * one bordered container that shares one focus-within ring — following
 * TextField's conventions (height, focus-ring token, and the border+bg
 * pairing on error) so this input-shaped component doesn't drift from it.
 */
function InputGroup({ className, onMouseDown, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-group"
      // Clicking anywhere in the group (padding, an addon) focuses the
      // input. Without this, only a click directly on the input's own hit
      // area would focus it, even though the whole bordered box reads as
      // one clickable field.
      onMouseDown={(event) => {
        onMouseDown?.(event);
        if (event.defaultPrevented || event.button !== 0) return;
        const target = event.target as HTMLElement;
        if (target.closest('input, button, a, select, textarea, [role=button]')) return;
        const input = event.currentTarget.querySelector<HTMLInputElement>('input:not(:disabled)');
        if (!input) return;
        event.preventDefault();
        input.focus();
      }}
      className={cn(
        // `group` so InputGroupAddon can react to the input's own
        // aria-invalid state via group-has-* below.
        'group flex h-[var(--size-size-control-size-control-2xl)] w-full min-w-0 items-stretch overflow-hidden',
        'rounded-[var(--theme-radius-field,var(--size-border-radius-border-radius-lg))] border border-solid',
        'border-[var(--color-border-border)] bg-[var(--color-bg-input-bg-input)] shadow-field',
        'text-body-m text-[var(--color-text-text)]',
        'transition-[border-color,background-color,box-shadow] duration-standard ease-enter motion-reduce:transition-none',
        'has-[input:hover]:not-has-[input:disabled]:not-has-[input[aria-invalid=true]]:border-[var(--color-border-border-primary)]',
        'not-has-[input[aria-invalid=true]]:focus-within:border-[var(--color-border-border-primary)]',
        // Same equal-specificity clash as the border rule above — this
        // was unguarded, so it could win over the invalid group's danger
        // bg on focus-within.
        'not-has-[input[aria-invalid=true]]:focus-within:bg-[var(--color-bg-input-bg-input-active)]',
        'focus-within:focus-ring',
        'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-[var(--color-bg-input-bg-input-disabled)]',
        'has-[input:disabled]:border-[var(--color-border-border)]',
        // Both border AND background change on error, matching
        // TextField's own error variant — not border alone.
        'has-[input[aria-invalid=true]]:border-[var(--color-border-border-danger)]',
        'has-[input[aria-invalid=true]]:bg-[var(--color-bg-input-bg-input-danger)]',
        // Named explicitly (not just relying on the :not() guards above) so
        // hover/focus-within on an invalid field can't win the specificity
        // tie against this rule — same fix pattern as NumberField/Select.
        'has-[input[aria-invalid=true]]:hover:border-[var(--color-border-border-danger-hover)]',
        'has-[input[aria-invalid=true]]:focus-within:border-[var(--color-border-border-danger)]',
        // One step denser than the idle/hover danger bg while the inner
        // input is actively focused.
        'has-[input[aria-invalid=true]]:focus-within:bg-[var(--color-bg-input-bg-input-danger-pressed)]',
        'has-[input[aria-invalid=true]]:focus-within:focus-ring-error',
        className,
      )}
      {...props}
    />
  );
}

export interface InputGroupAddonProps extends React.ComponentProps<'div'> {
  position?: 'start' | 'end';
  divider?: boolean;
}

/** Non-interactive segment: short text ("https://") or a 16px icon. */
function InputGroupAddon({ className, position = 'start', divider = true, ...props }: InputGroupAddonProps) {
  return (
    <div data-slot="input-group-addon"
      data-position={position}
      data-flush={divider ? undefined : ''}
      aria-hidden="true"
      className={cn(
        // Same 12px side inset as every 40px field. A flush addon (no
        // divider) reads as the field's own leading/trailing icon, so its
        // inner side drops to 0 and the input picks up the 8px gap instead.
        'flex shrink-0 items-center gap-2 px-[var(--size-padding-padding-md)]',
        !divider && position === 'start' && 'pe-0',
        !divider && position === 'end' && 'ps-0',
        'bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-text-text-subtler)] select-none',
        // Reacts to the sibling input's aria-invalid via the group set
        // on InputGroup — a plain sibling selector can't reach an addon
        // sitting BEFORE the input in DOM order (position="start").
        'group-has-[input[aria-invalid=true]]:bg-[var(--color-bg-danger-bg-danger-subtler)]',
        'group-has-[input[aria-invalid=true]]:text-[var(--color-icon-icon-danger)]',
        'group-has-[input:disabled]:text-[var(--color-icon-icon-subtle)]',
        '[&_svg]:size-4 [&_svg]:shrink-0',
        // A flush addon is the field's own icon, so it sits on the field's
        // background instead of a tinted segment.
        !divider && '!bg-transparent',
        divider && position === 'start' && 'border-e border-solid border-[var(--color-border-border-subtler)]',
        divider && position === 'end' && 'border-s border-solid border-[var(--color-border-border-subtler)]',
        className,
      )}
      {...props}
    />
  );
}

/** Borderless field — the GROUP owns border/hover/focus, this drops its own chrome. */
// forwardRef: it dropped `ref` under React 18 (a plain function), so callers
// couldn't focus the field by ref (ActivityHistory had to fall back to getElementById).
const InputGroupInput = forwardRef<HTMLInputElement, React.ComponentPropsWithoutRef<'input'>>(function InputGroupInput({ className, type, ...props }, ref) {
  return (
    <input data-slot="input-group-input"
      ref={ref}
      type={type}
      className={cn(
        'h-full w-full min-w-0 flex-1 bg-transparent px-[var(--size-padding-padding-md)]',
        // 8px from a flush icon addon on either side.
        '[[data-flush][data-position=start]+&]:ps-[var(--size-padding-padding-xs)]',
        '[&:has(+[data-flush][data-position=end])]:pe-[var(--size-padding-padding-xs)]',
        'text-body-m text-[var(--color-text-text)] outline-none',
        'placeholder:text-[var(--color-text-text-placeholder)]',
        // Value AND placeholder both go danger when invalid, matching the
        // group wrapper's own border/bg — this input never got either.
        'aria-[invalid=true]:text-[var(--color-text-text-danger)]',
        'aria-[invalid=true]:placeholder:text-[var(--color-text-text-danger)]',
        'disabled:cursor-not-allowed disabled:text-[var(--color-text-text-disabled)] disabled:italic',
        className,
      )}
      {...props}
    />
  );
});

export { InputGroup, InputGroupAddon, InputGroupInput };
