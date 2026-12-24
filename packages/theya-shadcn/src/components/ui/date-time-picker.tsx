'use client';

import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { DatePicker } from './date-picker';
import { Label } from './label';
import { TimeField } from './time-field';

export interface DateTimePickerProps {
  value?: Date;
  defaultValue?: Date;
  /**
   * Gets the moment and whether a time was actually chosen. While only a date
   * is picked, `timeSet` is false and the date carries a placeholder 00:00.
   */
  onChange?: (value: Date | undefined, meta: { timeSet: boolean }) => void;
  /** Minutes between time options. */
  step?: number;
  hourCycle?: 12 | 24;
  datePlaceholder?: string;
  timePlaceholder?: string;
  /** Clear button inside the date field. */
  showClear?: boolean;
  disabled?: boolean;
  /** Id of the date field (the one the label points at). */
  id?: string;
  className?: string;
  dateClassName?: string;
  timeClassName?: string;
  calendarProps?: React.ComponentProps<typeof DatePicker>['calendarProps'];
  /** Visible label over both fields; names the date field, and the time field as "{label} time". */
  label?: ReactNode;
  description?: ReactNode;
  required?: boolean;
  optional?: boolean;
  /** Invisible name when there is no visible label; works the same way. */
  'aria-label'?: string;
  /** The error belongs to the whole value, so both fields show it. */
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-describedby'?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');
const toTime = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const sameMoment = (a?: Date, b?: Date) => (a?.getTime() ?? null) === (b?.getTime() ?? null);

/** A copy of `day` at the given hours and minutes. */
function at(day: Date, hours: number, minutes: number): Date {
  const next = new Date(day);
  next.setHours(hours, minutes, 0, 0);
  return next;
}

export function DateTimePicker({
  value,
  defaultValue,
  onChange,
  step = 30,
  hourCycle = 12,
  datePlaceholder,
  timePlaceholder,
  showClear = false,
  disabled = false,
  id,
  className,
  dateClassName,
  timeClassName,
  calendarProps,
  label,
  description,
  required,
  optional,
  'aria-label': ariaLabel,
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedby,
}: DateTimePickerProps) {
  const { t } = useTheyaI18n();
  const autoId = useId();
  const labelId = useId();
  const timeWordId = useId();
  const descriptionId = useId();
  const dateId = id ?? autoId;

  // Once a value has come from the parent, an undefined value means "cleared", not "uncontrolled".
  const [wasControlled, setWasControlled] = useState(value !== undefined);
  if (value !== undefined && !wasControlled) setWasControlled(true);
  const controlled = value !== undefined || wasControlled;

  // A value from outside (initial or the parent's) counts as having its time set:
  // a real midnight then shows as 12:00 AM, not as an empty time field.
  const [own, setOwn] = useState<{ value?: Date; timeSet: boolean }>(() => ({
    value: value ?? defaultValue,
    timeSet: (value ?? defaultValue) !== undefined,
  }));
  // The parent changed the value (a reset, a loaded record): adjust during render,
  // so the time field never flashes the stale state.
  if (controlled && !sameMoment(own.value, value)) setOwn({ value, timeSet: value !== undefined });

  const current = controlled ? value : own.value;
  const timeSet = own.timeSet;

  const emit = (next: Date | undefined, nextTimeSet: boolean) => {
    const state = { value: next, timeSet: next !== undefined && nextTimeSet };
    // Remember what we emitted, so the parent echoing it back is not read as an outside change.
    setOwn(state);
    onChange?.(state.value, { timeSet: state.timeSet });
  };

  // Picking a date keeps the chosen time; with none yet, the date carries 00:00.
  const pickDate = (day: Date | undefined) => {
    if (!day) return emit(undefined, false);
    const keep = current !== undefined && timeSet ? current : undefined;
    emit(at(day, keep?.getHours() ?? 0, keep?.getMinutes() ?? 0), keep !== undefined);
  };

  // Picking a time applies it to the chosen date, or to today when no date is picked.
  const pickTime = (time: string) => {
    const base = current ?? new Date();
    if (!time) return emit(current && at(current, 0, 0), false);
    const [h, m] = time.split(':').map(Number);
    emit(at(base, h, m), true);
  };

  const describedBy = [ariaDescribedby, description ? descriptionId : undefined].filter(Boolean).join(' ') || undefined;
  const timeName = label ? undefined : ariaLabel ? t.timeField.timeOf(ariaLabel) : t.timeField.time;

  return (
    <div data-slot="date-time-picker" className={cn('flex flex-col gap-1', className)}>
      {label && (
        <>
          <Label id={labelId} htmlFor={dateId} required={required} optional={optional}>
            {label}
          </Label>
          {/* Read after the label: the time field is "{label} Time". */}
          <span id={timeWordId} hidden>
            {t.timeField.time}
          </span>
        </>
      )}
      <div className="flex flex-col gap-2 sm:flex-row">
        <DatePicker
          value={current}
          onChange={pickDate}
          placeholder={datePlaceholder ?? t.datePicker.placeholder}
          showClear={showClear}
          disabled={disabled}
          id={dateId}
          aria-label={label ? undefined : ariaLabel}
          aria-invalid={ariaInvalid}
          aria-describedby={describedBy}
          calendarProps={calendarProps}
          className={cn('sm:flex-1', dateClassName)}
        />
        <TimeField
          // Always controlled: an unset time is '', never undefined.
          value={current && timeSet ? toTime(current) : ''}
          onChange={pickTime}
          step={step}
          hourCycle={hourCycle}
          placeholder={timePlaceholder ?? t.timeField.placeholder}
          disabled={disabled}
          aria-label={timeName}
          aria-labelledby={label ? `${labelId} ${timeWordId}` : undefined}
          aria-invalid={ariaInvalid}
          aria-describedby={describedBy}
          className={cn('sm:w-40', timeClassName)}
        />
      </div>
      {description && (
        <span id={descriptionId} className="font-body text-body-xs text-[var(--color-text-text-subtler)]">
          {description}
        </span>
      )}
    </div>
  );
}
