'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { ReferenceArea, ResponsiveContainer } from 'recharts';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { seriesColor } from '../../lib/chart-series';

export interface RangeBrushRange {
  from: string;
  to: string;
}

/** Pointer state Recharts hands to chart mouse handlers. */
interface PointerState {
  activeLabel?: string | number;
}

/** What RangeBrush passes to the chart it wraps. */
export interface SelectableChartProps {
  children?: ReactNode;
  onMouseDown?: (state: PointerState) => void;
  onMouseMove?: (state: PointerState) => void;
  onMouseUp?: () => void;
  onMouseLeave?: () => void;
  accessibilityLayer?: boolean;
}

export interface RangeBrushProps {
  /** A Recharts categorical chart, without its own ResponsiveContainer. */
  children: ReactElement<SelectableChartProps>;
  /** X-axis values, in the same order as the chart's data. */
  labels: ReadonlyArray<string | number>;
  /** Default 240. */
  height?: number;
  selectedRange?: RangeBrushRange | null;
  onRangeChange?: (range: RangeBrushRange | null) => void;
  /** Dragging off; a given selection still shows. */
  disabled?: boolean;
  /** Default: the localized "Select a range". */
  'aria-label'?: string;
  className?: string;
}

/**
 * Adds range selection along an ordered X axis to a chart: drag to draw a
 * band, or do the same by keyboard. Show the chosen interval as text
 * outside, with a way to clear it.
 */
export function RangeBrush({ children, labels, height = 240, selectedRange, onRangeChange, disabled = false, 'aria-label': ariaLabel, className }: RangeBrushProps) {
  const { t } = useTheyaI18n();
  const helpId = useId();
  const names = labels.map(String);
  const [own, setOwn] = useState<RangeBrushRange | null>(null);
  const controlled = selectedRange !== undefined;
  const range = controlled ? selectedRange : own;

  const [drag, setDrag] = useState<{ start: string; end: string } | null>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const [anchor, setAnchor] = useState<number | null>(null);
  const [focused, setFocused] = useState(false);
  const [message, setMessage] = useState('');
  const live = useRef(0);

  const announce = (text: string) => {
    // Re-render the same text as new content so it is read again.
    live.current += 1;
    setMessage(`${text}${'​'.repeat(live.current % 2)}`);
  };

  const commit = (next: RangeBrushRange | null) => {
    if (!controlled) setOwn(next);
    onRangeChange?.(next);
  };

  const ordered = (a: string, b: string): RangeBrushRange => {
    const i = names.indexOf(a);
    const j = names.indexOf(b);
    return i <= j ? { from: a, to: b } : { from: b, to: a };
  };

  // Pointer
  const onMouseDown = (s: PointerState) => {
    if (disabled || s.activeLabel === undefined) return;
    const l = String(s.activeLabel);
    setDrag({ start: l, end: l });
  };
  const onMouseMove = (s: PointerState) => {
    if (!drag || s.activeLabel === undefined) return;
    setDrag({ ...drag, end: String(s.activeLabel) });
  };
  const onMouseUp = () => {
    if (!drag) return;
    // Releasing on the same category (a click) clears the selection.
    commit(drag.start === drag.end ? null : ordered(drag.start, drag.end));
    setDrag(null);
  };
  const onMouseLeave = () => {
    if (drag) {
      commit(null);
      setDrag(null);
    }
  };

  // Keyboard: the full replacement for dragging (2.1.1).
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled || names.length === 0) return;
    const last = names.length - 1;
    const at = cursor ?? (range ? names.indexOf(range.from) : 0);
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = cursor === null ? at : Math.min(last, at + 1);
    else if (event.key === 'ArrowLeft') next = cursor === null ? at : Math.max(0, at - 1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else if (event.key === 'Escape') {
      event.preventDefault();
      commit(null);
      setAnchor(null);
      announce(t.rangeBrush.cleared);
      return;
    } else return;

    event.preventDefault();
    setCursor(next);
    if (event.shiftKey) {
      const a = anchor ?? at;
      setAnchor(a);
      const sel = ordered(names[a], names[next]);
      commit(sel);
      announce(t.rangeBrush.selected(sel.from, sel.to));
    } else {
      setAnchor(null);
      announce(names[next]);
    }
  };

  const band = drag ? ordered(drag.start, drag.end) : range;
  const edge = seriesColor(0);

  const chart = children;
  const injected = [
    ...Children.toArray(chart.props.children),
    band ? (
      <ReferenceArea key="__brush" x1={band.from} x2={band.to} fill={edge} fillOpacity={0.16} stroke="var(--color-border-border-primary)" strokeWidth={1} ifOverflow="visible" />
    ) : null,
    focused && cursor !== null ? (
      <ReferenceArea
        key="__cursor"
        x1={names[cursor]}
        x2={names[cursor]}
        fill="transparent"
        // The focus-ring colour is under 3:1 against the chart; the primary
        // border colour keeps the keyboard cursor visible (1.4.11), dashed so it
        // reads apart from the solid selection edge.
        stroke="var(--color-border-border-primary)"
        strokeWidth={2}
        strokeDasharray="4 3"
        ifOverflow="visible"
      />
    ) : null,
  ].filter(Boolean);

  // Children go to the chart directly, not inside a fragment: Recharts only
  // finds axes and series among its direct children.
  const wired = isValidElement(chart)
    ? cloneElement(chart, { accessibilityLayer: false, onMouseDown, onMouseMove, onMouseUp, onMouseLeave }, ...injected)
    : chart;

  return (
    <div data-slot="range-brush"
      role="group"
      aria-roledescription={t.rangeBrush.roleDescription}
      aria-label={ariaLabel ?? t.rangeBrush.label}
      aria-describedby={disabled ? undefined : helpId}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={onKeyDown}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={cn(
        'relative z-[2] w-full rounded-[var(--size-border-radius-border-radius-lg)] outline-none focus-visible:focus-ring',
        !disabled && 'cursor-crosshair select-none',
        className,
      )}
      style={{ height }}
    >
      {/* Drawn for the eyes; the group's name, help and live text carry the range. */}
      <div aria-hidden="true" className="size-full">
        <ResponsiveContainer width="100%" height="100%">
          {wired}
        </ResponsiveContainer>
      </div>
      {!disabled && (
        <span id={helpId} className="sr-only">
          {t.rangeBrush.help}
        </span>
      )}
      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {message}
      </span>
    </div>
  );
}
