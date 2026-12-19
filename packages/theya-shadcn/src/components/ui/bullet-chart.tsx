'use client';

import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * A bullet chart (Stephen Few), a.k.a. target meter: "how much now, against a
 * target and against last period" in one bar. Use it on dashboards where Meter
 * is not enough: Meter is one value against thresholds, with no target tick and
 * no projection.
 *
 * Parts, all on one scale (max of the track, value, target and projection,
 * with a little headroom when something passes the track):
 *  - track: the whole scale (`max`, e.g. last month's total) — quiet fill with
 *    a border-border outline, so its end reads at 3:1;
 *  - value bar: `value` to date, in the tone colour (icon-* tokens, 3:1+ against
 *    the surface and the track in light and dark; on ranges it is ringed in the
 *    surface colour, because the zones are not 3:1 apart from it);
 *  - projection: a lighter, dash-outlined extension to `projected` — not
 *    colour-only: the outline and the figures row carry it;
 *  - target tick: a text-coloured line with a surface ring, so it reads on the
 *    track and on the fill;
 *  - ranges: 2–3 qualitative zones (poor / ok / good), divided by border lines
 *    and labelled under the bar;
 *  - figures: up to 3 figures under the bar, value on top, label under it, so
 *    values stay on one line even when a label wraps.
 *
 * The bar is role="img" with a sentence label (built from the numbers unless
 * `ariaLabel` is given); the figures stay plain text for screen readers.
 */
export type BulletChartTone = 'primary' | 'success' | 'warning' | 'danger';
export type BulletChartSize = 'sm' | 'md';

export interface BulletChartRange {
  /** Upper end of the zone; zones run from the previous one's `to` (or 0). */
  to: number;
  /** Shown under the zone and read in the summary: "poor", "on track". */
  label?: string;
}

export interface BulletChartFigure {
  label: ReactNode;
  /** A number is formatted with `format`; pass a node for anything else. */
  value: ReactNode;
}

export interface BulletChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Current value, e.g. this month to date. */
  value: number;
  /** The track: the whole scale, e.g. last month's total. */
  max: number;
  /** Target tick, e.g. last month by this day. */
  target?: number;
  /** Projected end value ("on pace for"), drawn as a lighter extension. */
  projected?: number;
  /** 2–3 qualitative zones from 0 upwards. */
  ranges?: BulletChartRange[];
  /** Value bar tone: primary (default), or success / warning / danger for ahead / at risk / behind. */
  tone?: BulletChartTone;
  format?: Intl.NumberFormatOptions;
  /** Up to 3 figures under the bar. */
  figures?: BulletChartFigure[];
  /** Sentence for screen readers; built from value, max, target, projection and range when omitted. */
  ariaLabel?: string;
  size?: BulletChartSize;
}

const TONE_FILL: Record<BulletChartTone, string> = {
  primary: 'bg-[var(--color-icon-icon-primary)]',
  success: 'bg-[var(--color-icon-icon-success)]',
  warning: 'bg-[var(--color-icon-icon-warning)]',
  danger: 'bg-[var(--color-icon-icon-danger)]',
};
const TONE_BORDER: Record<BulletChartTone, string> = {
  primary: 'border-[var(--color-icon-icon-primary)]',
  success: 'border-[var(--color-icon-icon-success)]',
  warning: 'border-[var(--color-icon-icon-warning)]',
  danger: 'border-[var(--color-icon-icon-danger)]',
};
// Zones get darker towards "poor" (Few); the border lines between them carry the 3:1 boundary.
const RANGE_FILL = [
  'bg-[var(--color-bg-neutral-bg-neutral-subtle-pressed)]',
  'bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]',
  'bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
];

export function BulletChart({
  value,
  max,
  target,
  projected,
  ranges,
  tone = 'primary',
  format,
  figures,
  ariaLabel,
  size = 'md',
  className,
  ...props
}: BulletChartProps) {
  const { locale, t } = useTheyaI18n();
  const nf = new Intl.NumberFormat(locale, format);

  const zones = [...(ranges ?? [])].sort((a, b) => a.to - b.to).slice(0, 3);
  const top = Math.max(max, value, target ?? 0, projected ?? 0, zones.length ? zones[zones.length - 1].to : 0);
  // Headroom only when something runs past the track, so the track fills the width otherwise.
  const scale = top > max ? top * 1.05 : max;
  const pct = (v: number) => Math.min(100, Math.max(0, (v / scale) * 100));

  const zone = zones.find((z) => value <= z.to);
  const summary =
    ariaLabel ??
    [
      t.bulletChart.value(nf.format(value), nf.format(max)),
      target != null && t.bulletChart.target(nf.format(target)),
      projected != null && t.bulletChart.projected(nf.format(projected)),
      zone?.label && t.bulletChart.range(zone.label),
    ]
      .filter(Boolean)
      .join(', ');

  const barH = size === 'sm' ? 'h-2' : 'h-3';
  const tickH = size === 'sm' ? 'h-4' : 'h-5';
  // With ranges the value bar is half-height inside the zones (Few's layout); otherwise it fills the track.
  const valueH = zones.length ? 'inset-y-1/4' : 'inset-y-0';
  // On ranges the zones are too close to the tone in dark (1.88:1 on 'poor', issue #122), so the
  // value bar and the projection get a 2px surface ring: they then border the surface (the same
  // 4.3:1+ pair as without ranges), not the zones.
  const onZones = zones.length ? 'shadow-[0_0_0_2px_var(--color-bg-surface-bg-surface)]' : '';
  const shown = (figures ?? []).slice(0, 3);

  return (
    <div data-slot="bullet-chart" data-tone={tone} className={cn('flex w-full flex-col', className)} {...props}>
      <div role="img" aria-label={summary} className={cn('relative w-full', barH)}>
        {/* Track: the whole scale. */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 start-0 overflow-hidden rounded-[var(--size-border-radius-border-radius-sm)] border border-solid border-[var(--color-border-border)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] forced-colors:border-[CanvasText]"
          style={{ width: `${pct(max)}%` }}
        >
          {zones.map((z, i) => {
            const from = i === 0 ? 0 : zones[i - 1].to;
            return (
              <div
                key={z.to}
                className={cn(
                  'absolute inset-y-0',
                  RANGE_FILL[Math.min(i, RANGE_FILL.length - 1)],
                  i > 0 && 'border-s border-solid border-[var(--color-border-border)] forced-colors:border-[CanvasText]',
                )}
                style={{ insetInlineStart: `${(from / max) * 100}%`, width: `${((Math.min(z.to, max) - from) / max) * 100}%` }}
              />
            );
          })}
        </div>
        {/* Projection: lighter extension from the value to the projected end, dash-outlined. */}
        {projected != null && projected > value && (
          <div
            aria-hidden="true"
            data-slot="bullet-chart-projection"
            className={cn('absolute', valueH, onZones, 'rounded-e-[var(--size-border-radius-border-radius-sm)] border border-dashed', TONE_BORDER[tone], 'forced-colors:border-[Highlight]')}
            style={{ insetInlineStart: `${pct(value)}%`, width: `${pct(projected) - pct(value)}%` }}
          >
            <div className={cn('h-full w-full opacity-30 forced-colors:hidden', TONE_FILL[tone])} />
          </div>
        )}
        {/* Value bar. */}
        <div
          aria-hidden="true"
          data-slot="bullet-chart-value"
          className={cn(
            'absolute start-0 rounded-[var(--size-border-radius-border-radius-sm)] transition-[width] duration-slow ease-enter motion-reduce:transition-none',
            valueH,
            onZones,
            TONE_FILL[tone],
            'forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight]',
          )}
          style={{ width: `${pct(value)}%` }}
        />
        {/* Target tick: taller than the bar, ringed in the surface colour so it reads on the fill too. */}
        {target != null && (
          <span
            aria-hidden="true"
            data-slot="bullet-chart-target"
            className={cn(
              'absolute -top-1 w-0.5 -translate-x-1/2 rounded-full bg-[var(--color-text-text)] shadow-[0_0_0_2px_var(--color-bg-surface-bg-surface)] rtl:translate-x-1/2',
              'forced-colors:bg-[CanvasText]',
              tickH,
            )}
            style={{ insetInlineStart: `${pct(target)}%` }}
          />
        )}
      </div>
      {zones.some((z) => z.label) && (
        // Zone labels, centred under each zone (already in the bar's aria-label).
        <div aria-hidden="true" className="relative mt-1 h-4 font-body text-body-xs text-[var(--color-text-text-subtler)]">
          {zones.map((z, i) => {
            const from = i === 0 ? 0 : zones[i - 1].to;
            return z.label ? (
              <span
                key={z.to}
                className="absolute top-0 truncate text-center"
                style={{ insetInlineStart: `${pct(from)}%`, width: `${pct(Math.min(z.to, max)) - pct(from)}%` }}
              >
                {z.label}
              </span>
            ) : null;
          })}
        </div>
      )}
      {shown.length > 0 && (
        <dl
          data-slot="bullet-chart-figures"
          className={cn('mt-3 grid gap-4', shown.length === 1 ? 'grid-cols-1' : shown.length === 2 ? 'grid-cols-2' : 'grid-cols-3')}
        >
          {shown.map((f, i) => (
            // Value on top, label under it: values stay on one line even when a label wraps.
            <div key={i} className="flex min-w-0 flex-col-reverse justify-end gap-0.5">
              <dt className="font-body text-body-xs text-[var(--color-text-text-subtler)]">{f.label}</dt>
              <dd className="whitespace-nowrap font-body text-body-m font-semibold tabular-nums text-[var(--color-text-text)]">
                {typeof f.value === 'number' ? nf.format(f.value) : f.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
