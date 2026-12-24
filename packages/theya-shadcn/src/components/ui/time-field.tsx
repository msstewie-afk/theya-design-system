'use client';

import { useId, useMemo, useState } from 'react';
import { Combobox, type ComboboxOption } from './combobox';
import { announce } from '../../lib/announce';
import { useTheyaI18n } from '../../lib/i18n';

export interface TimeFieldProps {
  /** Controlled value, 24-hour "HH:MM"; an empty string means no time. */
  value?: string;
  /** Starting value for an uncontrolled field, "HH:MM". */
  defaultValue?: string;
  /** Called with "HH:MM", or "" when the field is cleared. */
  onChange?: (value: string) => void;
  /** Minutes between the times in the list. Default 30. */
  step?: number;
  /** Earliest time, "HH:MM". Default "00:00". */
  min?: string;
  /** Latest time, "HH:MM". Default "23:59". */
  max?: string;
  /** 12 shows "9:30 AM", 24 shows "09:30". The value is always 24-hour. Default 12. */
  hourCycle?: 12 | 24;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  contentClassName?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  /**
   * Typed text that is not a time, or a time outside min–max. Receives the
   * text and a localized reason. With this handler the caller shows the
   * reason (a FieldError under the field, linked by aria-describedby) and
   * the field does not announce it itself.
   */
  onInvalidInput?: (text: string, message: string) => void;
}

/** "HH:MM" → minutes since midnight, or null when malformed. */
function toMinutes(hhmm: string | undefined): number | null {
  if (!hhmm) return null;
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h < 24 && min < 60 ? h * 60 + min : null;
}

function toValue(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function formatTime(total: number, cycle: 12 | 24): string {
  const h = Math.floor(total / 60);
  const mm = String(total % 60).padStart(2, '0');
  if (cycle === 24) return `${String(h).padStart(2, '0')}:${mm}`;
  const suffix = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mm} ${suffix}`;
}

/**
 * Free-form parse of what someone typed: "9:47 am", "9.47pm", "21:15",
 * "9:05", "9 pm", "14". Returns minutes since midnight, or null when the
 * text is not a time of day at all.
 */
export function parseTime(text: string): number | null {
  const s = text.trim().toLowerCase().replace(/\s+/g, ' ');
  const m = /^(\d{1,2})(?:\s*[:.]\s*(\d{2}))?\s*(a|p)?\.?\s*(?:m\.?)?$/.exec(s);
  if (!m) return null;
  let h = Number(m[1]);
  const min = m[2] === undefined ? 0 : Number(m[2]);
  if (min > 59) return null;
  if (m[3]) {
    if (h < 1 || h > 12) return null;
    if (m[3] === 'a' && h === 12) h = 0;
    if (m[3] === 'p' && h !== 12) h += 12;
  } else if (h > 23) {
    return null;
  }
  return h * 60 + min;
}

/**
 * Time picker on top of Combobox: type a time or pick one from a list
 * generated from min to max every `step` minutes. Any recognized time is
 * committed, on the grid or not; anything else is rejected with a reason.
 */
export function TimeField({
  value,
  defaultValue,
  onChange,
  step = 30,
  min = '00:00',
  max = '23:59',
  hourCycle = 12,
  placeholder,
  disabled,
  id,
  className,
  contentClassName,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  'aria-invalid': ariaInvalid,
  onInvalidInput,
}: TimeFieldProps) {
  const { t } = useTheyaI18n();
  const reasonId = useId();

  // Uncontrolled fields keep their own state: defaultValue only seeds it,
  // so later picks still take effect.
  const [own, setOwn] = useState(defaultValue ?? '');
  const controlled = value !== undefined;
  const current = controlled ? value : own;

  // The reason for the last rejected entry; cleared by a valid pick.
  const [reason, setReason] = useState<string | null>(null);

  const lo = toMinutes(min) ?? 0;
  const hi = toMinutes(max) ?? 24 * 60 - 1;

  const options = useMemo<ComboboxOption[]>(() => {
    const times: number[] = [];
    const every = Math.max(1, Math.round(step));
    for (let x = lo; x <= hi; x += every) times.push(x);
    // An off-grid value joins the list in order, so it shows as selected.
    const chosen = toMinutes(current);
    if (chosen !== null && !times.includes(chosen)) {
      times.push(chosen);
      times.sort((a, b) => a - b);
    }
    return times.map((x) => ({ value: toValue(x), label: formatTime(x, hourCycle) }));
  }, [lo, hi, step, hourCycle, current]);

  const commit = (next: string) => {
    setReason(null);
    if (!controlled) setOwn(next);
    onChange?.(next);
  };

  const reject = (text: string) => {
    const typed = parseTime(text);
    const message =
      typed !== null
        ? t.timeEntry.outOfRange(formatTime(lo, hourCycle), formatTime(hi, hourCycle))
        : t.timeEntry.notATime(text.trim(), hourCycle === 12 ? '9:30 AM' : '21:30');
    setReason(message);
    if (onInvalidInput) {
      onInvalidInput(text, message);
    } else {
      // Assertive: the entry was refused, and the reason also stays on the
      // field as its description (3.3.1) — one announcement alone fades.
      announce(message, 'assertive');
    }
  };

  const handleValueChange = (raw: string | string[]) => {
    const text = Array.isArray(raw) ? (raw[0] ?? '') : raw;
    if (text.trim() === '') {
      commit('');
      return;
    }
    if (toMinutes(text) !== null && options.some((o) => o.value === text)) {
      commit(text);
      return;
    }
    const typed = parseTime(text);
    if (typed !== null && typed >= lo && typed <= hi) {
      commit(toValue(typed));
      return;
    }
    reject(text);
  };

  const invalid = reason !== null || ariaInvalid === true || ariaInvalid === 'true';
  // Without an outside handler, the reason is the field's own description.
  const ownReason = reason !== null && !onInvalidInput;
  const describedBy = [ariaDescribedby, ownReason ? reasonId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <>
      <Combobox data-slot="time-field"
        options={options}
        value={current}
        onValueChange={handleValueChange as (value: string) => void}
        allowCreate
        createOptionLabel={(query: string) => {
          const typed = parseTime(query);
          return typed !== null ? t.timeEntry.use(formatTime(typed, hourCycle)) : t.timeEntry.use(query);
        }}
        placeholder={placeholder ?? t.timeEntry.placeholder}
        emptyMessage={t.timeEntry.noMatches}
        disabled={disabled}
        id={id}
        className={className}
        contentClassName={contentClassName}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
      />
      {ownReason && (
        <span id={reasonId} className="sr-only">
          {reason}
        </span>
      )}
    </>
  );
}
