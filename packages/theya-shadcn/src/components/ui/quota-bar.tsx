'use client';

import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';

export interface QuotaSegment {
  label: string;
  value: number;
  /** A colour variable for the fill, e.g. "var(--color-bg-chart-05)". Defaults to the palette by index. */
  colorVar?: string;
}

export interface QuotaBarProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Up to four parts of one total. */
  segments: QuotaSegment[];
  /** Denominator for the widths. Defaults to the sum; a larger total leaves a free track at the end. */
  total?: number;
  /** Text legend with each label and value. Hide it only where the values are already shown as text nearby. */
  showLegend?: boolean;
  /** How a value reads in the legend and the summary, e.g. (n) => `${n} GB`. */
  formatValue?: (n: number) => string;
}

// Chart series colours, not status tokens: segments are a palette, not meanings.
// Purple is added for this bar only; step 400 keeps 3:1 on the dark surface (1.4.11).
const PALETTE = ['var(--color-bg-chart-01)', 'var(--color-bg-chart-02)', 'var(--color-bg-chart-03)', 'var(--color-purple-purple-400)'];

/** A proportional bar that splits one total into labelled parts, with a text legend. */
export function QuotaBar({ className, segments, total, showLegend = true, formatValue = (n) => String(n), ...props }: QuotaBarProps) {
  const { t } = useTheyaI18n();
  const sum = segments.reduce((acc, s) => acc + s.value, 0);
  const whole = total ?? sum;
  const colorOf = (s: QuotaSegment, i: number) => s.colorVar ?? PALETTE[i % PALETTE.length];
  // What is left of a larger total is said in words, not only by the empty
  // track (1.4.1, 1.4.11): a legend item and part of the bar's name.
  const free = whole > sum ? whole - sum : 0;
  const parts = segments.map((s) => `${s.label} ${formatValue(s.value)}`);
  if (free) parts.push(`${t.usageBar.free} ${formatValue(free)}`, t.usageBar.total(formatValue(whole)));
  const summary = parts.join(', ');

  return (
    <div data-slot="usage-bar" className={cn('flex flex-col gap-3', className)} {...props}>
      {/* The bar is one image named by its text summary; the fills themselves are hidden. */}
      <div role="img" aria-label={t.usageBar.label(summary)} className="flex h-1.5 w-full gap-0.5">
        {segments.map((s, i) => (
          <div
            key={s.label}
            aria-hidden="true"
            className="h-full min-w-1 rounded-full"
            style={{ width: `${whole ? (s.value / whole) * 100 : 0}%`, background: colorOf(s, i) }}
          />
        ))}
        {whole > sum && <div aria-hidden="true" className="h-full min-w-1 flex-1 rounded-full bg-[var(--color-bg-neutral-bg-neutral-subtle)]" />}
      </div>
      {showLegend && (
        <ul data-slot="usage-bar-legend" className="flex flex-wrap gap-x-4 gap-y-2">
          {segments.map((s, i) => (
            <li key={s.label} className="flex min-w-0 items-center gap-2 font-body text-body-s">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[var(--size-border-radius-border-radius-sm)]" style={{ background: colorOf(s, i) }} />
              <span className="min-w-0 truncate text-[var(--color-text-text-subtler)]">{s.label}</span>
              <span className="shrink-0 tabular-nums text-[var(--color-text-text)]">{formatValue(s.value)}</span>
            </li>
          ))}
          {free > 0 && (
            <li className="flex min-w-0 items-center gap-2 font-body text-body-s">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[var(--size-border-radius-border-radius-sm)] border border-[var(--color-border-border-primary)] bg-[var(--color-bg-neutral-bg-neutral-subtle)]" />
              <span className="min-w-0 truncate text-[var(--color-text-text-subtler)]">{t.usageBar.free}</span>
              <span className="shrink-0 tabular-nums text-[var(--color-text-text)]">
                {formatValue(free)}
                <span className="text-[var(--color-text-text-subtler)]"> / {formatValue(whole)}</span>
              </span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
