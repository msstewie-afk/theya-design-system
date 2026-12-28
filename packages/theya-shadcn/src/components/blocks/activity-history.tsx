'use client';

import { useEffect, useId, useMemo, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import type { DateRange } from 'react-day-picker';
import { Activity, CloudUpload, CreditCard, Database, LogIn, Search, Settings, ShieldCheck, UserPlus } from 'iconoir-react';
import { useTheyaI18n } from '../../lib/i18n';
import { announce } from '../../lib/announce';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Combobox } from '../ui/combobox';
import { DateRangePicker } from '../ui/date-range-picker';
import { DotSeparator } from '../ui/dot-separator';
import { EmptyState } from '../ui/empty-state';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../ui/input-group';
import { Label } from '../ui/label';
import { Skeleton } from '../ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

type BadgeTone = NonNullable<ComponentProps<typeof Badge>['tone']>;

export interface ActivityEvent {
  id: string;
  /** ISO time. */
  at: string;
  action: string;
  /** Matches a category value: gives the icon and badge. */
  category: string;
  actor: string;
  /** Gallery, e-mail, key name… */
  target?: string;
  ip?: string;
}

export interface ActivityCategory {
  value: string;
  label: string;
  /** Default neutral. */
  tone?: BadgeTone;
  icon?: ReactNode;
}

export interface ActivityHistoryProps {
  /** Section heading. Default: the localized "Audit log". */
  title?: string;
  /** Supporting copy under the title. */
  description?: ReactNode;
  /** The events, newest first. Defaults to a seeded feed. */
  events?: ActivityEvent[];
  /** Category facet options for the filter. */
  categories?: ActivityCategory[];
  /** Shows skeleton rows instead of the event list. */
  loading?: boolean;
  /** Placeholder for the search input. */
  searchPlaceholder?: string;
}

const DEFAULT_CATEGORIES: ActivityCategory[] = [
  { value: 'auth', label: 'Authentication', icon: <LogIn /> },
  { value: 'exports', label: 'Exports', tone: 'primary', icon: <CloudUpload /> },
  { value: 'billing', label: 'Billing', tone: 'info', icon: <CreditCard /> },
  { value: 'security', label: 'Security', tone: 'warning', icon: <ShieldCheck /> },
  { value: 'members', label: 'Members', icon: <UserPlus /> },
  { value: 'data', label: 'Data', icon: <Database /> },
  { value: 'settings', label: 'Settings', icon: <Settings /> },
];

const DEFAULT_EVENTS: ActivityEvent[] = [
  { id: 'e1', at: '2026-07-14T14:32:00Z', action: 'Signed in', category: 'auth', actor: 'Thea Marlow', ip: '203.0.113.9' },
  { id: 'e2', at: '2026-07-14T13:58:00Z', action: 'Exported gallery', category: 'exports', actor: 'Automation', target: 'Golden hour', ip: '198.51.100.7' },
  { id: 'e3', at: '2026-07-14T11:10:00Z', action: 'Changed member role', category: 'members', actor: 'Ian Hyde', target: 'elio@aether.photo', ip: '203.0.113.24' },
  { id: 'e4', at: '2026-07-13T18:04:00Z', action: 'Updated payment method', category: 'billing', actor: 'Thea Marlow', ip: '203.0.113.24' },
  { id: 'e5', at: '2026-07-13T09:41:00Z', action: 'Revoked API key', category: 'security', actor: 'Thea Marlow', target: 'legacy-script', ip: '203.0.113.24' },
  { id: 'e6', at: '2026-07-12T22:15:00Z', action: 'Archived album', category: 'data', actor: 'Mina Ostrova', target: 'Blue hour', ip: '198.51.100.20' },
  { id: 'e7', at: '2026-07-12T16:47:00Z', action: 'Invited teammate', category: 'members', actor: 'Ian Hyde', target: 'dawn@aether.photo', ip: '203.0.113.24' },
  { id: 'e8', at: '2026-07-11T08:03:00Z', action: 'Updated account settings', category: 'settings', actor: 'Thea Marlow', ip: '203.0.113.9' },
];

// UTC: server and client render the same text.
const TIME_FORMAT: Intl.DateTimeFormatOptions = { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' };
const utcDay = (d: Date) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
const localDay = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

// Placeholder bar widths for the loading rows: a fixed cycle, so rows look
// uneven without changing on every render.
const SKELETON_WIDTHS = [62, 40, 54, 34, 48, 30, 58, 38, 44];

/** Who did what, and when: an activity feed with search, category and date filters. Every prop is optional. */
export function ActivityHistory({
  title,
  description,
  events = DEFAULT_EVENTS,
  categories = DEFAULT_CATEGORIES,
  loading = false,
  searchPlaceholder,
}: ActivityHistoryProps) {
  const { t, locale } = useTheyaI18n();
  const time = useMemo(() => new Intl.DateTimeFormat(locale, TIME_FORMAT), [locale]);
  const T = t.activityHistory;
  const ids = useId();
  const heading = title ?? T.title;
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [range, setRange] = useState<DateRange | undefined>(undefined);
  const searchRef = useRef<HTMLInputElement>(null);
  const byValue = useMemo(() => new Map(categories.map((c) => [c.value, c])), [categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (q && ![e.action, e.actor, e.target ?? ''].some((s) => s.toLowerCase().includes(q))) return false;
      if (picked.length && !picked.includes(e.category)) return false;
      if (range?.from) {
        // A range without an end is one day.
        const from = localDay(range.from);
        const to = localDay(range.to ?? range.from);
        const day = utcDay(new Date(e.at));
        if (day < from || day > to) return false;
      }
      return true;
    });
  }, [events, query, picked, range]);

  const hasFilters = Boolean(query.trim() || picked.length || range?.from);

  // The result count is spoken once, after a pause in typing (4.1.3). A live
  // region that changes on every letter is cut off by the typing echo in
  // VoiceOver, so "0 events match your filters" was never heard.
  const countMessage = loading ? T.loading : `${filtered.length} ${hasFilters ? T.countFiltered(filtered.length) : T.count(filtered.length)}`;
  const firstCount = useRef(true);
  useEffect(() => {
    if (firstCount.current) {
      firstCount.current = false;
      return;
    }
    if (!countMessage) return;
    const id = window.setTimeout(() => announce(countMessage, 'polite'), 900);
    return () => window.clearTimeout(id);
  }, [countMessage]);
  // Nothing to filter by category in an empty log.
  const showCategories = categories.length > 0 && events.length > 0;

  // Both clear buttons unmount once no filter is left; focus would fall to the
  // page (2.4.3), so it goes to search, the start of the filter row.
  const clear = () => {
    setQuery('');
    setPicked([]);
    setRange(undefined);
    requestAnimationFrame(() => searchRef.current?.focus());
  };

  return (
    <section aria-labelledby={`${ids}-title`} className="flex flex-col gap-4">
      <header className="min-w-0">
        <h2 id={`${ids}-title`} className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">
          {heading}
        </h2>
        {(description ?? T.description) && (
          <p className="mt-1 max-w-2xl font-body text-body-s text-[var(--color-text-text-subtler)]">{description ?? T.description}</p>
        )}
      </header>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1 sm:max-w-[17.5rem]">
            <Label htmlFor={`${ids}-search`} className="sr-only">
              {T.search}
            </Label>
            <InputGroup>
              <InputGroupAddon divider={false} className="!bg-transparent">
                <Search />
              </InputGroupAddon>
              <InputGroupInput
                ref={searchRef}
                id={`${ids}-search`}
                type="search"
                placeholder={searchPlaceholder ?? T.searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </InputGroup>
          </div>
          {showCategories && (
            <div className="flex w-full items-center gap-2 sm:w-auto">
              {/* A visible label: the placeholder disappears after the first pick (3.3.2). */}
              <Label htmlFor={`${ids}-category`} className="whitespace-nowrap font-body text-body-m text-[var(--color-text-text-subtle)]">
                {T.category}
              </Label>
              <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
                <Combobox
                  multiple
                  id={`${ids}-category`}
                  options={categories.map((c) => ({ value: c.value, label: c.label }))}
                  value={picked}
                  onValueChange={(v: string | string[]) => setPicked(Array.isArray(v) ? v : [v])}
                  placeholder={T.allCategories}
                />
              </div>
            </div>
          )}
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Label htmlFor={`${ids}-date`} className="whitespace-nowrap font-body text-body-m text-[var(--color-text-text-subtle)]">
              {T.date}
            </Label>
            <div className="min-w-0 flex-1 sm:flex-none">
              <DateRangePicker id={`${ids}-date`} placeholder={T.anyDate} value={range} onChange={(r) => setRange(r?.from ? r : undefined)} />
            </div>
          </div>
          {hasFilters && (
            <Button appearance="ghost" tone="primary" onClick={clear}>
              {T.clear}
            </Button>
          )}
        </div>

        <Table aria-label={heading}>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[10.75rem]">{T.when}</TableHead>
              <TableHead>{T.event}</TableHead>
              <TableHead className="hidden sm:table-cell">{T.actor}</TableHead>
              <TableHead className="hidden font-normal md:table-cell">{T.ip}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody aria-busy={loading || undefined}>
            {loading &&
              Array.from({ length: 6 }, (_, row) => (
                <TableRow key={row} aria-hidden="true" className="hover:bg-transparent">
                  {[0, 1, 2, 3].map((col) => (
                    <TableCell key={col} label={false} className="align-middle">
                      <Skeleton className="h-4" style={{ width: `${SKELETON_WIDTHS[(row + col) % SKELETON_WIDTHS.length]}%` }} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            {!loading &&
              filtered.map((e) => {
                const cat = byValue.get(e.category);
                return (
                  <TableRow key={e.id}>
                    <TableCell className="whitespace-nowrap align-top text-body-m text-[var(--color-text-text-subtler)] max-sm:ms-10 max-sm:text-body-s max-sm:font-normal">
                      <time dateTime={e.at}>{time.format(new Date(e.at))}</time>
                    </TableCell>
                    <TableCell label={false} className="align-top max-sm:order-first">
                      <span className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-content-center rounded-[var(--size-border-radius-border-radius-md)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-icon-icon-subtle)] [&_svg]:size-4">
                          {cat?.icon}
                        </span>
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-medium">{e.action}</span>
                            <Badge tone={cat?.tone ?? 'neutral'}>{cat?.label ?? e.category}</Badge>
                          </span>
                          {e.target && <span className="truncate text-body-s text-[var(--color-text-text-subtler)]">{e.target}</span>}
                          {/* On a phone the actor and IP move into the event cell. */}
                          <span className="flex flex-wrap items-center gap-x-2 font-body text-body-xs text-[var(--color-text-text-subtler)] sm:hidden">
                            <span>{e.actor}</span>
                            {e.ip && (
                              <>
                                <DotSeparator className="mx-0" />
                                <span className="font-mono">{e.ip}</span>
                              </>
                            )}
                          </span>
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden align-top sm:table-cell">{e.actor}</TableCell>
                    <TableCell className="hidden align-top font-mono text-[var(--color-text-text-subtler)] md:table-cell">{e.ip ?? '—'}</TableCell>
                  </TableRow>
                );
              })}
            {!loading && filtered.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={4} label={false} className="p-0">
                  {hasFilters ? (
                    <EmptyState
                      titleAs="h3"
                      icon={<Search />}
                      title={T.noMatches}
                      description={T.noMatchesHint}
                      action={
                        <Button appearance="outlined" tone="secondary" onClick={clear}>
                          {T.clear}
                        </Button>
                      }
                    />
                  ) : (
                    <EmptyState titleAs="h3" icon={<Activity />} title={T.empty} description={T.emptyHint} />
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Visible count; it is announced from the effect above, after typing pauses (4.1.3). */}
        <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">
          {loading ? (
            T.loading
          ) : (
            <>
              <span className="tabular-nums">{filtered.length}</span> {hasFilters ? T.countFiltered(filtered.length) : T.count(filtered.length)}
            </>
          )}
        </p>
      </div>
    </section>
  );
}
