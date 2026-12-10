'use client';

import { useMemo } from 'react';
import { CartesianGrid, Line, LineChart as RLineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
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
  niceMax,
  privateCopy,
  thinLabels,
  useChartSettled,
  useReducedMotion,
  useWidth,
  valueTicks,
} from '../../lib/chart-kit';

export interface LineChartProps {
  data: LineChartPoint[];
  /** Up to 5 series; each takes the next chart colour. */
  series: LineChartSeries[];
  /** Default 260. */
  height?: number;
  /** Grid step in data units. Default 1. */
  yStep?: number;
  unit?: string;
  labelPrefix?: string;
  format?: (v: number) => string;
  /** Default true. */
  legend?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  /** The takeaway, not "line chart". Without it a summary is built. */
  ariaLabel?: string;
  /**
   * A dash per series on top of colour, so series can be told apart without
   * colour (1.4.1). Default true; the legend and tooltip repeat the dash.
   */
  seriesPatterns?: boolean;
  className?: string;
}

export interface LineChartSeries {
  key: string;
  name: string;
}

export type LineChartPoint = { label: string } & Record<string, string | number>;

/** Several trends over the same time, up to five. */
export function LineChart({
  data,
  series,
  height = 260,
  yStep = 1,
  unit = '',
  labelPrefix = '',
  format,
  legend = true,
  showXAxis = true,
  showYAxis = true,
  ariaLabel,
  seriesPatterns = true,
  className,
}: LineChartProps) {
  const { t, locale } = useTheyaI18n();
  const reduced = useReducedMotion();
  const settled = useChartSettled();
  const [ref, width] = useWidth<HTMLDivElement>();
  const rows = useMemo(() => privateCopy(data), [data]);
  const fmt = (v: number) => formatValue(v, unit, format, locale);

  const values = rows.flatMap((r) => series.map((s) => Number(r[s.key])).filter(Number.isFinite));
  const margin = { top: 16, right: 14, bottom: 4, left: 0 };
  const ticks = valueTicks(niceMax(Math.max(0, ...values), yStep), yStep, height);
  const shown = new Set(thinLabels(rows.map((r) => r.label), width - margin.right - (showYAxis ? VALUE_GUTTER : 0)));
  // Zero needs no unit.
  const tickFmt = (v: number) => (v === 0 ? '0' : fmt(v));

  const summary = useMemo(() => {
    if (ariaLabel) return ariaLabel;
    if (rows.length === 0) return t.chartText.noData;
    const parts = series
      .map((s) => {
        const range = seriesRange(rows.map((r) => ({ label: r.label, value: r[s.key] })), fmt, (first, last, peak, peakLabel) =>
          t.chartText.range(first, last, peak, peakLabel),
        );
        return range ? `${s.name}: ${range}` : null;
      })
      .filter(Boolean);
    return t.chartText.trends((series ?? []).map((s) => s.name).join(', '), rows.length, parts.join('. '));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ariaLabel, rows, series, t]);

  const axisTick = { fill: AXIS_COLOR, fontSize: AXIS_FONT_SIZE };

  return (
    <div ref={ref} data-slot="line-chart" role="img" aria-label={summary} className={cn('relative z-[2] w-full', className)}>
      <div aria-hidden="true" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RLineChart data={rows} margin={margin} accessibilityLayer={false}>
            <CartesianGrid stroke={GRID_COLOR} strokeOpacity={GRID_OPACITY} vertical={false} />
            <XAxis
              dataKey="label"
              hide={!showXAxis}
              height={AXIS_BAND}
              interval={0}
              tick={axisTick}
              tickMargin={10}
              axisLine={false}
              tickLine={false}
              tickFormatter={(l: string) => (shown.has(l) ? l : '')}
            />
            <YAxis
              hide={!showYAxis}
              domain={[0, ticks[ticks.length - 1]]}
              ticks={ticks}
              interval={0}
              tickFormatter={tickFmt}
              tick={axisTick}
              tickMargin={2}
              axisLine={false}
              tickLine={false}
              width={VALUE_GUTTER}
            />
            <Tooltip
              cursor={{ stroke: 'var(--color-border-border)', strokeWidth: 1, strokeDasharray: '3 3' }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <ChartTooltipBox
                    title={`${labelPrefix}${label}`}
                    rows={series.map((s, i) => ({
                      key: s.key,
                      name: s.name,
                      index: i,
                      kind: 'line' as const,
                      value: fmt(Number(payload.find((p) => p.dataKey === s.key)?.value ?? 0)),
                    }))}
                  />
                ) : null
              }
            />
            {settled && series.map((s, i) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name}
                stroke={seriesColor(i)}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={seriesPatterns ? seriesDash(i) : undefined}
                dot={false}
                activeDot={{ r: 4, stroke: 'var(--color-bg-surface-bg-surface)', strokeWidth: 2, fill: seriesColor(i) }}
                isAnimationActive={!reduced}
              />
            ))}
          </RLineChart>
        </ResponsiveContainer>
      </div>
      {legend && (
        // Hidden from screen readers: the summary already carries it.
        <ul aria-hidden="true" className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {series.map((s, i) => (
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
