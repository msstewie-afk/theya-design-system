'use client';

import { useId, useMemo } from 'react';
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { useMediaQuery } from './use-media-query';
import { useChartSettled } from '../../lib/chart-kit';

export type SparklineTone = 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'muted';

export interface SparklineProps {
  /** The series, oldest first. */
  data: number[];
  /** Line colour. Default brand. */
  tone?: SparklineTone;
  /** Soft gradient fill under the line. Default false. */
  area?: boolean;
  /** Dot on the last value. Default true. */
  showLast?: boolean;
  /** Height in px. Default 32. */
  height?: number;
  /** Width in px; without it the sparkline fills its container. */
  width?: number;
  /**
   * Name the metric and what it does: "Uptime rising over the last 7 days".
   * Without it, a summary of the line (from, to, low, high) is used.
   */
  ariaLabel?: string;
  className?: string;
}

// Icon tokens, not background tokens: the line is data and needs 3:1
// against the surface (1.4.11). Info comes from the blue info family.
const TONE_COLOR: Record<SparklineTone, string> = {
  brand: 'var(--color-icon-icon-primary)',
  success: 'var(--color-icon-icon-success)',
  warning: 'var(--color-icon-icon-warning)',
  danger: 'var(--color-icon-icon-danger)',
  info: 'var(--color-icon-icon-info)',
  muted: 'var(--color-icon-icon-subtle)',
};

/**
 * A tiny trend with no axes, grid or tooltip, set next to its number: the
 * shape of a series, while the exact figures live in the text beside it.
 */
export function Sparkline({
  data,
  tone = 'brand',
  area = false,
  showLast = true,
  height = 32,
  width,
  ariaLabel,
  className,
}: SparklineProps) {
  const { t, locale } = useTheyaI18n();
  const gradientId = `sparkline-${useId().replace(/:/g, '')}`;
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const settled = useChartSettled();
  const color = TONE_COLOR[tone];

  // A private copy: the chart library freezes what it is given.
  const points = useMemo(() => data.map((value, i) => ({ i, value })), [data]);
  const last = points.length - 1;

  const label = useMemo(() => {
    if (ariaLabel) return ariaLabel;
    const finite = data.filter((v) => typeof v === 'number' && Number.isFinite(v));
    if (finite.length === 0) return t.sparkline.empty;
    const fmt = new Intl.NumberFormat(locale);
    return t.sparkline.summary(
      finite.length,
      fmt.format(finite[0]),
      fmt.format(finite[finite.length - 1]),
      fmt.format(Math.min(...finite)),
      fmt.format(Math.max(...finite)),
    );
  }, [ariaLabel, data, locale, t]);

  const renderChart = (size?: { width: number; height: number }) => (
    <AreaChart {...size} data={points} margin={{ top: 4, right: 4, bottom: 4, left: 4 }} accessibilityLayer={false}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.24} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <YAxis hide />
      {settled && (
      <Area
        type="monotone"
        dataKey="value"
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={area ? `url(#${gradientId})` : 'none'}
        fillOpacity={0.6}
        isAnimationActive={!reduced}
        activeDot={false}
        dot={(props: { cx?: number; cy?: number; index?: number }) =>
          showLast && props.index === last && props.cx != null && props.cy != null ? (
            <circle key="last" cx={props.cx} cy={props.cy} r={2.5} fill={color} stroke="var(--color-bg-surface-bg-surface)" strokeWidth={1.5} />
          ) : (
            <g key={`p${props.index}`} />
          )
        }
      />
      )}
    </AreaChart>
  );

  return (
    <div data-slot="sparkline"
      role="img"
      aria-label={label}
      className={cn('inline-block align-middle', width === undefined && 'block w-full', className)}
      style={{ width, height }}
    >
      <div aria-hidden="true" className="size-full">
        {width !== undefined ? (
          renderChart({ width, height })
        ) : (
          <ResponsiveContainer width="100%" height={height}>
            {renderChart()}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
