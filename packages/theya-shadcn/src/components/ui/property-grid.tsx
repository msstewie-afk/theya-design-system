'use client';

import { useState, useId } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './select';
import { Switch } from './switch';
import { TextArea } from './textarea';
import { TextField } from './text-field';
import { NumberField } from './number-field';
import { Separator } from './separator';
import { FieldErrorIcon } from './field-error-icon';

export type PropertyValue = string | number | boolean;

export interface PropertyGridItem {
  name: string;
  label: ReactNode;
  type?: 'text' | 'number' | 'select' | 'switch' | 'textarea' | 'custom';
  options?: { value: string; label: string }[];
  placeholder?: string;
  description?: ReactNode;
  readOnly?: boolean;
  /**
   * Validation message for this row. Shown under the control, which is
   * marked aria-invalid and described by it (WCAG 3.3.1).
   */
  error?: ReactNode;
  /**
   * Required for type="custom" — renders full control over the value cell.
   * Put `invalid` and `describedBy` on your control as aria-invalid and
   * aria-describedby so it is tied to the row's error and description.
   */
  render?: (props: { value: PropertyValue; onChange: (v: PropertyValue) => void; disabled?: boolean; invalid?: boolean; describedBy?: string }) => ReactNode;
}

export interface PropertyGridProps {
  items: PropertyGridItem[];
  /** Initial values keyed by item name (uncontrolled). */
  defaultValues?: Record<string, PropertyValue>;
  /** Controlled values keyed by item name (pair with onValueChange/onValuesChange). */
  values?: Record<string, PropertyValue>;
  onValueChange?: (name: string, value: PropertyValue) => void;
  onValuesChange?: (values: Record<string, PropertyValue>) => void;
  /** Cap on the label column (any CSS length). The column is still sized to the longest label; this only moves the ceiling past which labels ellipsise. */
  maxLabelWidth?: string;
  className?: string;
  id?: string;
}

/**
 * A label/value editor driven by a row schema: each item's `type` picks
 * the control (TextField, NumberField, Select, Switch, TextArea, or a
 * `custom` render), and rows are divided with Separator. The label
 * column auto-sizes to the longest label via CSS Grid's max-content,
 * capped by maxLabelWidth. Label and field always stay side by side on
 * the same row: a long label wraps within its own column rather than
 * pushing the field down or being ellipsised.
 */
export function PropertyGrid({
  items,
  defaultValues,
  values,
  onValueChange,
  onValuesChange,
  maxLabelWidth = '30ch',
  className,
  id,
}: PropertyGridProps) {
  const isControlled = values !== undefined;
  const [internal, setInternal] = useState<Record<string, PropertyValue>>(defaultValues ?? {});
  const current = isControlled ? values! : internal;

  const setValue = (name: string, value: PropertyValue) => {
    const next = { ...current, [name]: value };
    if (!isControlled) setInternal(next);
    onValueChange?.(name, value);
    onValuesChange?.(next);
  };

  return (
    // Narrow (the grid itself under 24rem: a phone, a slim side panel): the
    // label goes above its control, one column (Maria, 2026-11-08); a switch
    // keeps label and switch on one line. Measured on the grid, not the
    // viewport, so a narrow panel on a desktop stacks too.
    <div data-slot="property-grid" id={id} className={cn('@container', className)}>
    <div
      className={cn(
        'grid grid-cols-1',
        // The value column keeps at least 8rem (NumberField's default width): with minmax(0, 1fr) a long
        // label (up to maxLabelWidth) took the row in a narrow panel and the
        // controls collapsed to a few px (or overflowed, for NumberField).
        // Now the label column gives way and its text wraps — but never
        // narrower than its longest word (min-content), so words don't spill
        // under the control.
        '@sm:grid-cols-[minmax(min-content,max-content)_minmax(min(8rem,100%),1fr)]',
      )}
    >
      {items.map((item, index) => (
        <PropertyRow
          key={item.name}
          item={item}
          value={current[item.name]}
          onChange={(v) => setValue(item.name, v)}
          isLast={index === items.length - 1}
          maxLabelWidth={maxLabelWidth}
        />
      ))}
    </div>
    </div>
  );
}

function PropertyRow({
  item,
  value,
  onChange,
  isLast,
  maxLabelWidth,
}: {
  item: PropertyGridItem;
  value: PropertyValue | undefined;
  onChange: (v: PropertyValue) => void;
  isLast: boolean;
  maxLabelWidth: string;
}) {
  const fieldId = useId();
  const descriptionId = `${fieldId}-description`;
  const errorId = `${fieldId}-error`;
  const invalid = Boolean(item.error) && !item.readOnly;
  const describedBy = [invalid && errorId, item.description && descriptionId].filter(Boolean).join(' ') || undefined;

  const stacked = item.type !== 'switch';
  return (
    <>
      {/* Wide: the two cells sit in the grid's columns (contents). Narrow: one block,
          label over control — or label and switch side by side. */}
      <div
        className={cn(
          'flex min-w-0 @sm:contents',
          stacked ? 'flex-col' : 'items-center justify-between gap-3',
        )}
      >
      {/*
        The label's first line sits level with the value's text, and a long label wraps
        downward (Maria, 2026-11-03), instead of the whole label centering on the control.
        Fields (text, select, number, textarea) are one control height tall with the text
        centered, so the label starts half the difference lower; a read-only value or a
        switch is one line, so it starts at the top. Custom controls are unknown: centered.
      */}
      <div
        className={cn(
          'flex min-w-0 py-3 @sm:pe-3',
          stacked && '@max-sm:pb-1.5',
          item.type === 'custom'
            ? '@sm:items-center'
            : item.readOnly || item.type === 'switch'
              ? 'items-start'
              : 'items-start @sm:pt-[calc(var(--spacing)*3+(var(--size-size-control-size-control-2xl)-var(--typography-body-m-line-height))/2)]',
          // The label-width cap only applies beside the control.
          '@sm:max-w-[var(--pg-label-max)]',
        )}
        style={{ ['--pg-label-max' as string]: maxLabelWidth }}
      >
        <label htmlFor={fieldId} className="font-body text-body-m text-[var(--color-text-text-subtler)] font-medium break-words">
          {item.label}
        </label>
      </div>
      {/*
        items-end so the control's right edge always sits flush against
        the row's right edge (matching the separator's full width),
        instead of a fixed-width control (e.g. the default text
        control's own `md`/240px) floating at the column's left edge
        with dead space before the separator's actual end.
      */}
      {/* Top, so a long wrapped label grows the row downward and the field stays level with its first line. */}
      <div
        className={cn(
          'flex min-w-0 flex-col py-3 @sm:items-end',
          // Under its label: start-aligned, no gap above.
          stacked ? 'items-start @max-sm:pt-0' : 'items-end',
          item.type === 'custom' ? 'justify-center' : 'justify-start',
        )}
      >
        <PropertyControl fieldId={fieldId} item={item} value={value} onChange={onChange} invalid={invalid} describedBy={describedBy} />
        {invalid && (
          <span id={errorId} className="mt-1 flex items-start gap-1">
            <FieldErrorIcon className="mt-px shrink-0 text-[var(--color-icon-icon-danger)]" />
            <span className="font-body text-body-xs font-normal text-[var(--color-text-text-danger)]">{item.error}</span>
          </span>
        )}
        {item.description && (
          <span id={descriptionId} className="font-body text-body-xs text-[var(--color-text-text-subtler)] mt-0.5">
            {item.description}
          </span>
        )}
      </div>
      </div>
      {!isLast && (
        <div className="@sm:col-span-2">
          <Separator />
        </div>
      )}
    </>
  );
}

function PropertyControl({
  fieldId,
  item,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  fieldId: string;
  item: PropertyGridItem;
  value: PropertyValue | undefined;
  onChange: (v: PropertyValue) => void;
  invalid: boolean;
  describedBy: string | undefined;
}) {
  const aria = { 'aria-invalid': invalid || undefined, 'aria-describedby': describedBy };
  const { type = 'text', readOnly, options, placeholder } = item;

  if (readOnly) {
    if (type === 'switch') {
      return <Switch checked={Boolean(value)} disabled aria-label={String(item.label)} />;
    }
    return (
      <span className="font-body text-body-m text-[var(--color-text-text)] whitespace-pre-wrap">
        {value !== undefined && value !== '' ? String(value) : '—'}
      </span>
    );
  }

  switch (type) {
    case 'switch':
      return <Switch id={fieldId} checked={Boolean(value)} onCheckedChange={onChange} aria-label={String(item.label)} {...aria} />;
    case 'select':
      return (
        <Select value={value !== undefined ? String(value) : undefined} onValueChange={onChange}>
          <SelectTrigger id={fieldId} className="w-fit max-w-full" {...aria}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options?.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    case 'textarea':
      return (
        <TextArea
          id={fieldId}
          value={value !== undefined ? String(value) : ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          widthSize="full"
          className="min-h-[60px]"
          // `error` for the danger border only: the message is the row's, under the control.
          error={invalid || undefined}
          aria-describedby={describedBy}
        />
      );
    case 'number':
      return (
        <div className="w-[160px] max-w-full">
          <NumberField
            id={fieldId}
            value={typeof value === 'number' ? value : undefined}
            onValueChange={onChange}
            placeholder={placeholder}
            widthSize="full"
            {...aria}
          />
        </div>
      );
    case 'custom':
      return <>{item.render?.({ value: value as PropertyValue, onChange, invalid, describedBy })}</>;
    default:
      return (
        <TextField
          id={fieldId}
          type="text"
          value={value !== undefined ? String(value) : ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          widthSize="md"
          className="max-w-full"
          error={invalid || undefined}
          aria-describedby={describedBy}
        />
      );
  }
}
