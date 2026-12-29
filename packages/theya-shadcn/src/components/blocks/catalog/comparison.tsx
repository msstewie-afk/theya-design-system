'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Minus, NavArrowLeft, Xmark } from 'iconoir-react';
import { cn } from '../../../lib/utils';
import { announce } from '../../../lib/announce';
import { useScrollPadding } from '../../../lib/scroll-padding';
import { Button } from '../../ui/button';
import { Switch } from '../../ui/switch';
import { ItemCard, formatInstalls, formatItemPrice, formatRating } from './item-card';
import { ItemIcon } from './item-icon';
import type { CatalogItem } from './types';
import { countNoun, useTheyaI18n, type TheyaMessages } from '../../../lib/i18n';

/** Selection state for "Compare": an ordered list of ids, capped at `max`. */
export function useCompareSelection(max = 4, initial: string[] = []) {
  const [ids, setIds] = useState<string[]>(initial.slice(0, max));
  const toggle = useCallback((id: string, on: boolean) => setIds((cur) => (on ? (cur.includes(id) || cur.length >= max ? cur : [...cur, id]) : cur.filter((x) => x !== id))), [max]);
  const remove = useCallback((id: string) => setIds((cur) => cur.filter((x) => x !== id)), []);
  const clear = useCallback(() => setIds([]), []);
  return { ids, toggle, remove, clear, full: ids.length >= max, max };
}

export interface CompareBarProps {
  /** Selected items, in the order they were picked. */
  items: CatalogItem[];
  max?: number;
  onRemove: (id: string) => void;
  onClear: () => void;
  onCompare: () => void;
  className?: string;
}

/**
 * The tray that collects picks while browsing. It stays in view (sticky to
 * the bottom of the scroll area), shows what is in it with a way to take
 * each one out, leaves the empty slots visible so the limit is obvious, and
 * says what is missing instead of silently disabling "Compare".
 *
 * Focus: removing a pick moves focus to the next pick's remove button (or
 * the previous one when it was the last). When the tray empties (last
 * remove or "Clear") it unmounts, so the parent has to place focus —
 * CompareFlow moves it to the results list.
 */
export function CompareBar({ items, max = 4, onRemove, onClear, onCompare, className }: CompareBarProps) {
  const T = useTheyaI18n().t.catalog;
  const hintId = useId();
  const rootRef = useRef<HTMLElement>(null);
  // The tray sticks to the bottom over the grid: reserve its height so a
  // Tab-focused card stops above it (WCAG 2.4.11).
  useScrollPadding(rootRef, 'bottom', items.length > 0);
  // Slot index of the pick just removed; focus lands there once the list re-renders.
  const removedAt = useRef<number | null>(null);
  useEffect(() => {
    const i = removedAt.current;
    if (i === null) return;
    removedAt.current = null;
    const buttons = rootRef.current?.querySelectorAll<HTMLElement>('[data-compare-remove]');
    // None left: the tray has unmounted and the parent places focus.
    if (buttons?.length) buttons[Math.min(i, buttons.length - 1)].focus();
  }, [items]);
  // The count is announced on every change, the first item included: the
  // tray mounts with it, and a region that mounts filled isn't read (4.1.3).
  const lastCount = useRef(items.length);
  useEffect(() => {
    // 700 ms, as in DataGridToolbar: the count follows a checkbox toggle, and VoiceOver in Safari
    // drops a polite message that arrives while it is still reading "ticked, <name>, checkbox".
    if (items.length && items.length !== lastCount.current) announce(T.comparison.selected(items.length, max), 'polite', { delay: 700 });
    lastCount.current = items.length;
  }, [items.length, max, T]);
  const ready = items.length >= 2;
  const hint = !ready ? T.comparison.pickTwo : items.length >= max ? T.comparison.full(max) : T.comparison.canAdd(max);
  if (!items.length) return null;
  return (
    <section data-slot="compare-bar"
      ref={rootRef}
      aria-label={T.comparison.label}
      className={cn(
        'sticky bottom-4 z-10 flex flex-col gap-3 rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] p-3 shadow-elevation-md',
        className,
      )}
    >
      {/* One pick per row on phones: two columns broke names mid-word ("essential/s"). */}
      <ul className="grid min-w-0 flex-1 grid-cols-1 gap-2 @sm:grid-cols-2 @3xl:grid-cols-4">
        {Array.from({ length: max }, (_, i) => {
          const item = items[i];
          if (!item)
            return (
              <li key={`empty-${i}`} aria-hidden="true" className="hidden h-10 items-center justify-center rounded-[var(--size-border-radius-border-radius-lg)] border border-dashed border-[var(--color-border-border)] font-body text-body-s text-[var(--color-text-text-subtler)] @3xl:flex">
                {T.comparison.emptySlot}
              </li>
            );
          return (
            <li key={item.id} className="flex h-10 min-w-0 items-center gap-2 rounded-[var(--size-border-radius-border-radius-xl)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] ps-1 pe-0.5">
              <ItemIcon icon={item.icon} size="sm" />
              <span className="min-w-0 flex-1 break-words font-body text-body-s font-medium text-[var(--color-text-text)]">{item.name}</span>
              <Button
                data-compare-remove=""
                appearance="ghost"
                tone="secondary"
                size="sm"
                iconOnly
                leftIcon={<Xmark />}
                aria-label={T.comparison.remove(item.name)}
                onClick={() => {
                  removedAt.current = i;
                  onRemove(item.id);
                }}
              />
            </li>
          );
        })}
      </ul>
      {/* Two rows at every width: the picks get the full width (in one row
          with the actions, four picks squeezed to a letter per line). */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <p id={hintId} className="me-auto font-body text-body-s text-[var(--color-text-text-subtle)]">
          {hint}
        </p>
        <Button appearance="ghost" tone="secondary" size="md" onClick={onClear}>
          {T.comparison.clear}
        </Button>
        {/* softDisabled, not disabled: it stays focusable and the hint tells why. */}
        <Button data-compare-button="" appearance="filled" tone="primary" size="md" softDisabled={!ready} aria-describedby={hintId} onClick={onCompare}>
          {T.comparison.open(items.length)}
        </Button>
      </div>
    </section>
  );
}

interface CompareRow {
  id: string;
  label: string;
  /** Plain value per item, used for "is it different?" */
  key: (item: CatalogItem) => string;
  render: (item: CatalogItem) => React.ReactNode;
  group?: string;
}

function usageLabel(items: CatalogItem[], fallback: string): string {
  const noun = items[0]?.usageNoun ?? fallback;
  return noun.charAt(0).toUpperCase() + noun.slice(1);
}

function buildRows(items: CatalogItem[], locale: string, T: TheyaMessages['catalog']): CompareRow[] {
  const label = T.comparison.rows;
  const dateFmt = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  const platforms = [...new Set(items.flatMap((i) => i.compatibility))].sort();
  return [
    { id: 'price', label: label.price, key: (i) => String(i.price), render: (i) => formatItemPrice(i.price, locale, T) },
    { id: 'rating', label: label.rating, key: (i) => String(i.rating), render: (i) => T.comparison.ratingOf(formatRating(i.rating, locale), T.reviews(i.reviewCount, new Intl.NumberFormat(locale).format(i.reviewCount))) },
    // The row is named after what the items count ("Subscribers"), from the first item.
    { id: 'installs', label: usageLabel(items, T.installs), key: (i) => String(i.installs), render: (i) => formatInstalls(i.installs, locale) },
    { id: 'category', label: label.category, key: (i) => i.category, render: (i) => i.category },
    { id: 'vendor', label: label.vendor, key: (i) => i.vendor, render: (i) => i.vendor },
    { id: 'added', label: label.added, key: (i) => i.added, render: (i) => dateFmt.format(new Date(i.added)) },
    ...platforms.map<CompareRow>((p) => ({
      id: `works-${p}`,
      label: p,
      group: T.worksWith,
      key: (i) => String(i.compatibility.includes(p)),
      render: (i) => <Supported on={i.compatibility.includes(p)} />,
    })),
  ];
}

function Supported({ on }: { on: boolean }) {
  const { t } = useTheyaI18n();
  return on ? (
    <span className="inline-flex text-[var(--color-icon-icon-success)]">
      <Check className="size-5" aria-hidden="true" />
      <span className="sr-only">{t.catalog.comparison.yes}</span>
    </span>
  ) : (
    // icon-subtle, not -subtler: the dash is the only visible "No" (3:1, WCAG 1.4.11).
    <span className="inline-flex text-[var(--color-icon-icon-subtle)]">
      <Minus className="size-5" aria-hidden="true" />
      <span className="sr-only">{t.catalog.comparison.no}</span>
    </span>
  );
}

export interface ComparisonTableProps {
  items: CatalogItem[];
  getHref?: (item: CatalogItem) => string;
  onRemove?: (id: string) => void;
  className?: string;
}

/**
 * Items side by side, one column each, attributes as rows in the same order
 * as on the cards. Rows where the items differ are emphasised and "Only
 * differences" hides the rest. The attribute column stays pinned while the
 * columns scroll sideways on narrow screens.
 *
 * Focus: removing a column moves focus to the next column's remove button
 * (or the previous one when it was the last); with no columns left it goes
 * to the table's scroll region.
 */
export function ComparisonTable({ items, getHref, onRemove, className }: ComparisonTableProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const diffId = useId();
  const regionRef = useRef<HTMLDivElement>(null);
  // Column index of the item just removed; focus lands there once the table re-renders.
  const removedAt = useRef<number | null>(null);
  useEffect(() => {
    const i = removedAt.current;
    if (i === null) return;
    removedAt.current = null;
    const region = regionRef.current;
    const buttons = region?.querySelectorAll<HTMLElement>('[data-compare-remove]');
    if (buttons?.length) buttons[Math.min(i, buttons.length - 1)].focus();
    else region?.focus();
  }, [items]);
  const { t, locale } = useTheyaI18n();
  const T = t.catalog;
  const rows = useMemo(() => buildRows(items, locale, T), [items, locale, T]);
  const differs = (r: CompareRow) => new Set(items.map(r.key)).size > 1;
  const shown = rows.filter((r) => !onlyDifferences || differs(r));
  const firstGroupRow = shown.find((r) => r.group)?.id;

  return (
    <div data-slot="comparison-table" className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-center justify-end gap-2">
        <Switch id={diffId} checked={onlyDifferences} onCheckedChange={setOnlyDifferences} />
        <label htmlFor={diffId} className="cursor-pointer font-body text-body-m text-[var(--color-text-text)]">
          {T.comparison.onlyDifferences}
        </label>
      </div>
      {/* Focusable scroll region (keyboard users can scroll it); the ring sits on its frame. */}
      <div ref={regionRef} role="region" aria-label={T.comparison.table} tabIndex={0} className="relative overflow-x-auto rounded-[var(--size-border-radius-border-radius-lg)] outline-none focus-visible:focus-ring">
        <table className="w-full table-fixed border-collapse font-body" style={{ minWidth: `${10 + items.length * 13}rem` }}>
          <caption className="sr-only">{T.comparison.caption(items.map((i) => i.name).join(', '))}</caption>
          <colgroup>
            <col className="w-40" />
            {items.map((i) => (
              <col key={i.id} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <td className="sticky start-0 z-[1] bg-[var(--color-bg-surface-bg-surface-base)] p-0" />
              {items.map((item, i) => (
                <th key={item.id} scope="col" className="px-4 pb-4 text-start align-top font-normal">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <ItemIcon icon={item.icon} />
                      {onRemove && (
                        <Button
                          data-compare-remove=""
                          appearance="ghost"
                          tone="secondary"
                          size="sm"
                          iconOnly
                          leftIcon={<Xmark />}
                          aria-label={T.comparison.remove(item.name)}
                          onClick={() => {
                            removedAt.current = i;
                            onRemove(item.id);
                          }}
                        />
                      )}
                    </div>
                    <div>
                      <a
                        href={getHref?.(item) ?? '#'}
                        className="rounded-[var(--size-border-radius-border-radius-sm)] text-body-l font-semibold text-[var(--color-text-text)] underline-offset-4 outline-none hover:text-[var(--color-text-text-link)] hover:underline focus-visible:focus-ring"
                      >
                        {item.name}
                      </a>
                      <p className="text-body-s text-[var(--color-text-text-subtler)]">{item.vendor}</p>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const different = differs(r);
              return (
                <tr key={r.id}>
                  <th scope="row" className="sticky start-0 z-[1] border-t border-solid border-[var(--color-border-border-subtler)] bg-[var(--color-bg-surface-bg-surface-base)] py-3 pe-4 text-start align-top font-normal">
                    {r.id === firstGroupRow && <span className="mb-1 block text-body-s font-medium text-[var(--color-text-text-subtle)]">{r.group}</span>}
                    <span className="text-body-m text-[var(--color-text-text)]">
                      {r.group && <span className="sr-only">{`${r.group}: `}</span>}
                      {r.label}
                    </span>
                  </th>
                  {items.map((item) => (
                    <td
                      key={item.id}
                      className={cn(
                        'border-t border-solid border-[var(--color-border-border-subtler)] px-4 py-3 text-body-m tabular-nums',
                        r.id === firstGroupRow ? 'align-bottom' : 'align-top',
                        different ? 'font-medium text-[var(--color-text-text)]' : 'text-[var(--color-text-text-subtle)]',
                      )}
                    >
                      {r.render(item)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Always mounted, so turning on "Only differences" with nothing left to show is announced. */}
      <p aria-live="polite" className="font-body text-body-m text-[var(--color-text-text-subtle)] empty:hidden">
        {onlyDifferences && shown.length === 0 ? T.comparison.allMatch : ''}
      </p>
    </div>
  );
}

export interface CompareFlowProps {
  items: CatalogItem[];
  max?: number;
  /** Ids picked from the start (demos). */
  initialSelection?: string[];
  getHref?: (item: CatalogItem) => string;
  className?: string;
}

/**
 * The whole compare loop: tick "Compare" on cards, the tray collects them,
 * "Compare (n)" opens the side-by-side table, "Back to results" returns
 * with the picks intact. Focus moves to the table heading and back to the
 * Compare button so keyboard and screen-reader users don't lose their place;
 * when the tray empties, focus moves to the results list.
 */
export function CompareFlow({ items, max = 4, initialSelection, getHref, className }: CompareFlowProps) {
  const { t, locale } = useTheyaI18n();
  const T = t.catalog;
  const sel = useCompareSelection(max, initialSelection);
  const [view, setView] = useState<'browse' | 'compare'>('browse');
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returning = useRef(false);
  const listRef = useRef<HTMLUListElement>(null);
  // Set when the tray is about to empty from inside it (last remove, Clear):
  // the tray unmounts with the focused button, so focus goes to the results.
  const trayEmptying = useRef(false);
  const selected = sel.ids.map((id) => items.find((i) => i.id === id)).filter((i): i is CatalogItem => !!i);

  useEffect(() => {
    if (view === 'compare') headingRef.current?.focus();
    else if (returning.current) {
      returning.current = false;
      rootRef.current?.querySelector<HTMLElement>('[data-compare-button]')?.focus();
    }
  }, [view]);

  // Fewer than two left in the table: nothing to compare, go back.
  useEffect(() => {
    if (view === 'compare' && selected.length < 2) {
      returning.current = true;
      setView('browse');
    }
  }, [view, selected.length]);

  useEffect(() => {
    if (!trayEmptying.current || selected.length) return;
    trayEmptying.current = false;
    // preventScroll: the tray sat right over the list, so the list is
    // already in view; don't jump the page to its top.
    listRef.current?.focus({ preventScroll: true });
  }, [selected.length]);

  const removeFromTray = (id: string) => {
    if (selected.length === 1 && selected[0].id === id) trayEmptying.current = true;
    sel.remove(id);
  };
  const clearTray = () => {
    trayEmptying.current = true;
    sel.clear();
  };

  return (
    <div data-slot="compare-flow" ref={rootRef} className={cn('@container flex w-full flex-col gap-5', className)}>
      {view === 'browse' ? (
        <>
          {/* tabIndex -1: focus target when the tray empties (no ring, it's programmatic only). */}
          <ul ref={listRef} tabIndex={-1} className="grid gap-4 outline-none @xl:grid-cols-2 @4xl:grid-cols-3">
            {items.map((item) => {
              const checked = sel.ids.includes(item.id);
              return (
                <li key={item.id}>
                  <ItemCard item={item} href={getHref?.(item)} compare={{ checked, disabled: !checked && sel.full, onChange: (on) => sel.toggle(item.id, on) }} />
                </li>
              );
            })}
          </ul>
          <CompareBar items={selected} max={max} onRemove={removeFromTray} onClear={clearTray} onCompare={() => setView('compare')} />
        </>
      ) : (
        <>
          <div className="flex flex-col items-start gap-3">
            <Button
              appearance="ghost"
              tone="secondary"
              size="md"
              leftIcon={<NavArrowLeft className="rtl:-scale-x-100" />}
              onClick={() => {
                returning.current = true;
                setView('browse');
              }}
            >
              {T.comparison.back}
            </Button>
            <h2 ref={headingRef} tabIndex={-1} className="rounded-[var(--size-border-radius-border-radius-sm)] font-body text-heading-s font-semibold text-[var(--color-text-text)] outline-none">
              {T.comparison.caption(countNoun(T.noun, selected.length, locale))}
            </h2>
          </div>
          <ComparisonTable items={selected} getHref={getHref} onRemove={sel.remove} />
        </>
      )}
    </div>
  );
}
