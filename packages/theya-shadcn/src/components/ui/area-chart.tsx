'use client';

import { useId, useMemo } from 'react';
import { Area, AreaChart as RAreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { seriesColor, seriesDash } from '../../lib/chart-series';
import { seriesRange } from '../../lib/chart-summary';
import {
  AXIS_BAND,
  AXIS_COLOR,
  AXIS_FONT_SIZE,
  ChartTooltipBox,
  GRID_COLOR,
  GRID_OPACITY,
  VALUE_GUTTER,
  formatValue,
  labelWidth,
  niceMax,
  privateCopy,
  thinLabels,
  useChartSettled,
  useReducedMotion,
  useWidth,
  valueTicks,
} from '../../lib/chart-kit';
import { Skeleton } from './skeleton';

export interface AreaChartProps {
  data: AreaChartPoint[] | AreaChartMultiPoint[];
  /** One area per series. Without it the chart draws `value`. */
  series?: AreaChartSeries[];
  /** Series add up (default) or overlap. */
  stacked?: boolean;
  /** Default true, series only. */
  legend?: boolean;
  /** A dash per series on top of colour (1.4.1). Default true. */
  seriesPatterns?: boolean;
  /** Default 240. */
  height?: number;
  /** Grid step in data units. Default 1. */
  yStep?: number;
  unit?: string;
  labelPrefix?: string;
  format?: (v: number) => string;
  showXAxis?: boolean;
  showYAxis?: boolean;
  /** Value labels inside the plot on a soft chip, for tight cards. */
  floatingAxis?: boolean;
  /** Skeleton for the first load. */
  loading?: boolean;
  /** The takeaway: "Gallery views this week, peak 4.8k on Friday". Without it a summary is built. */
  ariaLabel?: string;
  className?: string;
}

export interface AreaChartPoint {
  label: string;
  value: number;
}

export interface AreaChartSeries {
  key: string;
  name: string;
}

export type AreaChartMultiPoint = { label: string } & Record<string, string | number>;

/**
 * One quantity over time where volume matters, or several series that add
 * up (stacked) or overlap. Override `--color-bg-chart-area` to match the
 * surface behind floating axis chips.
 */
export function AreaChart({
  data,
  series,
  stacked = true,
  legend = true,
  seriesPatterns = true,
  height = 240,
  yStep = 1,
  unit = '',
  labelPrefix = '',
  format,
  showXAxis = true,
  showYAxis = true,
  floatingAxis = false,
  loading = false,
  ariaLabel,
  className,
}: AreaChartProps) {
  const { t, locale } = useTheyaI18n();
  const reduced = useReducedMotion();
  const settled = useChartSettled();
  const gradientBase = `area-${useId().replace(/:/g, '')}`;
  const [ref, width] = useWidth<HTMLDivElement>();
  const multi = Boolean(series?.length);
  const keys: AreaChartSeries[] = multi ? series! : [{ key: 'value', name: '' }];
  const rows = useMemo(() => privateCopy(data as AreaChartMultiPoint[]), [data]);
  const fmt = (v: number) => formatValue(v, unit, format, locale);

  const num = (r: AreaChartMultiPoint, k: string) => {
    const v = Number(r[k]);
    return Number.isFinite(v) ? v : 0;
  };
  const dataMax =
    multi && stacked
      ? Math.max(0, ...rows.map((r) => keys.reduce((sum, s) => sum + num(r, s.key), 0)))
      : Math.max(0, ...rows.flatMap((r) => keys.map((s) => num(r, s.key))));
  const max = niceMax(dataMax, yStep);
  const showLegend = multi && legend;
  const empty = rows.length === 0;
  // Floating labels still need a 1 px axis, or the library skips their ticks.
  const margin = floatingAxis ? { top: 16, right: 14, bottom: 11, left: 19 } : { top: 16, right: 14, bottom: 4, left: 0 };
  const xBand = showXAxis && !floatingAxis ? AXIS_BAND : 0;
  const yGutter = showYAxis && !floatingAxis ? VALUE_GUTTER : 0;
  const ticks = valueTicks(max, yStep, height);
  const plotWidth = width - margin.left - margin.right - yGutter;
  const shown = new Set(thinLabels(rows.map((r) => r.label), plotWidth));
  const tickFmt = (v: number) => (v === 0 ? '0' : fmt(v));

  // Rest dots (single series): the peak and the last point.
  const peakIndex = rows.reduce((best, r, i) => (num(r, 'value') > num(rows[best] ?? r, 'value') ? i : best), 0);
  const lastIndex = rows.length - 1;

  const summary = useMemo(() => {
    if (ariaLabel) return ariaLabel;
    if (rows.length === 0) return t.chartText.noData;
    const parts = keys
      .map((s) => {
        const range = seriesRange(rows.map((r) => ({ label: r.label, value: r[s.key] })), fmt, (first, last, peak, peakLabel) =>
          t.chartText.range(first, last, peak, peakLabel),
        );
        return range ? (multi ? `${s.name}: ${range}` : range) : null;
      })
      .filter(Boolean);
    return t.chartText.trends((series ?? []).map((s) => s.name).join(', '), rows.length, parts.join('. '));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ariaLabel, rows, series, t]);

  if (loading) return <AreaSkeleton height={height} layers={multi ? Math.min(3, keys.length) : 1} className={className} />;

  const axisTick = { fill: AXIS_COLOR, fontSize: AXIS_FONT_SIZE };
  const lastLabelIndex = rows.length - 1;

  return (
    <div data-slot="area-chart"
      ref={ref}
      role="img"
      aria-label={summary}
      className={cn('relative z-[2] w-full [--area-chart-background:var(--color-bg-surface-bg-surface)]', className)}
    >
      <div aria-hidden="true" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RAreaChart data={rows} margin={margin} accessibilityLayer={false}>
            <defs>
              {keys.map((s, i) => (
                <linearGradient key={s.key} id={`${gradientBase}-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={seriesColor(i)} stopOpacity={0.22} />
                  <stop offset="100%" stopColor={seriesColor(i)} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid
              stroke={GRID_COLOR}
              strokeOpacity={GRID_OPACITY}
              vertical={false}
              horizontalPoints={empty ? [margin.top, height - margin.bottom - xBand] : undefined}
            />
            <XAxis
              dataKey="label"
              hide={!showXAxis && !empty}
              height={floatingAxis ? 1 : AXIS_BAND}
              interval={0}
              tick={
                empty
                  ? false
                  : floatingAxis
                    ? (props: TickProps) => <FloatingXTick {...props} shown={shown} last={lastLabelIndex} baseline={height - margin.bottom - 1} />
                    : axisTick
              }
              tickMargin={10}
              axisLine={false}
              tickLine={false}
              tickFormatter={(l: string) => (shown.has(l) ? l : '')}
            />
            <YAxis
              hide={!showYAxis && !empty}
              domain={[0, ticks[ticks.length - 1]]}
              ticks={ticks}
              axisLine={false}
              tickLine={false}
              width={floatingAxis ? 1 : VALUE_GUTTER}
              tickMargin={2}
              tick={empty ? false : floatingAxis ? (props: TickProps) => <FloatingYTick {...props} format={fmt} left={16} /> : axisTick}
              tickFormatter={tickFmt}
            />
            <Tooltip
              cursor={{ stroke: 'var(--color-bg-chart-01)', strokeWidth: 1, strokeDasharray: '3 3', strokeOpacity: 0.5 }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <ChartTooltipBox
                    title={`${labelPrefix}${label}`}
                    rows={keys.map((s, i) => ({
                      key: s.key,
                      name: multi ? s.name : undefined,
                      index: multi ? i : undefined,
                      kind: 'line' as const,
                      value: fmt(Number(payload.find((p) => p.dataKey === s.key)?.value ?? 0)),
                    }))}
                  />
                ) : null
              }
            />
            {settled && keys.map((s, i) => (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name}
                stackId={multi && stacked ? 'stack' : undefined}
                stroke={seriesColor(i)}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={multi && seriesPatterns ? seriesDash(i) : undefined}
                fill={`url(#${gradientBase}-${i})`}
                fillOpacity={0.6}
                isAnimationActive={!reduced}
                activeDot={{ r: multi ? 4 : 4.5, stroke: 'var(--color-bg-surface-bg-surface)', strokeWidth: multi ? 2 : 2.5, fill: seriesColor(i) }}
                dot={
                  multi
                    ? false
                    : (p: { cx?: number; cy?: number; index?: number }) =>
                        (p.index === peakIndex || p.index === lastIndex) && p.cx != null && p.cy != null ? (
                          <circle key={`rest-${p.index}`} cx={p.cx} cy={p.cy} r={3.5} fill="var(--color-bg-surface-bg-surface)" stroke={seriesColor(0)} strokeWidth={2} />
                        ) : (
                          <g key={`none-${p.index}`} />
                        )
                }
              />
            ))}
          </RAreaChart>
        </ResponsiveContainer>
      </div>
      {showLegend && (
        <ul aria-hidden="true" className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {keys.map((s, i) => (
            <li key={s.key} className="flex items-center gap-1 text-body-xs text-[var(--color-text-text-subtler)]">
              <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true" className="shrink-0 forced-color-adjust-none">
                <line
                  x1="1"
                  y1="5"
                  x2="15"
                  y2="5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={seriesPatterns ? seriesDash(i) : undefined}
                  style={{ stroke: seriesColor(i) }}
                />
              </svg>
              {s.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface TickProps {
  x?: number | string;
  y?: number | string;
  index?: number;
  payload?: { value: unknown };
}

const CHIP = { fill: 'var(--area-chart-background)', fillOpacity: 0.85 };

/** A value label inside the plot, on a soft chip so the grid line doesn't cut it. Zero is left out. */
function FloatingYTick({ y = 0, payload, format, left }: TickProps & { format: (v: number) => string; left: number }) {
  const value = Number(payload?.value ?? 0);
  if (value === 0) return <g />;
  const text = format(value);
  const w = labelWidth(text) + 16;
  return (
    <g>
      <rect x={left} y={Number(y) - 9} width={w} height={18} rx={9} {...CHIP} />
      <text x={left + w / 2} y={Number(y)} dy={3.5} textAnchor="middle" fontSize={AXIS_FONT_SIZE} fill={AXIS_COLOR}>
        {text}
      </text>
    </g>
  );
}

/** A time label sitting on the baseline: flush with its point, the chip rounded on the open side. */
function FloatingXTick({ x = 0, index = 0, payload, shown, last, baseline }: TickProps & { shown: Set<string>; last: number; baseline: number }) {
  const label = String(payload?.value ?? '');
  if (!shown.has(label)) return <g />;
  const w = labelWidth(label);
  const px = Number(x);
  const cy = baseline + 1;
  const end = index === last;
  const d = end
    ? `M${px - w - 8 + 9},${cy - 9} H${px + 8} V${cy + 9} H${px - w - 8 + 9} Q${px - w - 8},${cy + 9} ${px - w - 8},${cy} V${cy} Q${px - w - 8},${cy - 9} ${px - w - 8 + 9},${cy - 9} Z`
    : `M${px - 8},${cy - 9} H${px + w + 8 - 9} Q${px + w + 8},${cy - 9} ${px + w + 8},${cy} V${cy} Q${px + w + 8},${cy + 9} ${px + w + 8 - 9},${cy + 9} H${px - 8} Z`;
  return (
    <g>
      <path d={d} {...CHIP} />
      <text x={px} y={cy} dy={3.5} textAnchor={end ? 'end' : 'start'} fontSize={AXIS_FONT_SIZE} fill={AXIS_COLOR}>
        {label}
      </text>
    </g>
  );
}

const SKELETON_SHAPES = [
  'M0,0.92 C0.2,0.82 0.4,0.95 0.6,0.85 C0.75,0.78 0.85,0.9 1,0.8 L1,1 L0,1 Z',
  'M0,0.85 C0.15,0.7 0.3,0.9 0.45,0.75 C0.6,0.6 0.75,0.8 0.9,0.65 L1,0.6 L1,1 L0,1 Z',
  'M0,0.7 C0.1,0.4 0.2,0.85 0.3,0.55 C0.4,0.25 0.5,0.6 0.6,0.35 C0.7,0.1 0.8,0.45 0.9,0.2 L1,0.15 L1,1 L0,1 Z',
];
const SKELETON_OPACITY = [0.35, 0.55, 1];

/**
 * Loading silhouettes, value and time label placeholders. Several series are
 * drawn back to front, the lowest and faintest first, so the overlapping
 * layers read as stacked series rather than one block.
 */
function AreaSkeleton({ height, layers, className }: { height: number; layers: number; className?: string }) {
  const clipBase = `area-skeleton-${useId().replace(/:/g, '')}`;
  const shapes = SKELETON_SHAPES.slice(SKELETON_SHAPES.length - layers);
  const opacity = SKELETON_OPACITY.slice(SKELETON_OPACITY.length - layers);
  return (
    <div aria-busy="true" className={cn('flex w-full gap-2', className)}>
      <div aria-hidden="true" className="flex w-10 shrink-0 flex-col justify-between py-1">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-3 w-6" />
        ))}
      </div>
      <div aria-hidden="true" className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="relative w-full overflow-hidden rounded-[var(--size-border-radius-border-radius-2xl)]" style={{ height }}>
          <svg width="0" height="0">
            <defs>
              {shapes.map((d, i) => (
                <clipPath key={i} id={`${clipBase}-${i}`} clipPathUnits="objectBoundingBox">
                  <path d={d} />
                </clipPath>
              ))}
            </defs>
          </svg>
          {shapes.map((_, i) => (
            <Skeleton key={i} className="absolute inset-0 h-full w-full rounded-none" style={{ clipPath: `url(#${clipBase}-${i})`, opacity: opacity[i] }} />
          ))}
        </div>
        <div className="flex justify-between">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-3 w-8" />
          ))}
        </div>
      </div>
    </div>
  );
}
