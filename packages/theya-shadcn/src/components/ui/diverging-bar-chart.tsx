'use client';

import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { seriesColor } from '../../lib/chart-series';

/**
 * Two measures per period on one zero line: one grows up, the other down —
 * new orders against cancellations, sign-ups against churn (issue #173).
 *
 * - One scale for both sides, so an up bar and a down bar of the same value
 *   are the same length; the zero line sits where the two maxima put it, so
 *   a small measure below doesn't leave half the chart empty.
 * - Colours: chart series 1 and 2 (3:1+ on the page and on cards). Direction
 *   is the second cue, not colour alone (1.4.1): up is above the line, down
 *   below, and the legend says which is which.
 * - Direct labels: each bar carries its value at its end; with many periods
 *   (more than `labelLimit`) only the bars are drawn and the values stay in
 *   the table.
 * - Text alternative: the drawing is hidden from assistive tech; a visually
 *   hidden table (period × both measures) carries every value, captioned with
 *   `ariaLabel` or a built summary.
 */
export interface DivergingBarChartDatum {
  label: string;
  up: number;
  down: number;
}

export interface DivergingBarChartProps {
  data: DivergingBarChartDatum[];
  /** The measure above the line ("New orders"). */
  upName: string;
  /** The measure below the line ("Cancellations"). Values are positive; they are drawn downward. */
  downName: string;
  /** Height of the drawing, both halves. Default 200. */
  height?: number;
  /** Value labels at bar ends up to this many periods. Default 14. */
  labelLimit?: number;
  format?: (v: number) => string;
  /** The takeaway ("Cancellations stayed under 10% of new orders"). Without it a summary is built. */
  ariaLabel?: string;
  className?: string;
}

export function DivergingBarChart({ data, upName, downName, height = 200, labelLimit = 14, format, ariaLabel, className }: DivergingBarChartProps) {
  const { t, locale } = useTheyaI18n();
  const nf = new Intl.NumberFormat(locale);
  const fmt = (v: number) => (format ? format(v) : nf.format(v));
  const upMax = Math.max(0, ...data.map((d) => d.up));
  const downMax = Math.max(0, ...data.map((d) => d.down));
  const showLabels = data.length <= labelLimit;
  // Room for a value label beyond the longest bar on each side.
  const labelRoom = showLabels ? 18 : 0;
  // px per unit, the same above and below the line.
  const scale = (height - 2 * labelRoom) / Math.max(1, upMax + downMax);
  const upH = upMax * scale + labelRoom;
  const downH = downMax * scale + labelRoom;
  const upColor = seriesColor(0);
  const downColor = seriesColor(1);
  const upTotal = data.reduce((s, d) => s + d.up, 0);
  const downTotal = data.reduce((s, d) => s + d.down, 0);
  const caption = ariaLabel ?? t.divergingBarChart.summary(upName, fmt(upTotal), downName, fmt(downTotal), data.length);

  return (
    <figure data-slot="diverging-bar-chart" className={cn('relative m-0 flex min-w-0 flex-col gap-3', className)}>
      <div aria-hidden="true" className="flex flex-col">
        <div className="relative flex items-stretch gap-1" style={{ height }}>
          {/* Zero line, under the tallest up bar. */}
          <div className="absolute inset-x-0 border-t border-solid border-[var(--color-border-border)] forced-colors:border-[CanvasText]" style={{ top: upH }} />
          {data.map((d) => (
            <div key={d.label} data-slot="diverging-bar-chart-period" className="flex min-w-0 flex-1 flex-col items-center">
              {/* Upper half: the bar grows up from the line, its value above it. */}
              <div className="flex w-full shrink-0 flex-col items-center justify-end" style={{ height: upH }}>
                {showLabels && <span className="font-body text-body-xs tabular-nums leading-4 text-[var(--color-text-text-subtle)]">{fmt(d.up)}</span>}
                <div
                  data-slot="diverging-bar-chart-up"
                  className="mt-0.5 w-full max-w-8 rounded-t-[var(--size-border-radius-border-radius-sm)] forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
                  style={{ height: d.up * scale, background: upColor }}
                />
              </div>
              {/* Lower half: the bar grows down, its value under it. */}
              <div className="flex w-full shrink-0 flex-col items-center justify-start" style={{ height: downH }}>
                <div
                  data-slot="diverging-bar-chart-down"
                  className="mb-0.5 w-full max-w-8 rounded-b-[var(--size-border-radius-border-radius-sm)] forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none"
                  style={{ height: d.down * scale, background: downColor }}
                />
                {showLabels && <span className="font-body text-body-xs tabular-nums leading-4 text-[var(--color-text-text-subtle)]">{fmt(d.down)}</span>}
              </div>
            </div>
          ))}
        </div>
        {/* Period labels; with many periods every other one. */}
        <div className="mt-2 flex gap-1">
          {data.map((d, i) => (
            <span key={d.label} className="min-w-0 flex-1 truncate text-center font-body text-body-xs text-[var(--color-text-text-subtler)]">
              {data.length > labelLimit && i % 2 === 1 ? '' : d.label}
            </span>
          ))}
        </div>
      </div>
      {/* Legend: colour plus direction. */}
      <div aria-hidden="true" className="flex flex-wrap gap-x-4 gap-y-1 font-body text-body-s text-[var(--color-text-text-subtle)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-t-[2px]" style={{ background: upColor }} />↑ {upName}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-b-[2px]" style={{ background: downColor }} />↓ {downName}
        </span>
      </div>
      {/* sr-only on a wrapper: a <table> ignores the 1px width and would widen the page. */}
      <div className="sr-only">
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{t.divergingBarChart.period}</th>
              <th scope="col">{upName}</th>
              <th scope="col">{downName}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>{fmt(d.up)}</td>
                <td>{fmt(d.down)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
