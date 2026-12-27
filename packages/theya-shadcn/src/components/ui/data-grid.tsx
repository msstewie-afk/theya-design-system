'use client';

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Cell,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type OnChangeFn,
  type PaginationState,
  type Row,
  type RowSelectionState,
  type SortingState,
  type Table as TanstackTable,
  type Updater,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ArrowDown, ArrowUp, NavArrowLeft, NavArrowRight } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './table';
import { Checkbox } from './checkbox';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrailing,
  DropdownMenuTrigger,
} from './dropdown-menu';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrailing,
  ContextMenuTrigger,
} from './context-menu';
import { DataGridCell, DataGridCellMenuTrigger, type DataGridCellKind } from './data-grid-cell';
import { Spinner } from './spinner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { SELECT_COLUMN_ID } from './data-grid-toolbar';
import { useMediaQuery } from './use-media-query';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type DataGridRowMenuItem<TData> =
  | { type: 'content'; id: string; content: ReactNode }
  | {
      type?: 'item';
      id: string;
      label: ReactNode;
      icon?: ReactNode;
      trailing?: ReactNode;
      tone?: 'neutral' | 'danger';
      disabled?: boolean | ((row: TData) => boolean);
      onSelect: (row: TData) => void;
    }
  | { type: 'submenu'; id: string; label: ReactNode; disabled?: boolean | ((row: TData) => boolean); items: DataGridRowMenuItem<TData>[] }
  | { type: 'group'; id: string; label: ReactNode; items: DataGridRowMenuItem<TData>[] }
  | { type: 'separator' };

export interface DataGridRowMenu<TData> {
  /** The same items on right-click or long press. */
  contextual?: boolean;
  label?: string | ((row: TData) => string);
  items: DataGridRowMenuItem<TData>[] | ((row: TData) => DataGridRowMenuItem<TData>[]);
}

/** Column meta understood by DataGrid (set in the column definition). */
export interface DataGridColumnMeta {
  /** This cell becomes the link for the whole row. */
  primary?: boolean;
  /** An interactive cell, raised above the row link. */
  control?: boolean;
  align?: 'right';
  hideBelow?: 'sm' | 'md' | 'lg';
  /** Label for the phone layout. */
  label?: string;
  pin?: 'left' | 'right';
  /** Which DataGridCell kind it draws; also shapes the loading placeholder. */
  kind?: DataGridCellKind;
  headClassName?: string;
  cellClassName?: string;
}

export interface DataGridProps<TData> {
  columns: ColumnDef<TData, unknown>[];
  data: TData[];
  rowMenu?: DataGridRowMenu<TData>;
  /** The selection key. Needed whenever selection is on and data can change. */
  getRowId?: (row: TData) => string;
  loading?: boolean;
  skeletonRows?: number;
  enableSelection?: boolean;
  pinSelection?: boolean;
  /** Where "select all" lives. Default header. */
  selectAll?: 'header' | 'toolbar' | 'none';
  selectAllTooltip?: ReactNode;
  lines?: 1 | 2;
  hideHeader?: boolean;
  hideFooter?: boolean;
  /** Default 10. */
  pageSize?: number;
  /**
   * Page sizes to offer in the footer: a "Rows per page" select and the
   * "x–y of n" range sit on the pager's line, and stay when there is only
   * one page (the pager itself then hides). Issue #164.
   */
  pageSizeOptions?: number[];
  /**
   * `fixed` (default): table-fixed, every column its `size` (150 by default).
   * `content`: each column as wide as its content, no wrapping; the primary
   * column takes the rest and truncates (issue #164).
   */
  columnSizing?: 'fixed' | 'content';
  /** Row height and spacing for this grid only — sets `data-density` on it, like the page-wide attribute (issue #164). */
  density?: 'compact' | 'default' | 'comfortable';
  /** Default true. */
  stickyHeader?: boolean;
  maxHeight?: number | string;
  fillViewport?: boolean;
  getRowHref?: (row: TData) => string;
  onRowClick?: (row: TData) => void;
  linkComponent?: ElementType;
  /** The row's name for its checkbox, link, menu and clickable row. */
  getRowLabel?: (row: TData) => string;
  emptyMessage?: ReactNode;
  emptyState?: (table: TanstackTable<TData>) => ReactNode;
  ariaLabel?: string;
  toolbar?: (table: TanstackTable<TData>) => ReactNode;
  /** Controlled sort; set `manualSorting` when the server sorts. */
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  manualSorting?: boolean;
  /** Controlled filters; set `manualFiltering` when the server filters. */
  columnFilters?: ColumnFiltersState;
  onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;
  manualFiltering?: boolean;
  /** Controlled paging; with `manualPagination` pass `pageCount` or `rowCount` from the server. */
  pagination?: PaginationState;
  onPaginationChange?: OnChangeFn<PaginationState>;
  manualPagination?: boolean;
  pageCount?: number;
  rowCount?: number;
  /** Controlled row selection. */
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  onLoadMore?: () => void;
  hasMore?: boolean;
  loadingMore?: boolean;
  virtualized?: boolean;
  estimateRowHeight?: number;
  overscan?: number;
  mobileLayout?: 'stack' | 'paged' | 'scroll';
  columnsPerPage?: number;
  embedded?: boolean;
  embeddedBottomRounded?: boolean;
  className?: string;
}

const MENU_COLUMN_ID = '__menu';

const PRIMARY_MIN_WIDTH = 200;

const isSystemColumn = (id: string) => id === SELECT_COLUMN_ID || id === MENU_COLUMN_ID;

/** Fixed layout: the checkbox and menu columns are narrow, the primary column takes the rest. */
function columnWidth(id: string, meta: DataGridColumnMeta, size: number): number | undefined {
  // 20 + 16px box + 20 (issue #164).
  if (id === SELECT_COLUMN_ID) return 56;
  if (id === MENU_COLUMN_ID) return 56;
  if (meta.primary) return undefined;
  return size;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * A state that is controlled when `value` is given, internal otherwise.
 * `same`: when the resolved next value equals the current one, nothing is
 * stored and `onChange` is not called — a controlled parent that stores a new
 * object with the same values would otherwise re-render the grid, which
 * reports again, and the two loop (#202).
 */
function useMaybeControlled<T>(value: T | undefined, onChange: OnChangeFn<T> | undefined, initial: T, same?: (a: T, b: T) => boolean): [T, OnChangeFn<T>] {
  const [own, setOwn] = useState<T>(initial);
  const current = value !== undefined ? value : own;
  const set: OnChangeFn<T> = useCallback(
    (updater: Updater<T>) => {
      const next = typeof updater === 'function' ? (updater as (old: T) => T)(current) : updater;
      if (same?.(current, next)) return;
      if (value === undefined) setOwn(next);
      onChange?.(next);
    },
    [current, value, onChange, same],
  );
  return [current, set];
}

const samePage = (a: PaginationState, b: PaginationState) => a.pageIndex === b.pageIndex && a.pageSize === b.pageSize;

const metaOf = (column: Column<unknown, unknown> | Column<never, unknown>) => (column.columnDef.meta ?? {}) as DataGridColumnMeta;

/** "lastActive" → "Last active". */
function words(id: string) {
  const s = id.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const HIDE_BELOW: Record<NonNullable<DataGridColumnMeta['hideBelow']>, string> = {
  sm: 'max-sm:hidden',
  md: 'max-md:hidden',
  lg: 'max-lg:hidden',
};

/** First, last, the current page and its neighbours; gaps as null (an ellipsis). */
export function pageList(current: number, count: number): (number | null)[] {
  const keep = new Set([0, count - 1, current - 1, current, current + 1].filter((p) => p >= 0 && p < count));
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(null);
    out.push(p);
  });
  return out;
}

const INTERACTIVE = 'a,button,input,select,textarea,label,[role="checkbox"],[role="switch"],[role="menuitem"],[role="combobox"],[contenteditable="true"]';

// ---------------------------------------------------------------------------
// Column header
// ---------------------------------------------------------------------------

/** A pair of chevrons at rest; the one chevron of the active direction when sorted. Decorative. */
function SortGlyph({ state }: { state: 'asc' | 'desc' | 'none' }) {
  // At rest: a quiet up/down pair. Sorted: one full arrow in the icon colour,
  // pointing the way the values run down the column (A→Z reads downwards).
  if (state === 'asc') return <ArrowDown aria-hidden="true" className="size-4 shrink-0 text-[var(--color-icon-icon)]" />;
  if (state === 'desc') return <ArrowUp aria-hidden="true" className="size-4 shrink-0 text-[var(--color-icon-icon)]" />;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0 text-[var(--color-icon-icon-subtle)] group-hover/sort:text-[var(--color-icon-icon)]"
    >
      <path d="M7 8l5-5 5 5" />
      <path d="M7 16l5 5 5-5" />
    </svg>
  );
}

/** A column header: muted text, or a sort button when the column sorts. */
export function DataGridColumnHeader<TData, TValue>({ column, title, className }: { column: Column<TData, TValue>; title: ReactNode; className?: string }) {
  const numeric = metaOf(column as Column<unknown, unknown>).align === 'right';
  // py-1.5 puts the first line where a sort button's first line sits (6 + 16 + 6 = its 28px).
  if (!column.getCanSort()) return <span className={cn('inline-block py-1.5 text-[var(--color-text-text-subtle)]', className)}>{title}</span>;
  const sorted = column.getIsSorted();
  const icon = <SortGlyph state={sorted || 'none'} />;
  return (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        // min-h, not h: on a narrow column the title wraps rather than overflowing.
        // items-start + py-1.5: a wrapped title keeps its chevron on the first line (16px glyph = 16px line).
        'group/sort -mx-2 inline-flex min-h-7 max-w-full items-start gap-1 py-1.5 text-start rounded-[var(--size-border-radius-border-radius-sm)] px-2 font-heading text-heading-2xs uppercase tracking-[0.07em] text-[var(--color-text-text-subtler)] transition-colors duration-standard ease-enter motion-reduce:transition-none hover:text-[var(--color-text-text)] focus-visible:outline-none focus-visible:focus-ring',
        numeric && 'flex-row-reverse',
        className,
      )}
    >
      <span className="min-w-0 break-words">{title}</span>
      {icon}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Row menu
// ---------------------------------------------------------------------------

function isDisabled<TData>(d: boolean | ((row: TData) => boolean) | undefined, row: TData) {
  return typeof d === 'function' ? d(row) : Boolean(d);
}

function MenuItems<TData>({ items, row, ctx }: { items: DataGridRowMenuItem<TData>[]; row: TData; ctx: boolean }) {
  const Item = ctx ? ContextMenuItem : DropdownMenuItem;
  const Sep = ctx ? ContextMenuSeparator : DropdownMenuSeparator;
  const Group = ctx ? ContextMenuGroup : DropdownMenuGroup;
  const Label = ctx ? ContextMenuLabel : DropdownMenuLabel;
  const Sub = ctx ? ContextMenuSub : DropdownMenuSub;
  const SubTrigger = ctx ? ContextMenuSubTrigger : DropdownMenuSubTrigger;
  const SubContent = ctx ? ContextMenuSubContent : DropdownMenuSubContent;
  const Trailing = ctx ? ContextMenuTrailing : DropdownMenuTrailing;
  return (
    <>
      {items.map((item, i) => {
        if (item.type === 'separator') return <Sep key={`sep-${i}`} />;
        if (item.type === 'content') return <Fragment key={item.id}>{item.content}</Fragment>;
        if (item.type === 'group')
          return (
            <Group key={item.id}>
              <Label>{item.label}</Label>
              <MenuItems items={item.items} row={row} ctx={ctx} />
            </Group>
          );
        if (item.type === 'submenu')
          return (
            <Sub key={item.id}>
              <SubTrigger disabled={isDisabled(item.disabled, row)}>{item.label}</SubTrigger>
              <SubContent>
                <MenuItems items={item.items} row={row} ctx={ctx} />
              </SubContent>
            </Sub>
          );
        return (
          <Item key={item.id} tone={item.tone} disabled={isDisabled(item.disabled, row)} onSelect={() => item.onSelect(row)}>
            {item.icon}
            {item.label}
            {item.trailing && <Trailing>{item.trailing}</Trailing>}
          </Item>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------------------
// DataGrid
// ---------------------------------------------------------------------------

/**
 * Records people scan, sort, filter, select and act on. Built on the Table
 * primitives; the data model (sorting, filters, pages, selection) comes from
 * TanStack Table. A row can link to its record or carry its own actions.
 */
export function DataGrid<TData>(props: DataGridProps<TData>) {
  const {
    columns,
    data,
    rowMenu,
    getRowId,
    loading = false,
    skeletonRows,
    enableSelection = false,
    pinSelection = false,
    selectAll = 'header',
    selectAllTooltip,
    lines = 1,
    hideHeader = false,
    hideFooter = false,
    pageSize = 10,
    pageSizeOptions,
    columnSizing = 'fixed',
    density,
    stickyHeader = true,
    maxHeight,
    fillViewport = false,
    getRowHref,
    onRowClick,
    linkComponent,
    getRowLabel,
    emptyMessage,
    emptyState,
    ariaLabel,
    toolbar,
    manualSorting,
    manualFiltering,
    manualPagination,
    pageCount,
    rowCount,
    onLoadMore,
    hasMore = false,
    loadingMore = false,
    virtualized = false,
    estimateRowHeight,
    overscan = 8,
    mobileLayout = 'stack',
    columnsPerPage = 2,
    embedded = false,
    embeddedBottomRounded = false,
    className,
  } = props;
  const { t } = useTheyaI18n();

  const [sorting, setSorting] = useMaybeControlled(props.sorting, props.onSortingChange, []);
  const [columnFilters, setColumnFilters] = useMaybeControlled(props.columnFilters, props.onColumnFiltersChange, []);
  const [pagination, setPagination] = useMaybeControlled(props.pagination, props.onPaginationChange, { pageIndex: 0, pageSize }, samePage);
  const controlledPage = props.pagination !== undefined;
  const [rowSelection, setRowSelection] = useMaybeControlled(props.rowSelection, props.onRowSelectionChange, {});

  // Inline callbacks and nodes from the caller (getRowLabel={(r) => r.name},
  // selectAllTooltip={<>…</>}) change on every render. Read them through a ref
  // so the selection column keeps one cell renderer: a new renderer would
  // remount every row checkbox and drop the focus to the body (2.4.3).
  const latest = useRef({ getRowLabel, selectAllTooltip });
  latest.current = { getRowLabel, selectAllTooltip };
  const labelOf = useCallback((row: TData) => latest.current.getRowLabel?.(row), []);
  const hasRowMenu = Boolean(rowMenu);

  // Development warning: controls would all get the same generic name.
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    if ((enableSelection || onRowClick || rowMenu) && !getRowLabel) {
      console.warn('[Theya] DataGrid: pass getRowLabel so row checkboxes, links and menus are named after their row (2.4.6).');
    }
  }, [enableSelection, onRowClick, rowMenu, getRowLabel]);

  const fullColumns = useMemo<ColumnDef<TData, unknown>[]>(() => {
    const out: ColumnDef<TData, unknown>[] = [];
    if (enableSelection) {
      out.push({
        id: SELECT_COLUMN_ID,
        enableSorting: false,
        // px-5: 20px each side of the box, like the row cells (issue #164).
        meta: { control: true, kind: 'selector', pin: pinSelection ? 'left' : undefined, headClassName: 'px-5' } satisfies DataGridColumnMeta,
        header: ({ table }) =>
          selectAll === 'header' ? (
            <HeaderSelectAll table={table} tooltip={latest.current.selectAllTooltip} label={t.dataGridText.selectAllPage} />
          ) : (
            <span className="sr-only">{t.dataGridText.selectColumn}</span>
          ),
        cell: ({ row }) => {
          const name = labelOf(row.original);
          return (
            <DataGridCell
              kind="selector"
              checked={row.getIsSelected()}
              onCheckedChange={(c) => row.toggleSelected(c)}
              disabled={!row.getCanSelect()}
              label={name ? t.dataGridText.selectRow(name) : t.dataGridText.selectRowGeneric}
            />
          );
        },
      });
    }
    out.push(...columns);
    if (hasRowMenu) {
      out.push({
        id: MENU_COLUMN_ID,
        enableSorting: false,
        meta: { control: true, kind: 'menu', pin: 'right' } satisfies DataGridColumnMeta,
        header: () => <span className="sr-only">{t.dataGridText.actionsColumn}</span>,
        cell: () => null, // rendered by the row, which owns the menu state
      });
    }
    // A column pinned to a side is moved to that side in the DOM too, so the
    // reading and Tab order match what is drawn once the grid scrolls (1.3.2,
    // 2.4.3). The order within each group stays as given.
    const side = (c: ColumnDef<TData, unknown>) => (c.meta as DataGridColumnMeta | undefined)?.pin;
    return [...out.filter((c) => side(c) === 'left'), ...out.filter((c) => !side(c)), ...out.filter((c) => side(c) === 'right')];
  }, [columns, enableSelection, pinSelection, selectAll, hasRowMenu, labelOf, t]);

  const table = useReactTable<TData>({
    // Every column starts ascending, numbers too: one rule to learn.
    sortDescFirst: false,
    data,
    columns: fullColumns,
    state: { sorting, columnFilters, pagination, rowSelection },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getRowId: getRowId ? (r) => getRowId(r) : undefined,
    enableRowSelection: enableSelection,
    manualSorting,
    manualFiltering,
    manualPagination,
    // Controlled pagination: the parent owns the page, so the table doesn't
    // reset it on every data change (that reset is what fed the #202 loop);
    // a page past the end is clamped below instead.
    autoResetPageIndex: controlledPage ? false : undefined,
    pageCount,
    rowCount,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: manualSorting ? undefined : getSortedRowModel(),
    getFilteredRowModel: manualFiltering ? undefined : getFilteredRowModel(),
    getPaginationRowModel: manualPagination ? undefined : getPaginationRowModel(),
  });

  const infinite = Boolean(onLoadMore);
  const paged = !hideFooter && !infinite && !virtualized;
  const rows = paged ? table.getRowModel().rows : table.getPrePaginationRowModel().rows;
  const layout = virtualized || infinite ? 'scroll' : mobileLayout;
  // Below 640px the stack layout is a real list, not a restyled table.
  const phone = useMediaQuery('(max-width: 639.98px)');
  const asList = phone && layout === 'stack';
  // Paged on a phone: the page's columns share the width equally.
  const pagedPhone = phone && layout === 'paged';
  const byContent = columnSizing === 'content';

  // ----- scrolling container and heights
  const scrollRef = useRef<HTMLDivElement>(null);
  // What scrolls: the phone list's box, or (table, bounded) the Table's own frame.
  const scroller = (): HTMLElement | null =>
    asList || !bounded ? scrollRef.current : (scrollRef.current?.querySelector<HTMLElement>(':scope > [data-slot="table-container"]') ?? scrollRef.current);
  const footerRef = useRef<HTMLDivElement>(null);
  const [viewportMax, setViewportMax] = useState<number | undefined>(undefined);
  useLayoutEffect(() => {
    if (!fillViewport || maxHeight !== undefined) return;
    const compute = () => {
      const el = scrollRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const footer = footerRef.current?.offsetHeight ?? 0;
      let pad = 0;
      for (let p = el.parentElement; p && !pad; p = p.parentElement) pad = parseFloat(getComputedStyle(p).paddingBottom) || 0;
      setViewportMax(Math.max(160, window.innerHeight - top - footer - (footer ? 8 : 0) - pad));
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [fillViewport, maxHeight]);
  const bodyMax = maxHeight ?? viewportMax;
  const bounded = bodyMax !== undefined;

  // ----- virtualization (only with a bounded height)
  const virtual = virtualized && bounded;
  // The estimate is replaced by the first drawn row's real height: rows of a grid share one
  // height (density, lines), and a measured size that differs from the estimate makes the
  // virtualizer recompute every row after it, which is O(rows) per new row at 100k (#200).
  const [measuredRowH, setMeasuredRowH] = useState<number | undefined>(undefined);
  const rowEstimate = estimateRowHeight ?? measuredRowH ?? (lines === 2 ? 56 : 44);
  const virtualizer = useVirtualizer({
    count: virtual ? rows.length : 0,
    getScrollElement: scroller,
    estimateSize: () => rowEstimate,
    overscan,
  });
  useLayoutEffect(() => {
    if (!virtual || estimateRowHeight !== undefined || measuredRowH !== undefined) return;
    const first = scrollRef.current?.querySelector<HTMLElement>('tbody tr[data-index]');
    const h = first?.getBoundingClientRect().height;
    if (h) setMeasuredRowH(h);
  });
  useLayoutEffect(() => {
    if (measuredRowH !== undefined) virtualizer.measure();
  }, [measuredRowH, virtualizer]);
  const vItems = virtual ? virtualizer.getVirtualItems() : [];
  const padTop = vItems.length ? vItems[0].start : 0;
  const padBottom = vItems.length ? virtualizer.getTotalSize() - vItems[vItems.length - 1].end : 0;
  const visibleRows = virtual ? vItems.map((v) => rows[v.index]) : rows;
  // Absolute position of each drawn row among all rows (virtual window, or the current page).
  const firstIndex = virtual ? 0 : paged || props.manualPagination ? pagination.pageIndex * pagination.pageSize : 0;
  const absIndex = (i: number) => (virtual ? vItems[i].index : firstIndex + i);

  // ----- infinite scroll
  const sentinel = useRef<HTMLTableRowElement>(null);
  useEffect(() => {
    if (!infinite || !hasMore || loadingMore) return;
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => entries[0].isIntersecting && onLoadMore?.(), {
      root: bounded ? scroller() : null,
      rootMargin: '200px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [infinite, hasMore, loadingMore, onLoadMore, bounded, rows.length]);

  // ----- focus: keep a focused cell clear of the sticky header and pinned columns (2.4.11)
  const onFocusCapture = (e: FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const cell = target.closest('td,th') as HTMLElement | null;
    const box = scroller();
    if (!cell || !box || cell.dataset.pinned) return;
    const ring = 4;
    const head = stickyHeader ? (box.querySelector('thead') as HTMLElement | null)?.offsetHeight ?? 0 : 0;
    const pinnedStart = Array.from(cell.parentElement?.querySelectorAll<HTMLElement>('[data-pinned="left"]') ?? []).reduce((w, el) => w + el.offsetWidth, 0);
    const pinnedEnd = Array.from(cell.parentElement?.querySelectorAll<HTMLElement>('[data-pinned="right"]') ?? []).reduce((w, el) => w + el.offsetWidth, 0);
    const b = box.getBoundingClientRect();
    const c = cell.getBoundingClientRect();
    if (c.top - ring < b.top + head) box.scrollTop -= b.top + head - (c.top - ring);
    else if (c.bottom + ring > b.bottom) box.scrollTop += c.bottom + ring - b.bottom;
    // Sideways the Table's own container scrolls, not this box (unless it is bounded): scrolling the box left a cell
    // under a pinned column whenever the grid had no maxHeight (#148).
    const x = bounded ? box : ((cell.closest('[data-slot="table-container"]') as HTMLElement | null) ?? box);
    const bx = x.getBoundingClientRect();
    if (c.left - ring < bx.left + pinnedStart) x.scrollLeft -= bx.left + pinnedStart - (c.left - ring);
    else if (c.right + ring > bx.right - pinnedEnd) x.scrollLeft += c.right + ring - (bx.right - pinnedEnd);
  };

  // ----- editable columns: Enter / Down to the same field below, Shift+Enter / Up above
  const onBodyKeyDown = (e: KeyboardEvent<HTMLTableSectionElement>) => {
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
    const el = e.target as HTMLElement;
    if (!(el instanceof HTMLInputElement) || !['text', 'email', 'url', 'tel', 'search', ''].includes(el.type)) return;
    if (el.getAttribute('role') === 'combobox' || el.hasAttribute('aria-expanded')) return;
    const down = (e.key === 'Enter' && !e.shiftKey) || e.key === 'ArrowDown';
    const up = (e.key === 'Enter' && e.shiftKey) || e.key === 'ArrowUp';
    if (!down && !up) return;
    const cell = el.closest('td');
    const tr = cell?.parentElement as HTMLTableRowElement | null;
    if (!cell || !tr) return;
    const col = cell.dataset.columnId;
    for (let r = (up ? tr.previousElementSibling : tr.nextElementSibling) as HTMLElement | null; r; r = (up ? r.previousElementSibling : r.nextElementSibling) as HTMLElement | null) {
      const next = r.querySelector<HTMLInputElement>(`td[data-column-id="${col}"] input:not([role="combobox"])`);
      if (next && next.type === el.type) {
        e.preventDefault();
        next.focus();
        next.select?.();
        return;
      }
    }
  };

  // ----- render pieces
  const headerGroups = table.getHeaderGroups();
  const leafColumns = table.getVisibleLeafColumns();
  // Fixed layout: below this width the grid scrolls instead of squeezing the primary column.
  const minTableWidth = leafColumns.reduce((sum, c) => {
    const m = metaOf(c as Column<unknown, unknown>);
    return sum + (columnWidth(c.id, m, c.getSize()) ?? PRIMARY_MIN_WIDTH);
  }, 0);
  // Several pinned columns on one side stack: each sticks at the summed width of the pinned columns between it and its
  // edge (left: select 0, then the next; right: row menu 0, then the next). With one pinned column per side this is 0,
  // as before. (#148: with start-0 / end-0 for all, two pinned columns on one side lay on top of each other.)
  const pinOffsets: Record<string, number> = {};
  for (const side of ['left', 'right'] as const) {
    let at = 0;
    for (const c of side === 'left' ? leafColumns : [...leafColumns].reverse()) {
      const m = metaOf(c as Column<unknown, unknown>);
      if (m.pin !== side) continue;
      pinOffsets[c.id] = at;
      at += columnWidth(c.id, m, c.getSize()) ?? PRIMARY_MIN_WIDTH;
    }
  }
  const pinStyle = (id: string, meta: DataGridColumnMeta): CSSProperties | undefined =>
    meta.pin && pinOffsets[id] ? { [meta.pin === 'left' ? 'insetInlineStart' : 'insetInlineEnd']: pinOffsets[id] } : undefined;
  const colCount = leafColumns.length;
  const skeletonCount = skeletonRows ?? pagination.pageSize;
  const firstLoad = loading && data.length === 0;
  const empty = !loading && rows.length === 0;

  const cellClasses = (meta: DataGridColumnMeta, head = false) =>
    cn(
      // Body cells have no padding of their own: DataGridCell sets padding and
      // height, otherwise it doubles. Header cells keep the Table padding.
      !head && 'p-0',
      meta.align === 'right' && 'text-end [&_[data-kind]]:justify-end',
      meta.hideBelow && HIDE_BELOW[meta.hideBelow],
      meta.pin === 'left' && 'md:sticky md:start-0 md:z-[2]',
      meta.pin === 'right' && 'md:sticky md:end-0 md:z-[2]',
      // A pinned cell is opaque, so it draws the row's divider itself.
      meta.primary && !pagedPhone && 'min-w-48',
      // Content sizing: other columns shrink to their content and don't wrap;
      // the primary one takes what is left (w-full) and truncates (max-w-0).
      // A header never narrower than its title (its span may shrink inside the sort button), and the
      // checkbox / menu columns keep their 56px against the primary column's w-full.
      byContent && (meta.primary ? 'md:w-full md:max-w-0' : meta.kind === 'selector' || meta.kind === 'menu' ? 'md:w-px md:min-w-14' : cn('md:w-px md:whitespace-nowrap', head && 'md:[&>*]:min-w-max md:[&>*]:max-w-none')),
      head ? meta.headClassName : meta.cellClassName,
    );

  const tableStyle = {
    '--dt-row-h': lines === 2 ? 'var(--size-density-density-row-2, 56px)' : 'var(--size-density-density-row, 44px)',
    '--dt-row-h-2': 'var(--size-density-density-row-2, 56px)',
  } as CSSProperties;

  const pagesTotal = table.getPageCount();
  // Fewer pages after the data changed (a filter): step back to the last page.
  // Through setPagination, so an unchanged page never reaches onChange.
  useEffect(() => {
    if (paged && pagesTotal > 0 && pagination.pageIndex > pagesTotal - 1) setPagination({ ...pagination, pageIndex: pagesTotal - 1 });
  }, [paged, pagesTotal, pagination, setPagination]);
  const showPager = paged && !loading && pagesTotal > 1;
  const showPageSize = paged && !loading && !!pageSizeOptions?.length && rows.length > 0;
  const rowTotal = table.getRowCount();
  // When only part of the rows is in the DOM (a virtual window or one page), the table
  // tells assistive tech the full count and each row its position (ARIA rowcount/rowindex).
  const headerRowCount = hideHeader ? 0 : headerGroups.length;
  const ariaRowCount = rowTotal > visibleRows.length ? rowTotal + headerRowCount : undefined;
  const footer =
    showPager || showPageSize ? (
      <div ref={footerRef} className={cn('flex flex-wrap items-center gap-x-6 gap-y-2', showPageSize ? 'justify-between' : 'justify-center')}>
        {showPageSize && (
          <PageSize
            value={pagination.pageSize}
            options={pageSizeOptions!}
            onChange={(n) => setPagination({ pageIndex: 0, pageSize: n })}
            from={pagination.pageIndex * pagination.pageSize + 1}
            to={Math.min(rowTotal, (pagination.pageIndex + 1) * pagination.pageSize)}
            total={rowTotal}
          />
        )}
        {showPager && <Pager page={pagination.pageIndex} count={pagesTotal} onPage={(p) => table.setPageIndex(p)} gridLabel={ariaLabel} />}
      </div>
    ) : null;

  const emptyContent = emptyState ? (
    emptyState(table)
  ) : (
    <div className={cn('flex h-32 items-center justify-center px-4 text-center text-[var(--color-text-text-subtler)]', !asList && 'text-body-m')}>{emptyMessage ?? t.common.noResults}</div>
  );

  if (asList) {
    const listColumns = leafColumns.filter((c) => c.id !== SELECT_COLUMN_ID && c.id !== MENU_COLUMN_ID && !metaOf(c as Column<unknown, unknown>).hideBelow);
    const primaryColumn = listColumns.find((c) => metaOf(c as Column<unknown, unknown>).primary) ?? listColumns[0];
    return (
      <div data-density={density} className={cn('flex flex-col gap-3', className)} style={tableStyle}>
        {toolbar?.(table)}
        <div
          ref={scrollRef}
          onFocusCapture={onFocusCapture}
          className={cn(
            'w-full overflow-hidden',
            !embedded && 'rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]',
            embedded && embeddedBottomRounded && 'rounded-b-[var(--size-border-radius-border-radius-2xl)]',
            bounded && 'overflow-auto',
          )}
          style={bounded ? { maxHeight: bodyMax } : undefined}
        >
          <div
            aria-busy={firstLoad || undefined}
            className="w-full font-body text-body-m [--dt-row-h:auto] [--dt-row-h-2:auto] [&_[data-kind]]:h-auto [&_[data-kind]]:min-h-0 [&_[data-kind]]:px-0"
          >
            {enableSelection && selectAll === 'header' && !firstLoad && !empty && (
              // The box sits where the row boxes sit (rows pull theirs in with -ms-2), so the "Select all"
              // label lines up with the row titles (issue #112).
              <div className="flex items-center gap-2 border-b border-solid border-[var(--color-border-border-subtler)] px-4 py-3 [&>div]:-ms-2">
                <HeaderSelectAll table={table} tooltip={latest.current.selectAllTooltip} label={t.dataGridText.selectAllPage} />
                <span aria-hidden="true" className="text-body-m">{t.dataGridText.selectAll}</span>
              </div>
            )}
            {firstLoad ? (
              <ul aria-hidden="true">
                {Array.from({ length: skeletonCount }, (_, i) => (
                  <li key={i} className="flex flex-col gap-2 border-b border-solid border-[var(--color-border-border-subtler)] px-4 py-3 last:border-b-0">
                    <div className="flex items-center gap-2">
                      <div className="min-w-0 flex-1">
                        {primaryColumn && <DataGridCell loading kind={metaOf(primaryColumn as Column<unknown, unknown>).kind ?? 'text'} lines={lines} />}
                      </div>
                    </div>
                    {listColumns
                      .filter((c) => c !== primaryColumn)
                      .map((c) => (
                        <DataGridCell key={c.id} loading kind={metaOf(c as Column<unknown, unknown>).kind ?? 'text'} />
                      ))}
                  </li>
                ))}
              </ul>
            ) : empty ? (
              emptyContent
            ) : (
              <ul aria-label={ariaLabel}>
                {rows.map((row) => (
                  <GridRow
                    key={row.id}
                    item
                    row={row}
                    rowMenu={rowMenu}
                    label={labelOf(row.original)}
                    href={getRowHref?.(row.original)}
                    onRowClick={onRowClick}
                    linkComponent={linkComponent}
                    cellClasses={cellClasses}
                    pinStyle={pagedPhone ? undefined : pinStyle}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
        {footer}
      </div>
    );
  }

  return (
    <div data-density={density} className={cn('flex flex-col gap-3', className)} style={tableStyle}>
      {toolbar?.(table)}
      <div
        ref={scrollRef}
        onFocusCapture={onFocusCapture}
        // The Table's own container is the frame; embedded drops it so the
        // host surface gives the edges.
        className={cn(
          'relative w-full',
          embedded && '[&_.isolate]:rounded-none [&_.isolate]:border-0 [&_.isolate]:bg-transparent',
          embedded && embeddedBottomRounded && '[&_.isolate]:rounded-b-[var(--size-border-radius-border-radius-2xl)]',
          // Bounded: the Table's own frame scrolls both ways, up to the height. It was
          // already the sideways scroller, so with this box scrolling vertically the
          // sticky header stuck to the frame and scrolled away with it (#200).
          bounded && '[&>[data-slot=table-container]]:overflow-auto [&>[data-slot=table-container]]:max-h-[var(--data-grid-max-h)]',
        )}
        style={bounded ? { ['--data-grid-max-h' as string]: typeof bodyMax === 'number' ? `${bodyMax}px` : bodyMax } : undefined}
      >
        <Table
          mobileLayout={layout}
          columnsPerPage={columnsPerPage}
          aria-rowcount={ariaRowCount}
          className={cn('w-full', !byContent && 'md:table-fixed md:min-w-[var(--data-grid-min-width)]', pagedPhone && 'table-fixed')}
          style={{ ['--data-grid-min-width' as string]: `${minTableWidth}px` }}
        >
          {ariaLabel && <TableCaption className="sr-only">{ariaLabel}</TableCaption>}
          {!hideHeader && (
            <TableHeader className={cn(stickyHeader && bounded && 'sticky top-0 z-[3]')}>
              {headerGroups.map((hg, hi) => (
                <TableRow key={hg.id} aria-rowindex={ariaRowCount ? hi + 1 : undefined} className="hover:bg-transparent">
                  {hg.headers.map((h) => {
                    const meta = metaOf(h.column as Column<unknown, unknown>);
                    const sorted = h.column.getIsSorted();
                    const content = h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext());
                    return (
                      <TableHead
                        key={h.id}
                        data-pinned={meta.pin}
                        style={pagedPhone ? undefined : { width: byContent && !isSystemColumn(h.column.id) ? undefined : columnWidth(h.column.id, meta, h.column.getSize()), ...pinStyle(h.column.id, meta) }}
                        aria-sort={h.column.getCanSort() ? (sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none') : undefined}
                        className={cn(
                          cellClasses(meta, true),
                          // Top-aligned: when a title wraps, its first line and chevron stay on the
                          // other headers' line (Мария 16.12.2026, issue #112).
                          'align-top font-heading text-heading-2xs uppercase tracking-[0.07em] text-[var(--color-text-text-subtler)]',
                          // 4px less under the titles: header title → first row's text equals one
                          // row's text → the next (agent 9's measure, #164 point 2: 30.5 vs 26.5).
                          'pb-1.5',
                          meta.pin && 'md:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                        )}
                      >
                        {typeof h.column.columnDef.header === 'string' && h.column.getCanSort() ? (
                          <DataGridColumnHeader column={h.column} title={h.column.columnDef.header} />
                        ) : typeof h.column.columnDef.header === 'string' ? (
                          // Same first-line position as a sort button (py-1.5 of its 28px).
                          <span className="inline-block py-1.5">{content}</span>
                        ) : (
                          content
                        )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
          )}
          <TableBody onKeyDown={onBodyKeyDown}>
            {firstLoad &&
              Array.from({ length: skeletonCount }, (_, i) => (
                <TableRow key={`sk-${i}`} aria-hidden="true">
                  {leafColumns.map((c) => {
                    const meta = metaOf(c as Column<unknown, unknown>);
                    return (
                      <TableCell key={c.id} className={cellClasses(meta)}>
                        {meta.primary ? (
                          <div className="w-40">
                            <DataGridCell loading kind={meta.kind ?? 'text'} lines={lines} />
                          </div>
                        ) : (
                          <DataGridCell loading kind={meta.kind ?? 'text'} lines={lines} />
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}

            {empty && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={colCount} label={false} className="p-0">
                  {emptyContent}
                </TableCell>
              </TableRow>
            )}

            {!firstLoad && padTop > 0 && (
              <tr aria-hidden="true">
                <td colSpan={colCount} style={{ height: padTop, padding: 0 }} />
              </tr>
            )}

            {!firstLoad &&
              visibleRows.map((row, i) => (
                <GridRow
                  key={row.id}
                  ariaRowIndex={ariaRowCount ? headerRowCount + 1 + absIndex(i) : undefined}
                  row={row}
                  rowMenu={rowMenu}
                  label={labelOf(row.original)}
                  href={getRowHref?.(row.original)}
                  onRowClick={onRowClick}
                  linkComponent={linkComponent}
                  cellClasses={cellClasses}
                  pinStyle={pagedPhone ? undefined : pinStyle}
                  measure={virtual ? virtualizer.measureElement : undefined}
                  index={virtual ? vItems[i].index : undefined}
                />
              ))}

            {!firstLoad && padBottom > 0 && (
              <tr aria-hidden="true">
                <td colSpan={colCount} style={{ height: padBottom, padding: 0 }} />
              </tr>
            )}

            {infinite && (hasMore || loadingMore) && (
              <tr ref={sentinel} aria-hidden="true">
                <td colSpan={colCount} className="py-3 text-center">
                  {loadingMore && <Spinner />}
                </td>
              </tr>
            )}
          </TableBody>
        </Table>
      </div>
      {footer}
    </div>
  );
}

function HeaderSelectAll<TData>({ table, tooltip, label }: { table: TanstackTable<TData>; tooltip?: ReactNode; label: string }) {
  const all = table.getIsAllPageRowsSelected();
  const some = table.getIsSomePageRowsSelected();
  const box = (
    <Checkbox checked={all ? true : some ? 'indeterminate' : false} onCheckedChange={(c) => table.toggleAllPageRowsSelected(c === true)} aria-label={label} />
  );
  // The th already has px-4: no second inset here (issue #112: the header box sat 16–20px
  // right of the row boxes). min-h-7 centres it on the first header line, like the titles.
  const cell = <div className="flex min-h-7 items-center">{box}</div>;
  if (!tooltip) return cell;
  // Stays open while hovered; Escape closes it without moving the pointer (1.4.13).
  return (
    <Tooltip>
      <TooltipTrigger asChild>{cell}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}

// A pinned cell is opaque, or the middle columns show through it while they scroll
// underneath (#200): the surface, with the row's hover / selected tint layered on top.
// Being opaque it covers the row's divider (an inset shadow on the tr), so it draws it.
const PINNED_DIVIDER = 'md:shadow-[inset_0_-1px_0_0_var(--color-border-border-subtler)] md:[tr:last-child>&]:shadow-none';
const pinnedBg = (selected: boolean) =>
  PINNED_DIVIDER +
  ' ' +
  (selected
    ? 'md:[background-color:var(--color-bg-surface-bg-surface)] md:[background-image:linear-gradient(var(--color-bg-primary-bg-primary-subtle),var(--color-bg-primary-bg-primary-subtle))] md:group-hover/row:[background-image:linear-gradient(var(--color-bg-primary-bg-primary-subtle-hover),var(--color-bg-primary-bg-primary-subtle-hover))]'
    : 'md:[background-color:var(--color-bg-surface-bg-surface)] md:group-hover/row:[background-image:linear-gradient(var(--color-bg-neutral-bg-neutral-subtle-hover),var(--color-bg-neutral-bg-neutral-subtle-hover))]');

function GridRow<TData>({
  row,
  rowMenu,
  label,
  href,
  onRowClick,
  linkComponent,
  cellClasses,
  pinStyle,
  measure,
  index,
  ariaRowIndex,
  item = false,
}: {
  row: Row<TData>;
  rowMenu?: DataGridRowMenu<TData>;
  label?: string;
  href?: string;
  onRowClick?: (row: TData) => void;
  linkComponent?: ElementType;
  cellClasses: (meta: DataGridColumnMeta, head?: boolean) => string;
  pinStyle?: (id: string, meta: DataGridColumnMeta) => CSSProperties | undefined;
  measure?: (el: Element | null) => void;
  index?: number;
  /** aria-rowindex when only part of the rows is in the DOM (virtual window, a page). */
  ariaRowIndex?: number;
  /** Render as a phone-stack list item instead of a table row. */
  item?: boolean;
}) {
  const { t } = useTheyaI18n();
  const [menuOpen, setMenuOpen] = useState<'none' | 'button' | 'context'>('none');
  const closedByKeyboard = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const rowRef = useRef<HTMLElement | null>(null);
  const clickable = !href && Boolean(onRowClick);
  const Link = linkComponent ?? 'a';
  const selected = row.getIsSelected();

  const items = rowMenu ? (typeof rowMenu.items === 'function' ? rowMenu.items(row.original) : rowMenu.items) : [];
  const menuLabel = rowMenu
    ? typeof rowMenu.label === 'function'
      ? rowMenu.label(row.original)
      : (rowMenu.label ?? (label ? t.dataGridText.rowActions(label) : t.dataGridText.rowActionsGeneric))
    : '';

  const activate = (e: MouseEvent | KeyboardEvent) => {
    if ((e.target as HTMLElement).closest(INTERACTIVE)) return;
    onRowClick?.(row.original);
  };

  // Focus returns to the button or row only when the menu closed by keyboard;
  // after a mouse close a hover-only button would otherwise stay visible.
  const onMenuOpenChange = (kind: 'button' | 'context') => (open: boolean) => {
    if (open) {
      closedByKeyboard.current = false;
      setMenuOpen(kind);
      return;
    }
    setMenuOpen('none');
    if (closedByKeyboard.current) {
      requestAnimationFrame(() => (kind === 'button' ? menuButton.current : rowRef.current)?.focus());
    }
  };
  const trackKeys = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') closedByKeyboard.current = true;
  };
  const trackPointer = () => {
    closedByKeyboard.current = false;
  };

  const menuNode = rowMenu ? (
    <DataGridCell kind="menu" revealOnHover>
      <DropdownMenu open={menuOpen === 'button'} onOpenChange={onMenuOpenChange('button')}>
        <DropdownMenuTrigger asChild>
          <DataGridCellMenuTrigger ref={menuButton} aria-label={menuLabel} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" onKeyDown={trackKeys} onPointerDown={trackPointer}>
          <MenuItems items={items} row={row.original} ctx={false} />
        </DropdownMenuContent>
      </DropdownMenu>
    </DataGridCell>
  ) : null;

  const bodyOf = (cell: Cell<TData, unknown>, meta: DataGridColumnMeta) => {
    const content = flexRender(cell.column.columnDef.cell, cell.getContext());
    if (!(meta.primary && href)) return content;
    // A real link; its hit area is stretched over the row, controls sit above it.
    return (
      <Link
        href={href}
        aria-label={label}
        className="block min-w-0 font-medium outline-none after:absolute after:inset-0 after:content-[''] hover:text-[var(--color-text-text-link)] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[var(--color-focus-focus-ring)] [&_*]:hover:text-[var(--color-text-text-link)]"
      >
        {content}
      </Link>
    );
  };

  const cells = row.getVisibleCells().map((cell) => {
    const meta = metaOf(cell.column as Column<unknown, unknown>);
    const headerDef = cell.column.columnDef.header;
    const stackLabel = meta.label ?? (typeof headerDef === 'string' ? headerDef : words(cell.column.id));

    if (cell.column.id === MENU_COLUMN_ID) {
      return (
        <TableCell key={cell.id} data-column-id={cell.column.id} data-pinned="right" stackAction label={false} style={pinStyle?.(cell.column.id, meta)} className={cn(cellClasses(meta), 'relative z-[1] w-12', pinnedBg(selected))}>
          {menuNode}
        </TableCell>
      );
    }

    const body = bodyOf(cell, meta);

    return (
      <TableCell
        key={cell.id}
        data-column-id={cell.column.id}
        data-pinned={meta.pin}
        style={pinStyle?.(cell.column.id, meta)}
        label={cell.column.id === SELECT_COLUMN_ID ? false : stackLabel}
        className={cn(
          cellClasses(meta),
          meta.control && 'relative z-[1]',
          meta.pin && pinnedBg(selected),
        )}
      >
        {body}
      </TableCell>
    );
  });

  const onActivateKey = clickable
    ? (e: KeyboardEvent<HTMLElement>) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
          e.preventDefault();
          onRowClick?.(row.original);
        }
      }
    : undefined;

  if (item) {
    // Phone stack: the row becomes a list item — title (primary column) with the
    // checkbox before it and the menu after it, then label/value pairs.
    const visible = row.getVisibleCells();
    const metaFor = (c: Cell<TData, unknown>) => metaOf(c.column as Column<unknown, unknown>);
    const isSystem = (c: Cell<TData, unknown>) => c.column.id === SELECT_COLUMN_ID || c.column.id === MENU_COLUMN_ID;
    const selectCell = visible.find((c) => c.column.id === SELECT_COLUMN_ID);
    const primaryCell = visible.find((c) => metaFor(c).primary) ?? visible.find((c) => !isSystem(c));
    // A column of row menus (kind "menu") sits at the title's end, like the built-in menu.
    const menuCells = visible.filter((c) => !isSystem(c) && metaFor(c).kind === 'menu');
    const rest = visible.filter((c) => !isSystem(c) && c !== primaryCell && !menuCells.includes(c) && !metaFor(c).hideBelow);
    const li = (
      <li
        ref={(el: HTMLLIElement | null) => {
          rowRef.current = el;
        }}
        data-state={selected ? 'selected' : undefined}
        data-context-menu-open={menuOpen !== 'none' || undefined}
        tabIndex={clickable ? 0 : undefined}
        aria-label={clickable && label ? t.dataGridText.openRow(label) : undefined}
        onClick={clickable ? activate : undefined}
        onKeyDown={onActivateKey}
        className={cn(
          'group/row relative flex flex-col gap-2 px-4 py-3 outline-none focus-visible:focus-ring border-b border-solid border-[var(--color-border-border-subtler)] last:border-b-0 data-[context-menu-open]:bg-[var(--color-bg-neutral-bg-neutral-subtler)] data-[state=selected]:bg-[var(--color-bg-primary-bg-primary-subtle)]',
          (clickable || href) && 'cursor-pointer',
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          {selectCell && <div className="-my-2.5 -ms-2 shrink-0">{flexRender(selectCell.column.columnDef.cell, selectCell.getContext())}</div>}
          {primaryCell && <div className="min-w-0 flex-1 font-medium">{bodyOf(primaryCell, metaFor(primaryCell))}</div>}
          {menuCells.map((c) => (
            <div key={c.id} className="-my-2.5 -me-2 shrink-0">
              {flexRender(c.column.columnDef.cell, c.getContext())}
            </div>
          ))}
          {menuNode && <div className="-my-2.5 -me-2 shrink-0">{menuNode}</div>}
        </div>
        {rest.length > 0 && (
          <dl className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 text-body-s">
            {rest.map((c) => {
              const m = metaFor(c);
              const headerDef = c.column.columnDef.header;
              return (
                <Fragment key={c.id}>
                  <dt className="max-w-32 text-[var(--color-text-text-subtler)]">{m.label ?? (typeof headerDef === 'string' ? headerDef : words(c.column.id))}</dt>
                  <dd className={cn('flex min-w-0', m.control && 'relative z-[1]')}>{flexRender(c.column.columnDef.cell, c.getContext())}</dd>
                </Fragment>
              );
            })}
          </dl>
        )}
      </li>
    );
    if (!rowMenu?.contextual) return li;
    return (
      <ContextMenu onOpenChange={onMenuOpenChange('context')} modal={false}>
        <ContextMenuTrigger
          asChild
          onContextMenu={(e) => {
            const target = e.target as HTMLElement;
            if (target.closest('input,textarea,[contenteditable="true"]')) e.preventDefault();
            if (menuOpen === 'button') setMenuOpen('none');
          }}
        >
          {li}
        </ContextMenuTrigger>
        <ContextMenuContent onKeyDown={trackKeys} onPointerDown={trackPointer}>
          <MenuItems items={items} row={row.original} ctx />
        </ContextMenuContent>
      </ContextMenu>
    );
  }

  const tr = (
    <TableRow
      ref={(el: HTMLTableRowElement | null) => {
        rowRef.current = el;
        measure?.(el);
      }}
      data-index={index}
      aria-rowindex={ariaRowIndex}
      data-state={selected ? 'selected' : undefined}
      data-menu-open={menuOpen !== 'none' || undefined}
      aria-selected={row.getCanSelect() ? selected : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-label={clickable && label ? t.dataGridText.openRow(label) : undefined}
      onClick={clickable ? activate : undefined}
      onKeyDown={onActivateKey}
      className={cn(
        'group/row relative',
        (clickable || href) && 'cursor-pointer',
        'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)] data-[menu-open]:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]',
        selected && 'bg-[var(--color-bg-primary-bg-primary-subtle)] hover:bg-[var(--color-bg-primary-bg-primary-subtle-hover)]',
        clickable && 'outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-focus-focus-ring)]',
      )}
    >
      {cells}
    </TableRow>
  );

  if (!rowMenu?.contextual) return tr;
  return (
    <ContextMenu onOpenChange={onMenuOpenChange('context')} modal={false}>
      <ContextMenuTrigger
        asChild
        onContextMenu={(e) => {
          // The field being edited keeps its own menu (copy, paste).
          const target = e.target as HTMLElement;
          if (target.closest('input,textarea,[contenteditable="true"]')) e.preventDefault();
          // Only one of the row's menus at a time.
          if (menuOpen === 'button') setMenuOpen('none');
        }}
      >
        {tr}
      </ContextMenuTrigger>
      <ContextMenuContent onKeyDown={trackKeys} onPointerDown={trackPointer}>
        <MenuItems items={items} row={row.original} ctx />
      </ContextMenuContent>
    </ContextMenu>
  );
}

/** "Rows per page" select and the "x–y of n" range, on the pager's line (issue #164). */
function PageSize({ value, options, onChange, from, to, total }: { value: number; options: number[]; onChange: (n: number) => void; from: number; to: number; total: number }) {
  const { t } = useTheyaI18n();
  const id = useId();
  return (
    <div className="flex items-center gap-4 font-body text-body-m text-[var(--color-text-text-subtle)]">
      <span className="flex items-center gap-2">
        <span id={id}>{t.dataGridText.rowsPerPage}</span>
        <Select value={String(value)} onValueChange={(v) => onChange(Number(v))} heightSize="sm">
          <SelectTrigger widthSize="sm" aria-labelledby={id} className="w-auto min-w-16">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </span>
      <span aria-live="polite" className="tabular-nums">
        {t.dataGridText.range(from, to, total)}
      </span>
    </div>
  );
}

function Pager({ page, count, onPage, gridLabel }: { page: number; count: number; onPage: (p: number) => void; gridLabel?: string }) {
  const { t } = useTheyaI18n();
  const item = 'inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-[var(--size-border-radius-md,8px)] px-2 text-body-m outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-focus-ring)] disabled:opacity-50 hover:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]';
  return (
    // The grid's name in the landmark's: two grids on a page give two distinct navigations (landmark-unique).
    <nav aria-label={gridLabel ? `${t.dataGridText.pagination}: ${gridLabel}` : t.dataGridText.pagination}>
      <ul className="flex items-center gap-1">
        <li>
          <button type="button" className={item} disabled={page === 0} onClick={() => onPage(page - 1)}>
            <NavArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            <span className="max-sm:sr-only">{t.dataGridText.previous}</span>
          </button>
        </li>
        {pageList(page, count).map((p, i) =>
          p === null ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-[var(--color-text-text-subtle)]">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                className={cn(item, p === page && 'bg-[var(--color-bg-primary-bg-primary-subtle)] font-medium text-[var(--color-text-text-link-on-tonal)]')}
                aria-label={t.dataGridText.goToPage(p + 1)}
                aria-current={p === page ? 'page' : undefined}
                onClick={() => onPage(p)}
              >
                {p + 1}
              </button>
            </li>
          ),
        )}
        <li>
          <button type="button" className={item} disabled={page >= count - 1} onClick={() => onPage(page + 1)}>
            <span className="max-sm:sr-only">{t.dataGridText.next}</span>
            <NavArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
