'use client';

import { useState } from 'react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { TimeField } from './time-field';

/** A start and end time within one day, as "HH:mm" strings. */
export type TimeRange = { start?: string; end?: string };

export interface TimeRangePickerProps {
  value?: TimeRange;
  defaultValue?: TimeRange;
  onChange?: (value: TimeRange) => void;
  /** Minutes between options in both lists. */
  step?: number;
  hourCycle?: 12 | 24;
  /** Earliest start, "HH:mm". */
  min?: string;
  /** Latest end, "HH:mm". */
  max?: string;
  disabled?: boolean;
  startLabel?: string;
  endLabel?: string;
  /** Names the pair as a group (role="group"), e.g. "Maintenance window". */
  'aria-label'?: string;
  /** Id of a visible label that names the pair as a group. */
  'aria-labelledby'?: string;
  /**
   * Marks both fields invalid, e.g. when the window is required or too
   * short. Pair it with `aria-describedby` pointing at the visible message.
   */
  'aria-invalid'?: boolean;
  /** Id of the message both fields are described by (an error or a hint). */
  'aria-describedby'?: string;
  /** Called with the typed text when either field gets text that isn't a time. */
  onInvalidInput?: (text: string, message: string) => void;
  className?: string;
}

/** "HH:mm" strings sort the same way the times do, so plain comparison works. */
const isBefore = (a: string, b: string) => a < b;

export function TimeRangePicker({
  value,
  defaultValue,
  onChange,
  step = 30,
  hourCycle = 12,
  min = '00:00',
  max = '23:59',
  disabled,
  startLabel,
  endLabel,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedby,
  onInvalidInput,
  className,
}: TimeRangePickerProps) {
  const { t } = useTheyaI18n();
  const [own, setOwn] = useState<TimeRange>(defaultValue ?? {});
  const range = value ?? own;

  const commit = (next: TimeRange) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };

  const pickStart = (time: string) => {
    const start = time || undefined;
    // A start moved past the end would leave a reversed range the end list no longer allows.
    const end = start && range.end && isBefore(range.end, start) ? undefined : range.end;
    commit({ start, end });
  };

  const pickEnd = (time: string) => commit({ ...range, end: time || undefined });

  // Shared by both fields; each is always controlled ('' when empty).
  const common = {
    step,
    hourCycle,
    max,
    disabled,
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedby,
    onInvalidInput,
    className: 'min-w-0 flex-1',
  };

  return (
    <div data-slot="time-range-picker" role="group" aria-label={ariaLabel} aria-labelledby={ariaLabelledby} className={cn('flex items-center gap-2', className)}>
      <TimeField
        aria-label={startLabel ?? t.timeRangePicker.start}
        value={range.start ?? ''}
        onChange={pickStart}
        min={min}
        {...common}
      />
      <span aria-hidden="true" className="shrink-0 font-body text-body-s text-[var(--color-text-text-subtler)]">
        {t.timeRangePicker.to}
      </span>
      <TimeField
        aria-label={endLabel ?? t.timeRangePicker.end}
        value={range.end ?? ''}
        onChange={pickEnd}
        // The end list starts at the chosen start.
        min={range.start ?? min}
        {...common}
      />
    </div>
  );
}
