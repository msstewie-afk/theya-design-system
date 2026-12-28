'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../../../lib/utils';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { RatingStar } from '../../ui/rating';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Separator } from '../../ui/separator';
import { DotSeparator } from '../../ui/dot-separator';
import { formatRating } from './item-card';
import { useTheyaI18n } from '../../../lib/i18n';

export interface Review {
  id: string;
  author: string;
  rating: number;
  /** Formatted date ("Sep 12, 2026"). */
  date: string;
  /** ISO, for "Newest" sorting. */
  isoDate: string;
  title?: string;
  body: string;
  /** How many found it helpful — drives "Most relevant". */
  helpful?: number;
  /** The developer's public answer. */
  reply?: { author: string; body: string; date: string };
}

type ReviewSort = 'relevant' | 'newest' | 'lowest' | 'highest';
const SORT_LABEL: Record<ReviewSort, string> = { relevant: 'Most relevant', newest: 'Newest', lowest: 'Lowest rated', highest: 'Highest rated' };

export interface ReviewsProps {
  reviews: Review[];
  /** Override the computed average/count (e.g. when only a page of reviews is loaded). */
  summary?: { average: number; count: number; distribution: Record<1 | 2 | 3 | 4 | 5, number> };
  pageSize?: number;
  onWriteReview?: () => void;
  /** Overrides the heading style when Reviews is a section of a larger page. */
  headingClassName?: string;
  className?: string;
}

function Stars({ value }: { value: number }) {
  return (
    <span aria-hidden="true" className="inline-flex">
      {[1, 2, 3, 4, 5].map((i) => (
        <RatingStar key={i} fill={Math.max(0, Math.min(1, value - i + 1))} size="sm" />
      ))}
    </span>
  );
}

/**
 * Ratings people can interrogate: the average with its count, the
 * distribution as bars that double as filters (click "1 ★" to read the
 * complaints), sorting that includes "Lowest rated", several reviews
 * before "Show more", and the developer's reply right under the review it
 * answers.
 *
 * Focus: "Show all" moves focus to the review list once it's gone; when the
 * last "Show N more reviews" disappears, focus goes to the first newly
 * shown review.
 */
export function Reviews({ reviews, summary, pageSize = 4, onWriteReview, headingClassName, className }: ReviewsProps) {
  const { locale } = useTheyaI18n();
  const [star, setStar] = useState<number | null>(null);
  const [sort, setSort] = useState<ReviewSort>('relevant');
  const [visible, setVisible] = useState(pageSize);
  const headingId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  // Set by "Show all" / "Show N more": the control and where focus goes if it unmounts.
  const pendingFocus = useRef<{ from: HTMLElement; to: 'list' | number } | null>(null);

  useEffect(() => {
    const p = pendingFocus.current;
    if (!p) return;
    pendingFocus.current = null;
    if (p.from.isConnected) return;
    const list = listRef.current;
    const target = p.to === 'list' ? list : list?.children[p.to];
    (target instanceof HTMLElement ? target : list)?.focus();
  }, [star, visible]);

  const distribution = summary?.distribution ?? ([1, 2, 3, 4, 5] as const).reduce((d, s) => ({ ...d, [s]: reviews.filter((r) => Math.round(r.rating) === s).length }), {} as Record<1 | 2 | 3 | 4 | 5, number>);
  const count = summary?.count ?? reviews.length;
  const average = summary?.average ?? (reviews.reduce((s, r) => s + r.rating, 0) / Math.max(reviews.length, 1));
  const maxBar = Math.max(...Object.values(distribution), 1);

  const list = reviews
    .filter((r) => star === null || Math.round(r.rating) === star)
    .sort((a, b) =>
      sort === 'newest' ? b.isoDate.localeCompare(a.isoDate) : sort === 'lowest' ? a.rating - b.rating : sort === 'highest' ? b.rating - a.rating : (b.helpful ?? 0) - (a.helpful ?? 0),
    );

  return (
    <section data-slot="reviews" aria-labelledby={headingId} className={cn('flex flex-col gap-5 sm:gap-6', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={headingId} className={headingClassName ?? 'font-body text-body-l font-semibold text-[var(--color-text-text)]'}>
          Reviews
        </h2>
        {onWriteReview && (
          <Button appearance="outlined" tone="secondary" onClick={onWriteReview}>
            Write a review
          </Button>
        )}
      </div>

      <div className="grid gap-6 @container sm:grid-cols-[12rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-1">
          <p className="font-body text-heading-l font-semibold tabular-nums text-[var(--color-text-text)]">{formatRating(average, locale)}</p>
          <Stars value={average} />
          <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">{`${new Intl.NumberFormat(locale).format(count)} ${count === 1 ? 'review' : 'reviews'}`}</p>
        </div>
        {/* Each bar is a filter button. */}
        <div role="group" aria-label="Filter by rating" className="flex flex-col gap-2">
          {([5, 4, 3, 2, 1] as const).map((s) => {
            const n = distribution[s];
            const active = star === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setStar(active ? null : s);
                  setVisible(pageSize);
                }}
                className={cn(
                  'grid cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)_3rem] items-center gap-3 rounded-[var(--size-border-radius-border-radius-md)] px-2 py-0.5 text-start outline-none',
                  'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] focus-visible:focus-ring',
                  active && 'bg-[var(--color-bg-primary-bg-primary-subtle)]',
                )}
              >
                <span className="font-body text-body-s tabular-nums text-[var(--color-text-text)]">
                  {s} <span aria-hidden="true">★</span>
                  <span className="sr-only">{s === 1 ? ' star' : ' stars'}</span>
                </span>
                <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-[var(--color-bg-neutral-bg-neutral-subtle)]">
                  <span className="block h-full rounded-full bg-[var(--color-icon-icon-rating)]" style={{ width: `${(n / maxBar) * 100}%` }} />
                </span>
                <span className="text-end font-body text-body-s tabular-nums text-[var(--color-text-text-subtle)]">
                  {new Intl.NumberFormat(locale).format(n)}
                  <span className="sr-only">{n === 1 ? ' review' : ' reviews'}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">
          {/* Only the count is live; "Show all" sits outside so its label isn't read with it. */}
          <span aria-live="polite" aria-atomic="true">
            {star ? (
              <>
                {`${list.length} ${list.length === 1 ? 'review' : 'reviews'} with ${star} `}
                <span aria-hidden="true">★</span>
                <span className="sr-only">{star === 1 ? 'star' : 'stars'}</span>
              </>
            ) : (
              `${list.length} ${list.length === 1 ? 'review' : 'reviews'}`
            )}
          </span>
          {star && (
            <Button
              appearance="ghost"
              tone="secondary"
              size="sm"
              onClick={(e) => {
                pendingFocus.current = { from: e.currentTarget, to: 'list' };
                setStar(null);
              }}
              className="ms-2"
            >
              Show all
            </Button>
          )}
        </p>
        {/* A visible label beside the sort, not only its value (WCAG 3.3.2). */}
        <div className="flex items-center gap-2">
          <Label htmlFor={`${headingId}-sort`} className="font-body text-body-m text-[var(--color-text-text-subtle)] whitespace-nowrap">
            Sort by
          </Label>
          <Select value={sort} onValueChange={(v) => setSort(v as ReviewSort)}>
            <SelectTrigger id={`${headingId}-sort`} widthSize="md">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(SORT_LABEL) as ReviewSort[]).map((k) => (
                <SelectItem key={k} value={k}>
                  {SORT_LABEL[k]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* tabIndex -1 on the list and its items: focus targets after "Show all" /
          the last "Show more" (programmatic only, so no ring). */}
      <ul ref={listRef} tabIndex={-1} className="flex flex-col outline-none">
        {list.slice(0, visible).map((r, i) => (
          <li key={r.id} tabIndex={-1} className={cn('flex flex-col gap-2 py-5 outline-none', i > 0 && 'border-t border-solid border-[var(--color-border-border-subtler)]')}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Stars value={r.rating} />
              <span className="sr-only">{`${r.rating} out of 5 stars`}</span>
              {r.title && <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{r.title}</span>}
            </div>
            <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">
              {r.author}
              <DotSeparator />
              {r.date}
            </p>
            <p className="font-body text-body-m text-[var(--color-text-text)]">{r.body}</p>
            {r.reply && (
              <div className="mt-2 flex flex-col gap-1 border-s-2 border-solid border-[var(--color-border-border)] ps-4">
                <p className="flex items-center gap-2 font-body text-body-s font-medium text-[var(--color-text-text)]">
                  {r.reply.author}
                  <Badge tone="info">Developer</Badge>
                  <span className="font-normal text-[var(--color-text-text-subtler)]">{r.reply.date}</span>
                </p>
                <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">{r.reply.body}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
      {visible < list.length && (
        <Button
          appearance="outlined"
          tone="secondary"
          className="self-center"
          onClick={(e) => {
            pendingFocus.current = { from: e.currentTarget, to: visible };
            setVisible((v) => v + pageSize);
          }}
        >
          {`Show ${Math.min(pageSize, list.length - visible)} more reviews`}
        </Button>
      )}
    </section>
  );
}
