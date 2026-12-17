'use client';

import { useMemo } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart as RLineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { SeriesKey, seriesColor, seriesDash } from '../../lib/chart-series';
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

export type LineChartTone = 'primary' | 'neutral' | 'danger' | 'warning' | 'success' | 'info';

/**
 * Semantic line colours. icon-* tokens: 4.3:1 or more against the surface in
 * light and dark (WCAG 1.4.11); neutral is the context / partner measure, in
 * text-subtler (5.8:1 light, 7.2:1 dark) so it stays readable but quieter.
 */
const TONE_COLOR: Record<LineChartTone, string> = {
  primary: 'var(--color-icon-icon-primary)',
  neutral: 'var(--color-text-text-subtler)',
  danger: 'var(--color-icon-icon-danger)',
  warning: 'var(--color-icon-icon-warning)',
  success: 'var(--color-icon-icon-success)',
  info: 'var(--color-icon-icon-info)',
};
const ALERT_COLOR = TONE_COLOR.danger;
const EVENT_COLOR = 'var(--color-text-text-subtler)';
const BAND_FILL = 'var(--color-bg-neutral-bg-neutral-subtle)';
const END_LABEL_GAP = 16;

export interface LineChartProps {
  data: LineChartPoint[];
  /** Up to 5 series; each takes the next chart colour, or its `tone`. */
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
  /** A quiet filled range behind the lines; the legend and summary read "Usual cancellations 0–2". */
  band?: LineChartBand;
  /** Dashed vertical lines with a short label ("web-03 down"), at a point's `label` or `index`. */
  events?: LineChartEvent[];
  /** Value and short text at the end of each line, spread so they never overlap. */
  endLabels?: boolean;
  className?: string;
}

export interface LineChartSeries {
  key: string;
  name: string;
  /** Semantic colour instead of the palette order: primary for the series the block is about, neutral for context. */
  tone?: LineChartTone;
  /** Draws the part of the line above this value in the danger tone, thicker, with a dot where it ends. */
  alertAbove?: number;
  /** Short text after the value in `endLabels` ("new", "cancelled"). Default: the series name. */
  endLabel?: string;
}

export interface LineChartBand {
  from: number;
  to: number;
  /** Name only ("Usual cancellations"); the range is added from `from` / `to`. */
  label: string;
}

export interface LineChartEvent {
  /** The point's label on the x axis… */
  label?: string;
  /** …or its index in `data`. */
  index?: number;
  text: string;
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
  band,
  events,
  endLabels = false,
  className,
}: LineChartProps) {
  const { t, locale } = useTheyaI18n();
  const reduced = useReducedMotion();
  const settled = useChartSettled();
  const [ref, width] = useWidth<HTMLDivElement>();
  const fmt = (v: number) => formatValue(v, unit, format, locale);
  const colorOf = (s: LineChartSeries, i: number) => (s.tone ? TONE_COLOR[s.tone] : seriesColor(i));

  // Out-of-range overlay: a copy of the series that keeps only the points above
  // the threshold and their neighbours, so the segment into the alert is drawn too.
  const rows = useMemo(() => {
    const copy = privateCopy(data);
    for (const s of series) {
      if (s.alertAbove == null) continue;
      const over = copy.map((r) => Number(r[s.key]) > (s.alertAbove as number));
      copy.forEach((r, i) => {
        const keep = over[i] || over[i - 1] || over[i + 1];
        (r as Record<string, unknown>)[`${s.key}__alert`] = keep ? r[s.key] : null;
      });
    }
    return copy;
  }, [data, series]);

  const values = rows.flatMap((r) => series.map((s) => Number(r[s.key])).filter(Number.isFinite));
  const yMax = niceMax(Math.max(0, band?.to ?? 0, ...values), yStep);
  const ticks = valueTicks(yMax, yStep, height);
  const top = ticks[ticks.length - 1];

  // End labels need room on the right: the widest "value text" plus a key.
  const endTexts = endLabels
    ? series.map((s) => {
        const last = [...rows].reverse().find((r) => Number.isFinite(Number(r[s.key])));
        const v = last ? Number(last[s.key]) : NaN;
        return { s, v, value: Number.isFinite(v) ? fmt(v) : '', text: s.endLabel ?? s.name };
      })
    : [];
  const endRoom = endLabels ? Math.max(0, ...endTexts.map((e) => labelWidth(`${e.value} ${e.text}`) + 28)) + 8 : 0;
  const hasEvents = (events?.length ?? 0) > 0;
  // Without the y axis the first x label would be cut at the left edge: give it half a label of room.
  const margin = { top: hasEvents ? 28 : 16, right: 14 + endRoom, bottom: 4, left: !showYAxis && showXAxis ? 20 : 0 };
  const shown = new Set(thinLabels(rows.map((r) => r.label), width - margin.right - (showYAxis ? VALUE_GUTTER : 0)));
  // Zero needs no unit.
  const tickFmt = (v: number) => (v === 0 ? '0' : fmt(v));
  const eventAt = (e: LineChartEvent) => e.label ?? (e.index != null ? rows[e.index]?.label : undefined);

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
    for (const s of series) {
      if (s.alertAbove == null) continue;
      const at = rows.filter((r) => Number(r[s.key]) > (s.alertAbove as number)).map((r) => r.label);
      if (at.length) parts.push(t.chartText.above(s.name, fmt(s.alertAbove), at.join(', ')));
    }
    if (band) parts.push(t.chartText.band(band.label, fmt(band.from), fmt(band.to)));
    if (hasEvents) parts.push(t.chartText.events(events!.map((e) => t.chartText.event(e.text, String(eventAt(e) ?? ''))).join('; ')));
    return t.chartText.trends((series ?? []).map((s) => s.name).join(', '), rows.length, parts.join('. '));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ariaLabel, rows, series, band, events, t]);

  // End label positions: the last value's y in the plot, pushed apart by at least END_LABEL_GAP.
  const plotTop = margin.top;
  const plotBottom = height - margin.bottom - (showXAxis ? AXIS_BAND : 0);
  const yOf = (v: number) => plotTop + (1 - v / top) * (plotBottom - plotTop);
  const placed = endTexts
    .map((e, i) => ({ ...e, i, y: Number.isFinite(e.v) ? yOf(e.v) : NaN }))
    .filter((e) => Number.isFinite(e.y))
    .sort((a, b) => a.y - b.y);
  for (let k = 1; k < placed.length; k++) placed[k].y = Math.max(placed[k].y, placed[k - 1].y + END_LABEL_GAP);
  const overflow = placed.length ? placed[placed.length - 1].y - plotBottom : 0;
  if (overflow > 0) {
    placed[placed.length - 1].y -= overflow;
    for (let k = placed.length - 2; k >= 0; k--) placed[k].y = Math.min(placed[k].y, placed[k + 1].y - END_LABEL_GAP);
  }

  const axisTick = { fill: AXIS_COLOR, fontSize: AXIS_FONT_SIZE };

  return (
    <div ref={ref} data-slot="line-chart" role="img" aria-label={summary} className={cn('relative z-[2] w-full', className)}>
      <div aria-hidden="true" className="relative" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RLineChart data={rows} margin={margin} accessibilityLayer={false}>
            <CartesianGrid stroke={GRID_COLOR} strokeOpacity={GRID_OPACITY} vertical={false} />
            {band && (
              <ReferenceArea
                y1={band.from}
                y2={band.to}
                ifOverflow="visible"
                fill={BAND_FILL}
                fillOpacity={1}
                stroke="none"
                data-slot="line-chart-band"
              />
            )}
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
              domain={[0, top]}
              ticks={ticks}
              interval={0}
              tickFormatter={tickFmt}
              tick={axisTick}
              tickMargin={2}
              axisLine={false}
              tickLine={false}
              width={VALUE_GUTTER}
            />
            {events?.map((e, i) => {
              const at = eventAt(e);
              return at == null ? null : (
                <ReferenceLine
                  key={`${at}-${i}`}
                  x={at}
                  stroke={EVENT_COLOR}
                  strokeWidth={1}
                  strokeDasharray="4 3"
                  ifOverflow="visible"
                  label={({ viewBox }: { viewBox?: { x?: number; y?: number } }) => (
                    <text
                      x={(viewBox?.x ?? 0) + 4}
                      y={(viewBox?.y ?? 0) - 8}
                      fontSize={AXIS_FONT_SIZE}
                      style={{ fill: 'var(--color-text-text-subtler)', paintOrder: 'stroke', stroke: 'var(--color-bg-surface-bg-surface)', strokeWidth: 3 }}
                    >
                      {e.text}
                    </text>
                  )}
                />
              );
            })}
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
                      color: s.tone ? colorOf(s, i) : undefined,
                      value: fmt(Number(payload.find((p) => p.dataKey === s.key)?.value ?? 0)),
                    }))}
                  />
                ) : null
              }
            />
            {settled &&
              series.map((s, i) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.name}
                  stroke={colorOf(s, i)}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray={seriesPatterns ? seriesDash(i) : undefined}
                  dot={false}
                  activeDot={{ r: 4, stroke: 'var(--color-bg-surface-bg-surface)', strokeWidth: 2, fill: colorOf(s, i) }}
                  isAnimationActive={!reduced}
                />
              ))}
            {settled &&
              series
                .filter((s) => s.alertAbove != null)
                .map((s) => (
                  // Out of range: danger tone, thicker, solid, a dot where each run ends.
                  <Line
                    key={`${s.key}__alert`}
                    type="monotone"
                    dataKey={`${s.key}__alert`}
                    stroke={ALERT_COLOR}
                    strokeWidth={3}
                    strokeLinecap="round"
                    connectNulls={false}
                    activeDot={false}
                    legendType="none"
                    tooltipType="none"
                    isAnimationActive={!reduced}
                    dot={(p: { cx?: number; cy?: number; index?: number; value?: unknown }) => {
                      const i = p.index ?? 0;
                      const here = Number(rows[i]?.[s.key]) > (s.alertAbove as number);
                      const next = rows[i + 1] && Number(rows[i + 1][s.key]) > (s.alertAbove as number);
                      return here && !next && p.cx != null && p.cy != null ? (
                        <circle key={`d${i}`} cx={p.cx} cy={p.cy} r={4} fill={ALERT_COLOR} stroke="var(--color-bg-surface-bg-surface)" strokeWidth={2} />
                      ) : (
                        <g key={`d${i}`} />
                      );
                    }}
                  />
                ))}
          </RLineChart>
        </ResponsiveContainer>
        {endLabels && (
          // Value + short text at the end of each line; keys repeat the line's colour and dash.
          // Physical `right`: the plot itself is not mirrored in RTL, so its ends stay on the right.
          <div data-slot="line-chart-end-labels" className="pointer-events-none absolute inset-0">
            {placed.map((e) => (
              <span
                key={e.s.key}
                className="absolute flex -translate-y-1/2 items-center gap-1 whitespace-nowrap font-body text-body-xs"
                style={{ right: 8, top: e.y, maxWidth: endRoom }}
              >
                <SeriesKey index={e.i} kind="line" size={8} color={e.s.tone ? colorOf(e.s, e.i) : undefined} />
                <span className="font-semibold tabular-nums text-[var(--color-text-text)]">{e.value}</span>
                <span className="text-[var(--color-text-text-subtler)]">{e.text}</span>
              </span>
            ))}
          </div>
        )}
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
                  style={{ stroke: colorOf(s, i) }}
                />
              </svg>
              {s.name}
            </li>
          ))}
          {band && (
            <li className="flex items-center gap-1 text-body-xs text-[var(--color-text-text-subtler)]">
              <span
                className="inline-block h-2.5 w-4 shrink-0 rounded-[var(--size-border-radius-border-radius-sm)] border border-solid border-[var(--color-border-border)] forced-color-adjust-none"
                style={{ background: BAND_FILL }}
              />
              {t.chartText.band(band.label, fmt(band.from), fmt(band.to))}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
