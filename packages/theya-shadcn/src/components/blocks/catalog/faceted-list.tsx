'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { FilterList, List, ViewGrid, Xmark } from 'iconoir-react';
import { cn } from '../../../lib/utils';
import { announce } from '../../../lib/announce';
import { Button } from '../../ui/button';
import { Checkbox } from '../../ui/checkbox';
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerBody } from '../../ui/drawer';
import { EmptyState } from '../../ui/empty-state';
import { Radio, RadioGroup } from '../../ui/radio';
import { RangeField } from '../../ui/range-field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Separator } from '../../ui/separator';
import { TextField } from '../../ui/text-field';
import { ToggleGroup, ToggleGroupItem } from '../../ui/toggle-group';
import { ItemCard } from './item-card';
import type { CatalogItem } from './types';

type ListFacet = 'category' | 'vendor' | 'compatibility';
type SortKey = 'relevance' | 'rating' | 'installs' | 'price-asc' | 'newest';

const SORT_LABEL: Record<SortKey, string> = {
  relevance: 'Most relevant',
  rating: 'Highest rated',
  installs: 'Most popular',
  'price-asc': 'Price: low to high',
  newest: 'Newest',
};

const FACET_LABEL: Record<ListFacet, string> = { category: 'Category', vendor: 'Vendor', compatibility: 'Works with' };
/** Values shown before "Show N more". */
const TRUNCATE_AT = 5;
/** Facet group headings: the caps label style of table headers, so they don't blend with the options. */
const FACET_HEADING = 'mb-3 p-0 font-heading text-heading-2xs uppercase tracking-[0.07em] text-[var(--color-text-text-subtler)]';

interface Filters {
  category: string[];
  vendor: string[];
  compatibility: string[];
  pricing: ('free' | 'paid')[];
  priceRange: [number, number] | null;
  minRating: number;
}

const EMPTY: Filters = { category: [], vendor: [], compatibility: [], pricing: [], priceRange: null, minRating: 0 };

/**
 * Where focus goes after the next render if the control just used (`from`)
 * has unmounted: a chip by index, the section heading, or a result by index.
 */
type PendingFocus = { from: HTMLElement; to: { chip: number } | { heading: true } | { result: number } };

export interface FacetedListProps {
  items: CatalogItem[];
  /** Noun for the count; defaults to { one: 'product', many: 'products' }. */
  noun?: { one: string; many: string };
  /** Items per "Show more". */
  pageSize?: number;
  getHref?: (item: CatalogItem) => string;
  className?: string;
}

function valuesOf(item: CatalogItem, facet: ListFacet): string[] {
  return facet === 'compatibility' ? item.compatibility : [item[facet]];
}

/** Every filter except `skip`: the base for a facet's own option counts. */
function matches(item: CatalogItem, f: Filters, skip?: keyof Filters): boolean {
  for (const facet of ['category', 'vendor', 'compatibility'] as const) {
    if (facet === skip || !f[facet].length) continue;
    if (!valuesOf(item, facet).some((v) => f[facet].includes(v))) return false;
  }
  if (skip !== 'pricing' && f.pricing.length && !f.pricing.includes(item.price === 0 ? 'free' : 'paid')) return false;
  if (skip !== 'priceRange' && f.priceRange && (item.price < f.priceRange[0] || item.price > f.priceRange[1])) return false;
  if (skip !== 'minRating' && f.minRating && item.rating < f.minRating) return false;
  return true;
}

/**
 * A browsable, filterable list. Filters apply as you pick them (no Apply
 * button), every value shows how many results it leads to, values within a
 * facet combine with OR, long facets are truncated with a search, numeric
 * ranges can be typed as well as dragged, and the applied filters sit
 * above the results as removable chips. Results load in pages with "Show
 * more" and a count — no endless scroll. Under ~900px of its own width the
 * filters move into a drawer with a sticky "Show N results".
 *
 * Focus: removing a chip moves focus to the next chip (or the previous one);
 * with no chips left ("Clear all", the empty state's "Clear all filters" or
 * the last chip) it goes to the section heading. When the last "Show N
 * more" disappears, focus moves to the first newly shown result.
 */
export function FacetedList({ items, noun = { one: 'product', many: 'products' }, pageSize = 9, getHref, className }: FacetedListProps) {
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [sort, setSort] = useState<SortKey>('relevance');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [visible, setVisible] = useState(pageSize);
  const headingId = useId();
  const sortId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pendingFocus = useRef<PendingFocus | null>(null);

  // After the render that follows a chip/clear/"Show more" click: if that
  // control unmounted, focus would fall to <body> — move it on instead.
  useEffect(() => {
    const p = pendingFocus.current;
    if (!p) return;
    pendingFocus.current = null;
    if (p.from.isConnected) return;
    const { to } = p;
    let target: HTMLElement | null | undefined;
    if ('chip' in to) {
      const chips = chipsRef.current?.querySelectorAll<HTMLElement>('[data-filter-chip]');
      if (chips?.length) target = chips[Math.min(to.chip, chips.length - 1)];
    } else if ('result' in to) {
      // The result's own link (the card's stretched link).
      target = listRef.current?.children[to.result]?.querySelector<HTMLElement>('a[href], button');
    }
    (target ?? headingRef.current)?.focus();
  }, [filters, visible]);

  const maxPrice = Math.max(...items.map((i) => i.price), 1);
  const results = useMemo(() => {
    const filtered = items.filter((i) => matches(i, filters));
    const sorted = [...filtered];
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sort === 'installs') sorted.sort((a, b) => b.installs - a.installs);
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'newest') sorted.sort((a, b) => b.added.localeCompare(a.added));
    return sorted;
  }, [items, filters, sort]);
  // The result count is announced on change. Its own line can't be a live
  // region: while the Filters drawer is open, the drawer hides the rest of
  // the page from assistive tech (WCAG 4.1.3); announce() speaks from inside it.
  const lastResults = useRef(results.length);
  useEffect(() => {
    // 700 ms: the count follows a facet checkbox toggle (see Comparison / DataGridToolbar).
    if (results.length !== lastResults.current) announce(`${results.length} ${results.length === 1 ? noun.one : noun.many}`, 'polite', { delay: 700 });
    lastResults.current = results.length;
  }, [results.length, noun]);

  const update = (next: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...next }));
    setVisible(pageSize);
  };
  const toggle = (facet: ListFacet | 'pricing', value: string) => {
    const list = filters[facet] as string[];
    update({ [facet]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] } as Partial<Filters>);
  };

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...(['category', 'vendor', 'compatibility'] as const).flatMap((facet) => filters[facet].map((v) => ({ key: `${facet}-${v}`, label: v, remove: () => toggle(facet, v) }))),
    ...filters.pricing.map((v) => ({ key: `pricing-${v}`, label: v === 'free' ? 'Free' : 'Paid', remove: () => toggle('pricing', v) })),
    ...(filters.priceRange ? [{ key: 'range', label: `$${filters.priceRange[0]}–$${filters.priceRange[1]} / mo`, remove: () => update({ priceRange: null }) }] : []),
    ...(filters.minRating ? [{ key: 'rating', label: `${filters.minRating}★ & up`, remove: () => update({ minRating: 0 }) }] : []),
  ];
  const clearAll = (e: React.MouseEvent<HTMLElement>) => {
    pendingFocus.current = { from: e.currentTarget, to: { heading: true } };
    update(EMPTY);
  };

  const panel = (
    <FilterPanel items={items} filters={filters} toggle={toggle} update={update} maxPrice={maxPrice} />
  );

  return (
    <section data-slot="faceted-list" aria-labelledby={headingId} className={cn('@container relative w-full', className)}>
      {/* tabIndex -1: focus target when the chips or the empty state go away.
          Hidden until it has focus; then it shows as a small label over the
          top of the section (like a skip link), so a keyboard user can see
          where focus went (WCAG 2.4.7) and nothing below shifts. */}
      <h2
        ref={headingRef}
        id={headingId}
        tabIndex={-1}
        className="sr-only outline-none focus-visible:not-sr-only focus-visible:absolute focus-visible:start-0 focus-visible:top-0 focus-visible:z-10 focus-visible:rounded-[var(--size-border-radius-border-radius-md)] focus-visible:bg-[var(--color-bg-surface-bg-surface)] focus-visible:px-2 focus-visible:py-1 focus-visible:font-body focus-visible:text-body-m focus-visible:font-medium focus-visible:text-[var(--color-text-text)] focus-visible:focus-ring"
      >
        {`${noun.many[0].toUpperCase()}${noun.many.slice(1)}`}
      </h2>
      <div className="flex gap-8">
        <section aria-label="Filters" className="hidden w-64 shrink-0 @4xl:block">
          {panel}
        </section>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">
              <span className="font-semibold tabular-nums text-[var(--color-text-text)]">{results.length}</span> {results.length === 1 ? noun.one : noun.many}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Drawer direction="end">
                <DrawerTrigger asChild>
                  <Button appearance="outlined" tone="secondary" size="md" leftIcon={<FilterList />} className="@4xl:hidden">
                    {chips.length ? `Filters (${chips.length})` : 'Filters'}
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Filters</DrawerTitle>
                    <DrawerDescription>Results update as you choose.</DrawerDescription>
                  </DrawerHeader>
                  <DrawerBody>{panel}</DrawerBody>
                  {/* Sticky: always one tap from the results, with the live count. */}
                  <DrawerFooter className="sticky bottom-0 bg-[var(--color-bg-surface-bg-surface)]">
                    <DrawerTrigger asChild>
                      <Button appearance="filled" tone="primary" size="xl" fullWidth>
                        {`Show ${results.length} ${results.length === 1 ? noun.one : noun.many}`}
                      </Button>
                    </DrawerTrigger>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
              {/* A visible "Sort by" before the select (WCAG 3.3.2; Мария, 2026-11-29, option A). */}
              <div className="flex items-center gap-2">
                <label htmlFor={sortId} className="font-body text-body-m text-[var(--color-text-text-subtle)]">
                  Sort by
                </label>
                <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                  <SelectTrigger id={sortId} widthSize="md">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(SORT_LABEL) as SortKey[]).map((k) => (
                      <SelectItem key={k} value={k}>
                        {SORT_LABEL[k]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <ToggleGroup type="single" appearance="outlined" value={layout} onValueChange={(v) => v && setLayout(v as 'grid' | 'list')} aria-label="Layout">
                <ToggleGroupItem value="grid" aria-label="Grid">
                  <ViewGrid />
                </ToggleGroupItem>
                <ToggleGroupItem value="list" aria-label="List">
                  <List />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>

          {chips.length > 0 && (
            <div ref={chipsRef} className="flex flex-wrap items-center gap-2" aria-label="Applied filters" role="group">
              {chips.map((c, i) => (
                <Button
                  key={c.key}
                  data-filter-chip=""
                  appearance="tonal"
                  tone="secondary"
                  size="sm"
                  rightIcon={<Xmark />}
                  onClick={(e) => {
                    pendingFocus.current = { from: e.currentTarget, to: chips.length > 1 ? { chip: i } : { heading: true } };
                    c.remove();
                  }}
                  aria-label={`Remove filter: ${c.label}`}
                >
                  {c.label}
                </Button>
              ))}
              <Button appearance="ghost" tone="secondary" size="sm" onClick={clearAll}>
                Clear all
              </Button>
            </div>
          )}

          {results.length === 0 ? (
            <EmptyState
              title={`No ${noun.many} match`}
              description="Remove a filter or two to see more."
              action={
                <Button appearance="outlined" tone="secondary" onClick={clearAll}>
                  Clear all filters
                </Button>
              }
            />
          ) : (
            <>
              <ul ref={listRef} className={cn('grid gap-4', layout === 'grid' ? '@xl:grid-cols-2 @5xl:grid-cols-3' : 'grid-cols-1')}>
                {results.slice(0, visible).map((item) => (
                  <li key={item.id}>
                    <ItemCard item={item} layout={layout} href={getHref?.(item)} />
                  </li>
                ))}
              </ul>
              <div className="flex flex-col items-center gap-2 pt-2">
                <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">{`Showing ${Math.min(visible, results.length)} of ${results.length}`}</p>
                {visible < results.length && (
                  <Button
                    appearance="outlined"
                    tone="secondary"
                    onClick={(e) => {
                      pendingFocus.current = { from: e.currentTarget, to: { result: visible } };
                      setVisible((v) => v + pageSize);
                    }}
                  >
                    {`Show ${Math.min(pageSize, results.length - visible)} more`}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function FilterPanel({ items, filters, toggle, update, maxPrice }: { items: CatalogItem[]; filters: Filters; toggle: (facet: ListFacet | 'pricing', value: string) => void; update: (f: Partial<Filters>) => void; maxPrice: number }) {
  const ratingId = useId();
  return (
    <div className="flex flex-col gap-5">
      {(['category', 'vendor', 'compatibility'] as const).map((facet, i) => (
        <div key={facet} className="flex flex-col gap-5">
          {i > 0 && <Separator />}
          <ListFacetGroup facet={facet} items={items} filters={filters} toggle={toggle} />
        </div>
      ))}
      <Separator />
      <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
        <legend className={FACET_HEADING}>Price</legend>
        {(['free', 'paid'] as const).map((p) => {
          const count = items.filter((i) => matches(i, { ...filters, pricing: [p] }, undefined)).length;
          return <FacetOption key={p} label={p === 'free' ? 'Free' : 'Paid'} count={count} checked={filters.pricing.includes(p)} onChange={() => toggle('pricing', p)} />;
        })}
        {/* Local filtering, so the list follows the drag live (onValueChange).
            If filtering moves to a request, switch to onValueCommit. */}
        <RangeField
          label="Price per month"
          min={0}
          max={maxPrice}
          value={filters.priceRange ?? [0, maxPrice]}
          onValueChange={(r) => update({ priceRange: r[0] === 0 && r[1] === maxPrice ? null : r })}
          formatValue={(v) => `$${v}`}
          histogram={priceHistogram(items, filters, maxPrice)}
          heightSize="sm"
          className="mt-1"
        />
      </fieldset>
      <Separator />
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend id={ratingId} className={FACET_HEADING}>
          Rating
        </legend>
        <RadioGroup aria-labelledby={ratingId} value={String(filters.minRating)} onValueChange={(v) => update({ minRating: Number(v) })}>
          {[0, 4.5, 4, 3].map((r) => (
            <Radio key={r} value={String(r)} label={r === 0 ? 'Any rating' : `${r} ★ & up`} />
          ))}
        </RadioGroup>
      </fieldset>
    </div>
  );
}

function ListFacetGroup({ facet, items, filters, toggle }: { facet: ListFacet; items: CatalogItem[]; filters: Filters; toggle: (facet: ListFacet, value: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  // Values ticked while this group has focus stay in place until focus
  // leaves the group: unticking one past the first TRUNCATE_AT would
  // otherwise hide it and drop focus to the page (WCAG 2.4.3).
  const [pinned, setPinned] = useState<string[]>([]);
  const searchId = useId();
  const base = items.filter((i) => matches(i, filters, facet));
  // Options sorted by how many results they lead to (most useful first),
  // selected ones always kept visible.
  const options = [...new Set(items.flatMap((i) => valuesOf(i, facet)))]
    .map((value) => ({ value, count: base.filter((i) => valuesOf(i, facet).includes(value)).length }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
  const searchable = options.length > 8;
  const filtered = query ? options.filter((o) => o.value.toLowerCase().includes(query.toLowerCase())) : options;
  const shown = expanded || query ? filtered : filtered.filter((o, i) => i < TRUNCATE_AT || filters[facet].includes(o.value) || pinned.includes(o.value));
  const hidden = filtered.length - shown.length;

  return (
    <fieldset
      className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPinned([]);
      }}
    >
      <legend className={FACET_HEADING}>{FACET_LABEL[facet]}</legend>
      {searchable && (
        <TextField
          id={searchId}
          aria-label={`Search ${FACET_LABEL[facet].toLowerCase()}`}
          placeholder={`Search ${options.length} ${FACET_LABEL[facet].toLowerCase()}s`}
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          heightSize="sm"
          widthSize="full"
          className="mb-1"
        />
      )}
      {shown.map((o) => (
        <FacetOption
          key={o.value}
          label={o.value}
          count={o.count}
          checked={filters[facet].includes(o.value)}
          onChange={() => {
            setPinned((p) => (p.includes(o.value) ? p : [...p, o.value]));
            toggle(facet, o.value);
          }}
        />
      ))}
      {/* Always mounted, so searching the options down to nothing is announced. */}
      <p aria-live="polite" className="font-body text-body-s text-[var(--color-text-text-subtler)] empty:hidden">
        {query && !filtered.length ? 'No matches.' : ''}
      </p>
      {(hidden > 0 || (expanded && !query && options.length > TRUNCATE_AT)) && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="self-start rounded-[var(--size-border-radius-border-radius-sm)] font-body text-body-s font-medium text-[var(--color-text-text-link)] outline-none hover:text-[var(--color-text-text-link-hover)] focus-visible:focus-ring"
        >
          {expanded ? 'Show less' : `Show ${hidden} more`}
        </button>
      )}
    </fieldset>
  );
}

function FacetOption({ label, count, checked, onChange }: { label: string; count: number; checked: boolean; onChange: () => void }) {
  const id = useId();
  const empty = count === 0 && !checked;
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <Checkbox id={id} checked={checked} onCheckedChange={onChange} disabled={empty} aria-describedby={`${id}-count`} />
        <label htmlFor={id} className={cn('min-w-0 cursor-pointer truncate font-body text-body-m', empty ? 'text-[var(--color-text-text-disabled)]' : 'text-[var(--color-text-text)]')}>
          {label}
        </label>
      </div>
      <span id={`${id}-count`} className="shrink-0 font-body text-body-s tabular-nums text-[var(--color-text-text-subtler)]">
        <span className="sr-only">{count === 1 ? '1 result' : `${count} results`}</span>
        <span aria-hidden="true">{count}</span>
      </span>
    </div>
  );
}

/** How many items each price bucket holds under every other filter — where the results are along the scale. */
function priceHistogram(items: CatalogItem[], filters: Filters, maxPrice: number, buckets = 6): number[] {
  const counts = Array<number>(buckets).fill(0);
  for (const i of items) {
    if (!matches(i, filters, 'priceRange')) continue;
    counts[Math.min(buckets - 1, Math.floor((i.price / maxPrice) * buckets))]++;
  }
  return counts;
}
