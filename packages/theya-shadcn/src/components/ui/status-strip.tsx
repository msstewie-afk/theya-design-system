'use client';

import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * A run timeline: N equal cells, each one period or run — automation runs,
 * uptime by hour (issue #173).
 *
 * - ok: a quiet neutral cell; failed: a danger-filled cell with its count in
 *   it (the count, not colour alone, says it failed — 1.4.1; the fill is 3:1+
 *   against the page and against ok cells — 1.4.11); none: an outlined empty
 *   cell (no run).
 * - It is a list: each cell is an item read as "09:00, 3 failed", so the
 *   strip works without seeing it. The first and last labels sit under the
 *   strip.
 * - Cells are at least 16px wide (a two-digit count fits); a longer strip
 *   scrolls sideways in its own box.
 */
export type StatusStripState = 'ok' | 'failed' | 'none';

export interface StatusStripCell {
  /** The period or run ("09:00", "Run 41"). */
  label: string;
  status: StatusStripState;
  /** Failures in this cell; shown in failed cells. Default 1. */
  count?: number;
}

export interface StatusStripProps {
  cells: StatusStripCell[];
  /** What the strip is ("Backups, last 24 hours"). */
  ariaLabel: string;
  /** Cell height. Default 28. */
  height?: number;
  /** First and last labels under the strip. Default true. */
  showRange?: boolean;
  className?: string;
}

export function StatusStrip({ cells, ariaLabel, height = 28, showRange = true, className }: StatusStripProps) {
  const { t, locale } = useTheyaI18n();
  const nf = new Intl.NumberFormat(locale);
  const failed = cells.filter((c) => c.status === 'failed').length;
  const stateText = (c: StatusStripCell) => (c.status === 'failed' ? t.statusStrip.failed(c.count ?? 1) : c.status === 'ok' ? t.statusStrip.ok : t.statusStrip.none);

  return (
    <div data-slot="status-strip" className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      {/* Scrolls sideways when the cells don't fit; focusable so the keyboard can scroll it too (like Table's container). */}
      <div tabIndex={0} role="region" aria-label={ariaLabel} className="overflow-x-auto rounded-[var(--size-border-radius-border-radius-sm)] outline-none focus-visible:focus-ring">
        <ol aria-label={`${ariaLabel}. ${t.statusStrip.summary(failed, cells.length)}`} className="m-0 flex min-w-max list-none gap-0.5 p-0 sm:min-w-0">
          {cells.map((c, i) => (
            <li
              key={`${c.label}-${i}`}
              data-status={c.status}
              className={cn(
                'relative flex min-w-4 flex-1 items-center justify-center rounded-[var(--size-border-radius-border-radius-sm)] font-body text-body-xs font-semibold tabular-nums',
                c.status === 'ok' && 'bg-[var(--color-bg-neutral-bg-neutral-subtle)] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]',
                c.status === 'failed' &&
                  'bg-[var(--color-bg-danger-bg-danger)] text-[var(--color-text-text-on-danger)] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none',
                c.status === 'none' && 'border border-dashed border-[var(--color-border-border)]',
              )}
              style={{ height }}
            >
              <span className="sr-only">
                {c.label}, {stateText(c)}
              </span>
              {c.status === 'failed' && <span aria-hidden="true">{nf.format(c.count ?? 1)}</span>}
            </li>
          ))}
        </ol>
      </div>
      {showRange && cells.length > 1 && (
        <div aria-hidden="true" className="flex justify-between font-body text-body-xs text-[var(--color-text-text-subtler)]">
          <span>{cells[0].label}</span>
          <span>{cells[cells.length - 1].label}</span>
        </div>
      )}
    </div>
  );
}
