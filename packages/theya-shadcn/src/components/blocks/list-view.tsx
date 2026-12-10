'use client';

import { Fragment, useMemo, useState, type ReactNode } from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import { useTheyaI18n } from '../../lib/i18n';
import { Avatar } from '../ui/avatar';
import { Button } from '../ui/button';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { actionToast } from '../ui/action-toast';
import { DataGrid } from '../ui/data-grid';
import { DataGridCell, DataGridCellMenuTrigger } from '../ui/data-grid-cell';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { DotSeparator } from '../ui/dot-separator';
import { DataGridToolbar, type DataGridBulkAction } from '../ui/data-grid-toolbar';
import { EmptyState } from '../ui/empty-state';
import { FilterField, parseFilterDate, parseFilterNumber, type AppliedFilter, type FilterAttribute } from '../ui/filter-field';
import { TextField } from '../ui/text-field';
import { Search } from 'iconoir-react';

/** One facet of the list: becomes an attribute of the search filter. */
export type ListFacet =
  | { key: string; label: string; type: 'select'; options: { value: string; label: string }[]; searchable?: boolean; icon?: ReactNode }
  | { key: string; label: string; type: 'text'; placeholder?: string; icon?: ReactNode }
  | { key: string; label: string; type: 'number'; icon?: ReactNode }
  | { key: string; label: string; type: 'date'; range?: boolean; icon?: ReactNode };

/** An item of the row's "more" menu. */
export interface ListRowAction<Row> {
  label: string;
  icon?: ReactNode;
  /** Danger paints the menu item and the confirmation red. */
  tone?: 'neutral' | 'danger';
  separatorBefore?: boolean;
  /** Runs straight away, or after confirmation when `confirm` is set without its own handler. */
  onSelect?: (row: Row) => void;
  confirm?: {
    title: (row: Row) => ReactNode;
    description?: (row: Row) => ReactNode;
    /** Text the person types to unlock the action: the row's name, say. */
    typeToConfirm?: (row: Row) => string;
    confirmLabel?: string;
    cancelLabel?: string;
    confirmIcon?: ReactNode;
    onConfirm?: (row: Row) => void;
    /** After confirming, a toast with Undo instead of a final change. */
    undo?: {
      title: (row: Row) => string;
      description?: (row: Row) => string;
      icon?: ReactNode;
      onUndo?: (row: Row) => void;
    };
  };
}

export interface ListViewProps<Row> {
  columns?: ColumnDef<Row, unknown>[];
  data?: Row[];
  /** Column the free-text search filters. */
  primaryKey?: string;
  searchPlaceholder?: string;
  facets?: ListFacet[];
  bulkActions?: DataGridBulkAction<Row>[];
  rowActions?: ListRowAction<Row>[] | ((row: Row) => ListRowAction<Row>[]);
  getRowId?: (row: Row) => string;
  /** The row's name: menus, checkboxes and dialogs speak of it. */
  getRowLabel?: (row: Row) => string;
  /** What the list holds: names the table, the search and the count. */
  noun?: { one: string; many: string };
  loading?: boolean;
  emptyMessage?: ReactNode;
  ariaLabel?: string;
  getRowHref?: (row: Row) => string;
}

// ---- Seeded list: a team's users, shown when no columns and data are given.

interface SeedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'suspended' | 'invited';
}

const SEED_USERS: SeedUser[] = [
  { id: 'u1', name: 'Thea Marlow', email: 'thea@aether.photo', role: 'Owner', status: 'active' },
  { id: 'u2', name: 'Ian Hyde', email: 'ian@aether.photo', role: 'Admin', status: 'active' },
  { id: 'u3', name: 'Elio Sanz', email: 'elio@aether.photo', role: 'Member', status: 'active' },
  { id: 'u4', name: 'Phoebe Lark', email: 'phoebe@aether.photo', role: 'Billing', status: 'suspended' },
  { id: 'u5', name: 'Selin Arda', email: 'selin@aether.photo', role: 'Member', status: 'invited' },
];

const SEED_STATUS = {
  active: { label: 'Active', tone: 'success' },
  suspended: { label: 'Suspended', tone: 'danger' },
  invited: { label: 'Invited', tone: 'warning' },
} as const;

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');

const SEED_COLUMNS: ColumnDef<SeedUser, unknown>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { primary: true },
    cell: ({ row }) => (
      <DataGridCell
        kind="primary"
        value={row.original.name}
        secondary={row.original.email}
        secondaryMono
        leading={<Avatar size="sm" initials={initialsOf(row.original.name)} />}
      />
    ),
  },
  { accessorKey: 'role', header: 'Role', cell: ({ row }) => <DataGridCell kind="text" value={row.original.role} /> },
  {
    accessorKey: 'status',
    header: 'Status',
    meta: { kind: 'status' },
    cell: ({ row }) => {
      const s = SEED_STATUS[row.original.status];
      return <DataGridCell kind="status" tone={s.tone} label={s.label} />;
    },
  },
];

const SEED_FACETS: ListFacet[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    searchable: true,
    options: (Object.keys(SEED_STATUS) as SeedUser['status'][]).map((value) => ({ value, label: SEED_STATUS[value].label })),
  },
];

// ---- Filtering

const read = (row: unknown, key: string): unknown => (row && typeof row === 'object' ? (row as Record<string, unknown>)[key] : undefined);

function matches(value: unknown, facet: ListFacet, filters: AppliedFilter[]): boolean {
  switch (facet.type) {
    case 'select':
      // Several chips of one key widen the match (any of them).
      return filters.some((f) => String(value) === f.value);
    case 'text':
      return filters.every((f) => {
        const text = value == null ? '' : String(value);
        if (f.operator === 'is-present') return text !== '';
        if (f.operator === 'is-missing') return text === '';
        if (f.operator === 'equals') return text.toLocaleLowerCase() === f.value.toLocaleLowerCase();
        return text.toLocaleLowerCase().includes(f.value.toLocaleLowerCase());
      });
    case 'number':
      return filters.every((f) => {
        const n = typeof value === 'number' ? value : Number(value);
        if (Number.isNaN(n)) return false;
        const { min, max } = parseFilterNumber(f.value);
        return (min === undefined || n >= min) && (max === undefined || n <= max);
      });
    case 'date':
      return filters.every((f) => {
        const range = parseFilterDate(f.value);
        if (!range) return true;
        const d = value instanceof Date ? value : new Date(String(value));
        return !Number.isNaN(d.getTime()) && d >= range.from && d <= range.to;
      });
  }
}

function toAttribute(facet: ListFacet): FilterAttribute {
  switch (facet.type) {
    case 'select':
      return { key: facet.key, label: facet.label, type: 'select', options: facet.options, searchable: facet.searchable, icon: facet.icon };
    case 'text':
      return { key: facet.key, label: facet.label, type: 'text', placeholder: facet.placeholder, icon: facet.icon };
    case 'number':
      return { key: facet.key, label: facet.label, type: 'number', icon: facet.icon };
    case 'date':
      return { key: facet.key, label: facet.label, type: 'date', range: facet.range, icon: facet.icon };
  }
}

const capitalize = (s: string) => (s ? s[0]!.toLocaleUpperCase() + s.slice(1) : s);

/**
 * A reusable index screen: DataGrid with its toolbar, wired to search, facet
 * filters, optional bulk actions and a row menu with confirmation and undo.
 * Without columns and data it shows a seeded list of a team's users.
 */
export function ListView<Row>(props: ListViewProps<Row>) {
  const { t } = useTheyaI18n();
  const T = t.listScreen;
  const seeded = !props.columns || !props.data;

  const columns = (seeded ? SEED_COLUMNS : props.columns) as ColumnDef<Row, unknown>[];
  const data = (seeded ? SEED_USERS : props.data) as Row[];
  const facets = props.facets ?? (seeded ? SEED_FACETS : undefined);
  const primaryKey = props.primaryKey ?? (seeded ? 'name' : undefined);
  const noun = props.noun ?? (seeded ? { one: 'user', many: 'users' } : T.results);
  const getRowId = props.getRowId ?? (seeded ? ((r: Row) => (r as unknown as SeedUser).id) : undefined);
  const getRowLabel = props.getRowLabel ?? (seeded ? ((r: Row) => (r as unknown as SeedUser).name) : undefined);
  const { bulkActions, rowActions, loading, emptyMessage, getRowHref } = props;

  const placeholder = props.searchPlaceholder ?? T.search(noun.many);
  const ariaLabel = props.ariaLabel ?? capitalize(noun.many);

  const [query, setQuery] = useState('');
  const [applied, setApplied] = useState<AppliedFilter[]>([]);
  const [pending, setPending] = useState<{ action: ListRowAction<Row>; row: Row } | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return data.filter((row) => {
      if (q && primaryKey && !String(read(row, primaryKey) ?? '').toLocaleLowerCase().includes(q)) return false;
      for (const facet of facets ?? []) {
        const mine = applied.filter((f) => f.key === facet.key);
        if (mine.length && !matches(read(row, facet.key), facet, mine)) return false;
      }
      return true;
    });
  }, [data, query, applied, facets, primaryKey]);

  const filtered = query.trim() !== '' || applied.length > 0;
  const clearFilters = () => {
    setQuery('');
    setApplied([]);
  };

  const attributes = useMemo(() => (facets ?? []).map(toAttribute), [facets]);

  const run = (action: ListRowAction<Row>, row: Row) => {
    if (action.confirm) setPending({ action, row });
    else action.onSelect?.(row);
  };

  const confirmPending = () => {
    if (!pending) return;
    const { action, row } = pending;
    const c = action.confirm!;
    (c.onConfirm ?? action.onSelect)?.(row);
    if (c.undo) {
      const u = c.undo;
      actionToast({ title: u.title(row), description: u.description?.(row), icon: u.icon, onUndo: u.onUndo ? () => u.onUndo!(row) : undefined });
    }
  };

  const hasRowActions = typeof rowActions === 'function' || Boolean(rowActions?.length);

  // The row menu is its own column, always visible: on an index screen the
  // actions are the point, not a hover extra.
  const allColumns = useMemo<ColumnDef<Row, unknown>[]>(() => {
    if (!hasRowActions) return columns;
    const actionsColumn: ColumnDef<Row, unknown> = {
      id: 'actions',
      size: 56,
      enableSorting: false,
      meta: { control: true, kind: 'menu', pin: 'right' },
      header: () => <span className="sr-only">{t.dataGridText.actionsColumn}</span>,
      cell: ({ row }) => {
        const list = typeof rowActions === 'function' ? rowActions(row.original) : (rowActions ?? []);
        const name = getRowLabel?.(row.original);
        return (
          <DataGridCell kind="menu">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <DataGridCellMenuTrigger label={name} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {list.map((a, i) => (
                  <Fragment key={i}>
                    {a.separatorBefore && i > 0 && <DropdownMenuSeparator />}
                    <DropdownMenuItem tone={a.tone} onSelect={() => run(a, row.original)}>
                      {a.icon}
                      {a.label}
                    </DropdownMenuItem>
                  </Fragment>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </DataGridCell>
        );
      },
    };
    return [...columns, actionsColumn];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, rowActions, hasRowActions, getRowLabel, t]);

  const selectable = Boolean(bulkActions?.length);
  const countText = (
    <p aria-live="polite" aria-atomic="true" className="font-body text-body-m text-[var(--color-text-text-subtler)]">
      <span className="font-semibold tabular-nums text-[var(--color-text-text)]">{rows.length}</span> {rows.length === 1 ? noun.one : noun.many}
    </p>
  );
  // Next to "Select all" the count follows a dot, a step closer than the bar's gap.
  const count = selectable ? (
    <div className="-ms-1 flex items-center gap-3">
      <DotSeparator className="mx-0" />
      {countText}
    </div>
  ) : (
    countText
  );

  const search = facets?.length ? (
    <FilterField
      attributes={attributes}
      value={applied}
      onValueChange={setApplied}
      query={query}
      onQueryChange={setQuery}
      // Search filters as it is typed; Enter must not turn it into a chip.
      searchChips={false}
      placeholder={placeholder}
      aria-label={placeholder}
    />
  ) : (
    <TextField
      aria-label={placeholder}
      placeholder={placeholder}
      leftIcon={<Search />}
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-[25rem] max-w-full"
    />
  );

  const pendingConfirm = pending?.action.confirm;

  return (
    <>
      <DataGrid<Row>
        columns={allColumns}
        data={loading ? [] : rows}
        loading={loading}
        skeletonRows={10}
        getRowId={getRowId}
        getRowLabel={getRowLabel}
        getRowHref={getRowHref}
        ariaLabel={ariaLabel}
        enableSelection={selectable}
        selectAll="toolbar"
        toolbar={(table) => (
          <DataGridToolbar table={table} actions={bulkActions} idleLeft={loading ? undefined : count}>
            <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">{search}</div>
          </DataGridToolbar>
        )}
        emptyState={() =>
          filtered ? (
            <EmptyState
              filtered
              title={T.noMatches(noun.many)}
              filteredTitle={T.noMatches(noun.many)}
              description={T.noMatchesHint}
              filteredDescription={T.noMatchesHint}
              filteredAction={
                <Button size="xl" appearance="outlined" tone="secondary" onClick={clearFilters}>
                  {T.clearFilters}
                </Button>
              }
            />
          ) : (
            <EmptyState title={emptyMessage ?? T.empty(noun.many)} />
          )
        }
      />
      {pending && pendingConfirm && (
        <ConfirmDialog
          open
          onOpenChange={(open) => !open && setPending(null)}
          title={pendingConfirm.title(pending.row)}
          description={pendingConfirm.description?.(pending.row)}
          confirmValue={pendingConfirm.typeToConfirm?.(pending.row)}
          confirmLabel={pendingConfirm.confirmLabel ?? pending.action.label}
          cancelLabel={pendingConfirm.cancelLabel}
          confirmIcon={pendingConfirm.confirmIcon}
          tone={pending.action.tone === 'danger' ? 'danger' : 'neutral'}
          onConfirm={confirmPending}
        />
      )}
    </>
  );
}
