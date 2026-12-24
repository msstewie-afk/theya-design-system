'use client';

import { createContext, useContext, useId, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { Checkbox, type CheckboxProps } from './checkbox';
import { FieldError } from './field';

/**
 * A native `<fieldset>` of related Checkboxes that share one value: the
 * array of the checked items' `name`s. Each CheckboxGroupItem is our own
 * (Radix-based) Checkbox, wired to the group through context. Give every
 * item a `name`; that string is what lands in the value array.
 *
 * `size` (default "md") flows to every item via context, same pattern
 * as ToggleGroup, and also sets the spacing between items: gap-3 at
 * "md", gap-2 at the more compact "sm".
 */
interface GroupState {
  checkedNames: string[];
  setChecked: (name: string, checked: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md';
  invalid?: boolean;
}

const GroupStateContext = createContext<GroupState | null>(null);

export interface CheckboxGroupProps {
  /** Uncontrolled initial checked set. */
  defaultValue?: string[];
  /** Controlled checked set (pair with onValueChange). */
  value?: string[];
  onValueChange?: (value: string[]) => void;
  /** Disables every child Checkbox at once. */
  disabled?: boolean;
  /** Checkbox size for every item, unless an item overrides its own. Defaults to "md". */
  size?: 'sm' | 'md';
  /** Group label — rendered as a `<legend>` via the native fieldset. */
  label?: ReactNode;
  /**
   * Group-level validation message ("Choose at least one."). Shown under the
   * items with the error icon; the fieldset is described by it and every box
   * is marked invalid (WCAG 3.3.1). An item's own `error` still wins.
   */
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function CheckboxGroup({
  defaultValue,
  value,
  onValueChange,
  disabled,
  size = 'md',
  label,
  error,
  children,
  className,
}: CheckboxGroupProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<string[]>(defaultValue ?? []);
  const current = isControlled ? value : internal;
  const legendId = useId();
  const errorId = useId();
  const invalid = Boolean(error) && !disabled;

  const setChecked = useCallback(
    (name: string, checked: boolean) => {
      const next = checked ? [...current, name] : current.filter((n) => n !== name);
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    },
    [current, isControlled, onValueChange],
  );

  return (
    <GroupStateContext.Provider value={{ checkedNames: current, setChecked, disabled, size, invalid }}>
      <fieldset data-slot="checkbox-group"
        disabled={disabled}
        className={className}
        aria-labelledby={label ? legendId : undefined}
        aria-describedby={invalid ? errorId : undefined}
      >
        {label && (
          <legend id={legendId} className="font-body text-body-m font-medium text-[var(--color-text-text)] mb-2">
            {label}
          </legend>
        )}
        <div className={size === 'sm' ? 'flex flex-col gap-2' : 'flex flex-col gap-3'}>{children}</div>
        {/* 4px under the last item, as a field's message sits under its field. */}
        {invalid && (
          <FieldError id={errorId} className="mt-1">
            {error}
          </FieldError>
        )}
      </fieldset>
    </GroupStateContext.Provider>
  );
}

export interface CheckboxGroupItemProps extends Omit<CheckboxProps, 'checked' | 'onCheckedChange' | 'name'> {
  name: string;
}

export function CheckboxGroupItem({ name, disabled, size, error, ...props }: CheckboxGroupItemProps) {
  const group = useContext(GroupStateContext);
  if (!group) throw new Error('CheckboxGroupItem must be used within a CheckboxGroup');

  return (
    <Checkbox
      checked={group.checkedNames.includes(name)}
      onCheckedChange={(checked) => group.setChecked(name, checked === true)}
      disabled={disabled ?? group.disabled}
      size={size ?? group.size}
      error={error ?? group.invalid}
      {...props}
    />
  );
}
