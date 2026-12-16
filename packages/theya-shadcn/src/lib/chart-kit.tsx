'use client';

/**
 * Shared pieces for Theya's cartesian charts (AreaChart, LineChart,
 * BarChart): value ticks, label thinning by real width, reduced motion,
 * a private data copy and the tooltip box.
 */
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { useMediaQuery } from '../components/ui/use-media-query';
import { SeriesKey } from './chart-series';
import { cn } from './utils';

/** Axis label size in px: SVG attributes can't read the size token, so it mirrors it. */
export const AXIS_FONT_SIZE = 12;
export const AXIS_COLOR = 'var(--color-text-text-subtler)';
export const GRID_COLOR = 'var(--color-border-border)';
/** Height of the category axis band and width of the value-axis gutter. */
export const AXIS_BAND = 30;
export const VALUE_GUTTER = 40;

/** The grid sits behind the data: the border colour at 60 %. */
export const GRID_OPACITY = 0.6;

/** Data max plus a little headroom, rounded up to the step. Never 0. */
export function niceMax(max: number, step: number) {
  const s = step > 0 ? step : 1;
  if (!Number.isFinite(max) || max <= 0) return s;
  return Math.ceil(max / s - 1e-9) * s;
}

/** Ticks from 0 to max every step, thinned evenly to about one per 32 px of chart height (at least two). */
export function valueTicks(max: number, step: number, chartHeight: number) {
  const s = step > 0 ? step : 1;
  const all: number[] = [];
  for (let v = 0; v <= max + s / 1000; v += s) all.push(Number(v.toFixed(6)));
  const room = Math.max(2, Math.floor((chartHeight + 8) / 32));
  if (all.length <= room) return all;
  return pickEvenly(all, room);
}

/** `count` items spread evenly, first and last always included. */
export function pickEvenly<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  if (count <= 1) return [items[0]];
  const out: T[] = [];
  for (let i = 0; i < count; i++) out.push(items[Math.round((i * (items.length - 1)) / (count - 1))]);
  return [...new Set(out)];
}

/** About one label per 64 px of plot width (rounded), between 2 and 8, first and last always shown. */
export function thinLabels(labels: string[], width: number) {
  if (labels.length <= 2) return labels;
  const count = Math.min(8, Math.max(2, Math.round(width / 64)));
  return pickEvenly(labels, count);
}

/** The element's real width, kept up to date with a ResizeObserver. */
// Returned as Ref<T> (not RefObject<T | null>): React 18's `ref` prop types
// reject RefObject<T | null>; Ref<T> fits the ref prop under both 18 and 19.
export function useWidth<T extends HTMLElement>(): [Ref<T>, number] {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver((entries) => setWidth(Math.round(entries[0].contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/**
 * True once the page has settled after load: fonts in, two frames painted and
 * the main thread idle. The chart library's entrance animation runs on the
 * clock, so when it started during page load (fonts, hydration, other
 * scripts) the frames it missed were skipped and the line drew in jumps.
 * Charts mount their series only after this, so the animation gets a free
 * main thread and plays smoothly.
 */
export function useChartSettled() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    let alive = true;
    let idle = 0;
    let frame = 0;
    const done = () => alive && setSettled(true);
    const afterFrames = () => {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(done, { timeout: 400 });
          else idle = window.setTimeout(done, 50);
        });
      });
    };
    const fonts = typeof document !== 'undefined' && document.fonts ? document.fonts.ready : Promise.resolve();
    fonts.then(afterFrames, afterFrames);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
    };
  }, []);
  return settled;
}

/** The chart library freezes what it is given: hand it a private copy. */
export function privateCopy<T extends object>(rows: readonly T[]): T[] {
  return rows.map((r) => ({ ...r }));
}

export function formatValue(v: number, unit = '', format?: (v: number) => string, locale?: string) {
  return format ? format(v) : `${new Intl.NumberFormat(locale).format(v)}${unit}`;
}

/**
 * Tooltip box. One unnamed value: the label above the number. Several series:
 * the label, then a row per series with its key, name and value.
 * `compact` is the tighter box for small charts (range selection).
 */
export function ChartTooltipBox({
  title,
  rows,
  compact = false,
}: {
  title: ReactNode;
  rows: { key: string; name?: ReactNode; value: ReactNode; index?: number; kind?: 'square' | 'line' | 'pattern'; color?: string }[];
  compact?: boolean;
}) {
  const single = rows.length === 1 && rows[0].name === undefined;
  return (
    <div
      className={cn(
        'flex flex-col rounded-[var(--size-border-radius-border-radius-md)] border border-solid border-[var(--color-border-border)] bg-[var(--color-bg-surface-bg-surface-overlay)] px-3 shadow-elevation-md',
        single ? 'gap-px' : 'gap-1',
        compact ? 'py-1.5' : 'py-2',
      )}
    >
      <span className={cn(compact ? 'text-[0.6875rem]' : 'text-body-xs', 'text-[var(--color-text-text-subtler)]')}>{title}</span>
      {single ? (
        <span className="font-body text-body-s font-semibold tabular-nums text-[var(--color-text-text)]">{rows[0].value}</span>
      ) : (
        <div className="flex flex-col gap-0.5">
          {rows.map((r) => (
            <div key={r.key} className="flex items-center gap-2 font-body text-body-xs">
              {r.color && r.kind !== 'line' ? (
                <span className="inline-block size-2 shrink-0 rounded-[var(--size-border-radius-border-radius-sm)]" style={{ background: r.color }} />
              ) : (
                r.index !== undefined && <SeriesKey index={r.index} kind={r.kind ?? 'line'} size={8} color={r.color} />
              )}
              {r.name !== undefined && <span className="text-[var(--color-text-text-subtler)]">{r.name}</span>}
              <span className="ms-auto font-semibold tabular-nums text-[var(--color-text-text)]">{r.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Width of a short label in the axis font, for the chips behind floating labels. */
let measureCtx: CanvasRenderingContext2D | null | undefined;
export function labelWidth(text: string, fontSize = AXIS_FONT_SIZE) {
  if (measureCtx === undefined) measureCtx = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
  if (!measureCtx) return text.length * fontSize * 0.6;
  const family = typeof document === 'undefined' ? 'sans-serif' : getComputedStyle(document.body).fontFamily;
  measureCtx.font = `${fontSize}px ${family}`;
  return Math.round(measureCtx.measureText(text).width);
}
