'use client';

import { useMemo } from 'react';
import { Bar, BarChart as RBarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { seriesColor } from '../../lib/chart-series';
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
  useChartSettled,
  useReducedMotion,
  useWidth,
  valueTicks,
} from '../../lib/chart-kit';

export interface BarChartPoint {
  label: string;
  value: number;
}

export interface BarChartProps {
  data: BarChartPoint[];
  /** Default vertical. Horizontal suits a ranking with long labels. */
  orientation?: 'vertical' | 'horizontal';
  /** Default 240. */
  height?: number;
  /** Grid step in data units. Default 1. */
  valueStep?: number;
  unit?: string;
  /** Before the label in the tooltip ("Day "). */
  labelPrefix?: string;
  format?: (v: number) => string;
  /** The takeaway, not "bar chart". Without it a summary is built. */
  ariaLabel?: string;
  className?: string;
}

const CATEGORY_GUTTER = 92;
const MARGIN = { top: 16, right: 14, bottom: 4, left: 0 };

/**
 * One series compared across categories: one brand fill, rounded bar ends,
 * a light grid. Colour carries no meaning here, so no legend.
 */
export function BarChart({ data, orientation = 'vertical', height = 240, valueStep = 1, unit = '', labelPrefix = '', format, ariaLabel, className }: BarChartProps) {
  const { t, locale } = useTheyaI18n();
  const reduced = useReducedMotion();
  const settled = useChartSettled();
  const [ref, width] = useWidth<HTMLDivElement>();
  const rows = useMemo(() => privateCopy(data), [data]);
  const horizontal = orientation === 'horizontal';
  const empty = rows.length === 0;

  const max = niceMax(Math.max(0, ...rows.map((r) => r.value)), valueStep);
  // Horizontal: the value axis runs along the width, so it has room for more ticks.
  const ticks = valueTicks(max, valueStep, horizontal ? Math.max(60, width - CATEGORY_GUTTER) / 2 : height);
  const fmt = (v: number) => formatValue(v, unit, format, locale);
  // Zero needs no unit.
  const tickFmt = (v: number) => (v === 0 ? '0' : fmt(v));

  const summary = useMemo(() => {
    if (ariaLabel) return ariaLabel;
    if (rows.length === 0) return t.chartText.noData;
    const leader = rows.reduce((a, b) => (b.value > a.value ? b : a));
    return t.chartText.comparison(rows.length, leader.label, fmt(leader.value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ariaLabel, rows, t]);

  const axisTick = { fill: AXIS_COLOR, fontSize: AXIS_FONT_SIZE };
  const valueAxis = {
    type: 'number' as const,
    domain: [0, ticks[ticks.length - 1]] as [number, number],
    ticks,
    interval: 0 as const,
    tickFormatter: tickFmt,
    tick: empty ? false : axisTick,
    axisLine: false,
    tickLine: false,
  };

  return (
    <div data-slot="bar-chart" ref={ref} role="img" aria-label={summary} className={cn('relative z-[2] w-full', className)} style={{ height }}>
      <div aria-hidden="true" className="size-full">
        <ResponsiveContainer width="100%" height={height}>
          <RBarChart data={rows} layout={horizontal ? 'vertical' : 'horizontal'} margin={MARGIN} accessibilityLayer={false}>
            <CartesianGrid
              stroke={GRID_COLOR}
              strokeOpacity={GRID_OPACITY}
              horizontal={!horizontal || empty}
              vertical={horizontal && !empty}
              horizontalPoints={empty ? [MARGIN.top, height - MARGIN.bottom - AXIS_BAND] : undefined}
            />
            {horizontal ? (
              <>
                <XAxis {...valueAxis} height={AXIS_BAND} tickMargin={8} hide={empty} />
                <YAxis type="category" dataKey="label" width={CATEGORY_GUTTER} tick={axisTick} tickMargin={8} axisLine={false} tickLine={false} hide={empty} />
              </>
            ) : (
              <>
                <XAxis dataKey="label" height={AXIS_BAND} tick={empty ? false : axisTick} tickMargin={10} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                <YAxis {...valueAxis} width={VALUE_GUTTER} tickMargin={2} />
              </>
            )}
            <Tooltip
              cursor={{ fill: 'var(--color-bg-chart-01)', fillOpacity: 0.08 }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <ChartTooltipBox title={`${labelPrefix}${label}`} rows={[{ key: 'v', value: fmt(Number(payload[0].value)) }]} />
                ) : null
              }
            />
            {settled && (
            <Bar
              dataKey="value"
              fill={seriesColor(0)}
              radius={horizontal ? [0, 5, 5, 0] : [5, 5, 0, 0]}
              maxBarSize={horizontal ? 22 : 48}
              isAnimationActive={!reduced}
            />
            )}
          </RBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
