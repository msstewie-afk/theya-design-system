'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import type { ColumnFiltersState, Table as TanstackTable } from '@tanstack/react-table';
import { MoreVert, Xmark } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { announce } from '../../lib/announce';
import { Button, type ButtonProps } from './button';
import { Checkbox } from './checkbox';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu';
import { ConfirmDialog } from './confirm-dialog';
import { actionToast } from './action-toast';

/** Id of the checkbox column DataGrid adds when selection is on. */
export const SELECT_COLUMN_ID = '__select';

export interface DataGridBulkAction<TData> {
  label: string;
  icon?: ReactNode;
  /** Inline button look. Default a ghost button recoloured for the primary fill. */
  appearance?: ButtonProps['appearance'];
  /**
   * danger marks a destructive action: a danger item in the overflow menu
   * and a danger confirmation. The inline button stays uncoloured on purpose:
   * red on the primary fill fails contrast.
   */
  tone?: 'neutral' | 'danger';
  onSelect?: (rows: TData[]) => void;
  /** With stable ids, including rows the server hasn't loaded. */
  onSelectIds?: (ids: string[]) => void | Promise<void>;
  /** For a server-side "select all": every filtered row except these. Wins while that mode is on. */
  onSelectAllExcept?: (excludeIds: string[]) => void | Promise<void>;
  disabled?: (rows: TData[]) => boolean;
  disabledReason?: (rows: TData[]) => ReactNode;
  confirm?: {
    title: (count: number) => ReactNode;
    body?: (count: number) => ReactNode;
    description?: (count: number) => ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    typeToConfirm?: string;
    confirmIcon?: ReactNode;
    onConfirm?: (rows: TData[]) => void;
    undo?: {
      title: (count: number) => string;
      description?: (count: number) => string;
      icon?: ReactNode;
      onUndo?: () => void;
    };
  };
}

export interface DataGridToolbarProps<TData> extends Omit<ComponentProps<'div'>, 'children'> {
  /** The live table from DataGrid's toolbar render prop. */
  table: TanstackTable<TData>;
  actions?: DataGridBulkAction<TData>[];
  /** A hard cap on inline action buttons, even with room to spare. */
  maxVisible?: number;
  selectAllLabel?: ReactNode;
  selectAllTooltip?: ReactNode;
  /** Below this width (px) at rest, the "Select all" label gives way to a bare checkbox. Default 160. */
  minTrailingWidth?: number;
  clearLabel?: string;
  /** At rest, next to the checkbox: a result count, say. */
  idleLeft?: ReactNode;
  /** At rest, on the right: usually a search filter. */
  children?: ReactNode;
  /** Flat, for a bar at the bottom of a card. */
  embedded?: boolean;
  /** Server "select all", option 1: resolve the ids of every filtered row. */
  resolveAllRowIds?: (filters: ColumnFiltersState) => Promise<string[]>;
  /** Total rows under the current filters (server list). */
  allRowsCount?: number;
  /**
   * Server "select all", option 2: "every filtered row except these". Passing
   * the prop at all turns the mode on; null means not selected.
   */
  selectAllScope?: { excludeIds: string[] } | null;
  onSelectAllScopeChange?: (scope: { excludeIds: string[] } | null) => void;
}

/**
 * The bar above a DataGrid with selection. One box, two states: at rest a
 * surface with "select all" and usually a filter; with a selection it fills
 * with the primary colour and shows the count, bulk actions and Clear. The
 * checkbox stays in place, and the table below doesn't jump.
 */
export function DataGridToolbar<TData>({
  table,
  actions = [],
  maxVisible,
  selectAllLabel,
  selectAllTooltip,
  minTrailingWidth = 160,
  clearLabel,
  idleLeft,
  children,
  embedded = false,
  resolveAllRowIds,
  allRowsCount,
  selectAllScope,
  onSelectAllScopeChange,
  className,
  ...props
}: DataGridToolbarProps<TData>) {
  const { t } = useTheyaI18n();
  const scopeMode = selectAllScope !== undefined;
  const selection = table.getState().rowSelection;
  const selectedIds = Object.keys(selection).filter((k) => selection[k]);
  const loadedRows = table.getCoreRowModel().rows;
  const selectedRows = table.getSelectedRowModel().rows.map((r) => r.original);

  const count = scopeMode && selectAllScope ? Math.max(0, (allRowsCount ?? loadedRows.length) - selectAllScope.excludeIds.length) : selectedIds.length;
  const active = count > 0;
  const pageRows = table.getRowModel().rows;
  const allOnPage = pageRows.length > 0 && pageRows.every((r) => r.getIsSelected());
  const someOnPage = pageRows.some((r) => r.getIsSelected());
  const checked: boolean | 'indeterminate' = scopeMode && selectAllScope ? (selectAllScope.excludeIds.length ? 'indeterminate' : true) : allOnPage ? true : someOnPage || active ? 'indeterminate' : false;

  const [resolving, setResolving] = useState(false);

  // Scope mode: keep the table's own selection filled for loaded rows that
  // have no entry yet (a fresh page), never overwriting an explicit choice.
  useEffect(() => {
    if (!scopeMode || !selectAllScope) return;
    const sel = table.getState().rowSelection;
    const missing = loadedRows.filter((r) => !(r.id in sel) && !selectAllScope.excludeIds.includes(r.id));
    if (missing.length) table.setRowSelection((old) => ({ ...old, ...Object.fromEntries(missing.map((r) => [r.id, true])) }));
  }, [scopeMode, selectAllScope, loadedRows, table]);

  // Scope mode: unticking a loaded row becomes an exclusion, re-ticking removes it.
  const lastSelection = useRef(selection);
  useEffect(() => {
    if (!scopeMode || !selectAllScope) {
      lastSelection.current = selection;
      return;
    }
    const before = lastSelection.current;
    lastSelection.current = selection;
    let exclude = [...selectAllScope.excludeIds];
    let changed = false;
    for (const r of loadedRows) {
      const was = before[r.id];
      const now = selection[r.id];
      if (was && !now && !exclude.includes(r.id)) {
        exclude.push(r.id);
        changed = true;
      } else if (!was && now && exclude.includes(r.id)) {
        exclude = exclude.filter((x) => x !== r.id);
        changed = true;
      }
    }
    if (changed) onSelectAllScopeChange?.({ excludeIds: exclude });
  }, [selection, scopeMode, selectAllScope, loadedRows, onSelectAllScopeChange]);

  const selectAll = async () => {
    if (scopeMode) {
      if (selectAllScope) {
        onSelectAllScopeChange?.(null);
        table.resetRowSelection(true);
      } else {
        onSelectAllScopeChange?.({ excludeIds: [] });
        table.setRowSelection(Object.fromEntries(loadedRows.map((r) => [r.id, true])));
      }
      return;
    }
    if (resolveAllRowIds && !active) {
      setResolving(true);
      try {
        const ids = await resolveAllRowIds(table.getState().columnFilters);
        table.setRowSelection(Object.fromEntries(ids.map((id) => [id, true])));
      } finally {
        setResolving(false);
      }
      return;
    }
    table.toggleAllPageRowsSelected(!allOnPage);
  };

  const clear = () => {
    if (scopeMode) onSelectAllScopeChange?.(null);
    table.resetRowSelection(true);
  };

  // Focus: the two states are different subtrees, so a switch would unmount
  // the focused control. If focus was inside, put it on the checkbox, which
  // sits in the same place in both states.
  const root = useRef<HTMLDivElement>(null);
  const checkbox = useRef<HTMLButtonElement>(null);
  const hadFocus = useRef(false);
  useEffect(() => {
    // Only recover focus that the switch itself dropped (the focused control
    // unmounted, so focus fell to the body). Focus that already moved on, e.g.
    // to a row checkbox the user just toggled, stays where it is (2.4.3, 3.2.2).
    const lost = !document.activeElement || document.activeElement === document.body;
    if (hadFocus.current && lost) checkbox.current?.focus();
  }, [active]);
  // A press outside the toolbar means the user went elsewhere, even where the
  // browser doesn't focus the pressed control (Safari buttons and checkboxes).
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) hadFocus.current = false;
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, []);
  const onFocusIn = () => (hadFocus.current = true);
  const onFocusOut = (e: FocusEvent) => {
    const to = e.relatedTarget as Node | null;
    if (to && !root.current?.contains(to)) hadFocus.current = false;
  };

  // Announce the count on every change, the first selection included: the
  // count lives in a bar that mounts already filled, and a live region
  // mounted full is usually not read (4.1.3). Delayed ~0.7 s so the row's
  // checkbox and the table around it finish speaking first (VoiceOver).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    announce(active ? t.dataGridText.selectedCount(count) : t.dataGridText.selectionCleared, 'polite', { delay: 700 });
  }, [count, active, t]);

  // Rest: the label gives way to a bare checkbox on a narrow bar.
  // The label is measured on an invisible mirror: measuring the live one would flip-flop.
  const [narrow, setNarrow] = useState(false);
  const labelMirror = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const check = () => {
      const cs = getComputedStyle(el);
      const inner = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const labelWidth = labelMirror.current?.offsetWidth ?? 0;
      // 16px: the gap between the label and the trailing content.
      setNarrow(inner - labelWidth - 16 < minTrailingWidth);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [minTrailingWidth]);

  const label = selectAllLabel ?? t.dataGridText.selectAll;
  const box = (
    <Checkbox
      ref={checkbox}
      checked={checked}
      disabled={resolving}
      onCheckedChange={selectAll}
      aria-label={typeof label === 'string' ? label : t.dataGridText.selectAll}
      // On the primary fill the bar is data-surface="primary": the checkbox takes its on-primary look from there.
    />
  );
  const boxWithTip = selectAllTooltip ? (
    // Stays while hovered; Escape closes it without moving the pointer (1.4.13).
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">{box}</span>
      </TooltipTrigger>
      <TooltipContent>{selectAllTooltip}</TooltipContent>
    </Tooltip>
  ) : (
    box
  );

  // No selection column: the bar is just a count and a filter.
  const selectable = table.getAllLeafColumns().some((c) => c.id === SELECT_COLUMN_ID);

  return (
    <div data-slot="data-grid-toolbar"
      ref={root}
      data-state={active ? 'selected' : 'default'}
      // On the primary fill, controls inside switch to their on-primary colours.
      data-surface={active ? 'primary' : undefined}
      onFocus={onFocusIn}
      onBlur={onFocusOut}
      className={cn(
        // One box for both states: same padding, border, minimum height and
        // the scroll gutter on the box, so the bar never jumps a pixel.
        // The bar's checkbox sits over the rows' boxes (issue #253): from md the
        // selector cells are px-5, so md:pl-5; below md the stacked rows pull
        // their box in with -ms-2 (issue #112), and so does the bar.
        'flex min-h-[calc(2px+16px+40px)] items-center overflow-x-auto px-4 py-2 md:pl-5 max-md:[&_[role=checkbox]]:-ms-2',
        active ? 'gap-2' : 'gap-3',
        !embedded && 'rounded-[var(--size-border-radius-border-radius-2xl)] border',
        active
          ? 'border-transparent bg-[var(--color-bg-primary-bg-primary)] text-[var(--color-text-text-on-primary)] shadow-elevation-md'
          : 'border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]',
        className,
      )}
      {...props}
    >
      {active ? (
        <>
          <span className="flex shrink-0 items-center gap-2 text-body-m">
            {boxWithTip}
            <span className="inline-block min-w-[10ch] whitespace-nowrap tabular-nums">{t.dataGridText.selectedCount(count)}</span>
          </span>
          <BulkActions actions={actions} rows={selectedRows} ids={selectedIds} scope={scopeMode ? selectAllScope ?? null : null} count={count} maxVisible={maxVisible} />
          <Button
            size="xl"
            appearance="ghost"
            iconOnly
            aria-label={clearLabel ?? t.dataGridText.clearSelection}
            onClick={clear}
            className="-ms-1 !size-[var(--size-size-control-size-control-xl)] shrink-0 !px-0 [&_svg]:size-[var(--size-icon-icon-sm)] text-[var(--color-text-text-on-primary)] rounded-[var(--size-border-radius-border-radius-md)] [&_svg]:!text-[var(--color-icon-icon-on-primary)] hover:bg-[var(--color-bg-primary-on-primary-hover)] active:bg-[var(--color-bg-primary-on-primary-pressed)] focus-visible:ring-[var(--color-focus-focus-ring-on-primary)]"
          >
            <Xmark />
          </Button>
        </>
      ) : (
        <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2">
          {selectable && (
            <div ref={labelMirror} aria-hidden="true" className="pointer-events-none invisible fixed top-0 start-0 flex items-center gap-2 font-body text-body-m font-medium whitespace-nowrap">
              <span className="size-4 shrink-0" />
              {label}
            </div>
          )}
          {selectable && (
            <label className="flex shrink-0 items-center gap-2 text-body-m">
              {boxWithTip}
              <span className={cn(narrow && 'sr-only')} aria-hidden="true">
                {label}
              </span>
            </label>
          )}
          {idleLeft}
          {children && <div className="ms-auto flex min-w-0 max-w-full flex-1 items-center justify-end gap-2">{children}</div>}
        </div>
      )}
    </div>
  );
}

function BulkActions<TData>({
  actions,
  rows,
  ids,
  scope,
  count,
  maxVisible,
}: {
  actions: DataGridBulkAction<TData>[];
  rows: TData[];
  ids: string[];
  scope: { excludeIds: string[] } | null;
  count: number;
  maxVisible?: number;
}) {
  const { t } = useTheyaI18n();
  const bar = useRef<HTMLDivElement>(null);
  const mirror = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(actions.length);
  const [confirming, setConfirming] = useState<DataGridBulkAction<TData> | null>(null);

  // How many inline: each action is measured on an invisible mirror (measuring
  // the live labels would be circular) against the bar's real width.
  useLayoutEffect(() => {
    const measure = () => {
      const width = bar.current?.clientWidth ?? 0;
      const items = Array.from(mirror.current?.children ?? []) as HTMLElement[];
      const more = items[items.length - 1]?.offsetWidth ?? 36;
      let used = 0;
      let n = 0;
      for (let i = 0; i < actions.length; i++) {
        const w = (items[i]?.offsetWidth ?? 0) + 4;
        const rest = i < actions.length - 1 ? more + 4 : 0;
        if (used + w + rest > width) break;
        used += w;
        n++;
      }
      setFit(maxVisible !== undefined ? Math.min(n, maxVisible) : n);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (bar.current) ro.observe(bar.current);
    return () => ro.disconnect();
  }, [actions.length, maxVisible]);

  const run = async (a: DataGridBulkAction<TData>) => {
    if (scope && a.onSelectAllExcept) await a.onSelectAllExcept(scope.excludeIds);
    else if (a.onSelectIds) await a.onSelectIds(ids);
    else a.onSelect?.(rows);
  };

  const start = (a: DataGridBulkAction<TData>) => {
    if (a.confirm) setConfirming(a);
    else void run(a);
  };

  const confirmed = (a: DataGridBulkAction<TData>) => {
    a.confirm?.onConfirm?.(rows);
    void run(a);
    const undo = a.confirm?.undo;
    if (undo) actionToast({ title: undo.title(count), description: undo.description?.(count), icon: undo.icon, onUndo: undo.onUndo });
  };

  // One tab stop for the cluster; arrows move between actions.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const buttons = Array.from(bar.current?.querySelectorAll<HTMLButtonElement>('[data-bulk-item]') ?? []);
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const fwd = (e.key === 'ArrowRight') !== rtl;
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : (i + (fwd ? 1 : -1) + buttons.length) % buttons.length;
    buttons.forEach((b, k) => (b.tabIndex = k === next ? 0 : -1));
    buttons[next]?.focus();
  };

  const inline = actions.slice(0, fit);
  const overflow = actions.slice(fit);
  const onPrimary =
    'gap-[var(--size-size4)] px-[var(--size-padding-padding-md)] [&_svg]:size-[var(--size-icon-icon-sm)] text-[var(--color-text-text-on-primary)] rounded-[var(--size-border-radius-border-radius-md)] [&_svg]:!text-[var(--color-icon-icon-on-primary)] hover:bg-[var(--color-bg-primary-on-primary-hover)] active:bg-[var(--color-bg-primary-on-primary-pressed)] focus-visible:ring-[var(--color-focus-focus-ring-on-primary)]';

  return (
    <div ref={bar} role="toolbar" aria-label={t.dataGridText.bulkActions} onKeyDown={onKeyDown} className="relative flex min-w-0 flex-1 items-center justify-end gap-1">
      <div ref={mirror} aria-hidden="true" className="invisible absolute flex gap-1 whitespace-nowrap">
        {actions.map((a, i) => (
          <Button key={i} size="xl" appearance="ghost" leftIcon={a.icon} tabIndex={-1} className="gap-[var(--size-size4)] px-[var(--size-padding-padding-md)] [&_svg]:size-[var(--size-icon-icon-sm)]">
            {a.label}
          </Button>
        ))}
        <Button size="xl" appearance="ghost" iconOnly tabIndex={-1} className="!size-[var(--size-size-control-size-control-xl)] !px-0">
          <MoreVert />
        </Button>
      </div>
      {inline.map((a, i) => {
        const off = a.disabled?.(rows) ?? false;
        const button = (
          <Button
            data-bulk-item
            tabIndex={i === 0 ? 0 : -1}
            size="xl"
            appearance={a.appearance ?? 'ghost'}
            leftIcon={a.icon}
            softDisabled={off}
            onClick={() => !off && start(a)}
            className={cn((a.appearance ?? 'ghost') === 'ghost' && onPrimary, 'shrink-0')}
          >
            {a.label}
          </Button>
        );
        return off && a.disabledReason ? (
          <Tooltip key={a.label}>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent>{a.disabledReason(rows)}</TooltipContent>
          </Tooltip>
        ) : (
          <span key={a.label} className="contents">
            {button}
          </span>
        );
      })}
      {overflow.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button data-bulk-item tabIndex={inline.length === 0 ? 0 : -1} size="xl" appearance="ghost" iconOnly aria-label={t.dataGridText.moreActions} className={cn(onPrimary, '!size-[var(--size-size-control-size-control-xl)] !px-0')}>
              <MoreVert />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {overflow.map((a) => {
              const off = a.disabled?.(rows) ?? false;
              const reason = off ? a.disabledReason?.(rows) : undefined;
              return (
                <DropdownMenuItem key={a.label} tone={a.tone} disabled={off} title={typeof reason === 'string' ? reason : undefined} onSelect={() => start(a)}>
                  {a.icon}
                  {a.label}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {confirming?.confirm && (
        <ConfirmDialog
          open
          onOpenChange={(o) => !o && setConfirming(null)}
          tone={confirming.tone === 'danger' ? 'danger' : 'neutral'}
          title={confirming.confirm.title(count)}
          description={confirming.confirm.description?.(count)}
          confirmLabel={confirming.confirm.confirmLabel}
          cancelLabel={confirming.confirm.cancelLabel}
          confirmValue={confirming.confirm.typeToConfirm}
          confirmIcon={confirming.confirm.confirmIcon}
          onConfirm={() => confirmed(confirming)}
        >
          {confirming.confirm.body?.(count)}
        </ConfirmDialog>
      )}
    </div>
  );
}
