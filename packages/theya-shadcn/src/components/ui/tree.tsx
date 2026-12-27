'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { Folder, NavArrowRight, Page } from 'iconoir-react';
import { cn } from '../../lib/utils';

export interface TreeNode {
  /** Unique across the whole tree. */
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  children?: TreeNode[];
  disabled?: boolean;
  /** Text for type-ahead when the label is not a string. */
  textValue?: string;
}

export interface TreeProps extends Omit<ComponentProps<'ul'>, 'onSelect'> {
  items: TreeNode[];
  defaultExpandedIds?: string[];
  expandedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;
  defaultSelectedId?: string;
  selectedId?: string;
  onSelect?: (id: string, node: TreeNode) => void;
}

interface Flat {
  node: TreeNode;
  parentId: string | null;
  level: number;
  posinset: number;
  setsize: number;
}

const TYPEAHEAD_RESET_MS = 500;

/** Visible rows in reading order: children only under expanded parents. */
function visibleRows(items: TreeNode[], expanded: Set<string>): Flat[] {
  const out: Flat[] = [];
  const walk = (nodes: TreeNode[], parentId: string | null, level: number) => {
    nodes.forEach((node, i) => {
      out.push({ node, parentId, level, posinset: i + 1, setsize: nodes.length });
      if (node.children?.length && expanded.has(node.id)) walk(node.children, node.id, level + 1);
    });
  };
  walk(items, null, 1);
  return out;
}

function textOf(node: TreeNode) {
  return (node.textValue ?? (typeof node.label === 'string' ? node.label : '')).toLowerCase();
}

/**
 * An accessible tree with real hierarchy to expand and select in, after
 * the WAI-ARIA APG Tree View: one tab stop (roving tabindex), full
 * keyboard, type-ahead. Single selection.
 */
export function Tree({
  items,
  defaultExpandedIds = [],
  expandedIds,
  onExpandedChange,
  defaultSelectedId,
  selectedId,
  onSelect,
  className,
  ...props
}: TreeProps) {
  const baseId = useId();
  const [ownExpanded, setOwnExpanded] = useState<string[]>(defaultExpandedIds);
  const [ownSelected, setOwnSelected] = useState<string | undefined>(defaultSelectedId);
  const expandedList = expandedIds ?? ownExpanded;
  const selected = selectedId !== undefined ? selectedId : ownSelected;
  const expanded = useMemo(() => new Set(expandedList), [expandedList]);
  const rows = useMemo(() => visibleRows(items, expanded), [items, expanded]);
  const enabled = rows.filter((r) => !r.node.disabled);

  // The single tab stop: the selected row, else the first enabled visible row.
  const [focusId, setFocusId] = useState<string | undefined>(undefined);
  const tabStopId =
    (focusId && enabled.some((r) => r.node.id === focusId) && focusId) ||
    (selected && enabled.some((r) => r.node.id === selected) && selected) ||
    enabled[0]?.node.id;

  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const typed = useRef({ text: '', at: 0 });

  // Development warnings: no accessible name, duplicate ids.
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    if (!props['aria-label'] && !props['aria-labelledby']) {
      console.warn('[Theya] Tree has no accessible name: pass aria-label or aria-labelledby (4.1.2).');
    }
    const seen = new Set<string>();
    const check = (nodes: TreeNode[]) =>
      nodes.forEach((n) => {
        if (seen.has(n.id)) console.warn(`[Theya] Tree: duplicate node id "${n.id}".`);
        seen.add(n.id);
        if (n.children) check(n.children);
      });
    check(items);
  }, [items, props]);

  const setExpanded = useCallback(
    (next: string[]) => {
      if (expandedIds === undefined) setOwnExpanded(next);
      onExpandedChange?.(next);
    },
    [expandedIds, onExpandedChange],
  );

  const toggle = (id: string) => setExpanded(expanded.has(id) ? expandedList.filter((x) => x !== id) : [...expandedList, id]);

  const select = (node: TreeNode) => {
    if (selectedId === undefined) setOwnSelected(node.id);
    onSelect?.(node.id, node);
  };

  const moveTo = (id: string | undefined) => {
    if (!id) return;
    setFocusId(id);
    const el = itemRefs.current.get(id);
    el?.focus();
    el?.scrollIntoView({ block: 'nearest' });
  };

  const activate = (node: TreeNode) => {
    if (node.disabled) return;
    select(node);
    if (node.children?.length) toggle(node.id);
    moveTo(node.id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const current = enabled.findIndex((r) => r.node.id === (focusId ?? tabStopId));
    const row = enabled[current];
    if (!row) return;
    const isParent = Boolean(row.node.children?.length);
    const open = expanded.has(row.node.id);
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const right = rtl ? 'ArrowLeft' : 'ArrowRight';
    const left = rtl ? 'ArrowRight' : 'ArrowLeft';

    let handled = true;
    switch (event.key) {
      case 'ArrowDown':
        moveTo(enabled[current + 1]?.node.id);
        break;
      case 'ArrowUp':
        moveTo(enabled[current - 1]?.node.id);
        break;
      case 'Home':
        moveTo(enabled[0]?.node.id);
        break;
      case 'End':
        moveTo(enabled[enabled.length - 1]?.node.id);
        break;
      case right:
        if (isParent && !open) toggle(row.node.id);
        else if (isParent && open) moveTo(row.node.children!.find((c) => !c.disabled)?.id);
        break;
      case left:
        if (isParent && open) toggle(row.node.id);
        else if (row.parentId) moveTo(row.parentId);
        break;
      case 'Enter':
      case ' ':
        activate(row.node);
        break;
      default:
        handled = false;
        // Type-ahead: jump to the next row whose text starts with what was typed.
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const now = Date.now();
          typed.current.text = now - typed.current.at > TYPEAHEAD_RESET_MS ? event.key.toLowerCase() : typed.current.text + event.key.toLowerCase();
          typed.current.at = now;
          const query = typed.current.text;
          for (let step = 1; step <= enabled.length; step++) {
            const candidate = enabled[(current + step) % enabled.length];
            if (textOf(candidate.node).startsWith(query)) {
              moveTo(candidate.node.id);
              handled = true;
              break;
            }
          }
        }
    }
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const renderNodes = (nodes: TreeNode[], level: number): ReactNode =>
    nodes.map((node, i) => {
      const isParent = Boolean(node.children?.length);
      const open = isParent && expanded.has(node.id);
      const isSelected = node.id === selected;
      const labelId = `${baseId}-${node.id}-label`;
      return (
        <li
          key={node.id}
          ref={(el) => {
            if (el) itemRefs.current.set(node.id, el);
            else itemRefs.current.delete(node.id);
          }}
          role="treeitem"
          // The row's own label, not the computed content: a parent wraps its
          // children, and a computed name would read the whole folder.
          aria-labelledby={labelId}
          aria-expanded={isParent ? open : undefined}
          aria-selected={isSelected}
          aria-disabled={node.disabled || undefined}
          aria-level={level}
          aria-posinset={i + 1}
          aria-setsize={nodes.length}
          tabIndex={node.id === tabStopId ? 0 : -1}
          onFocus={(e) => {
            if (e.target === e.currentTarget) setFocusId(node.id);
          }}
          onClick={(e) => {
            e.stopPropagation();
            activate(node);
          }}
          className="group/item outline-none"
        >
          <div
            className={cn(
              'flex h-8 items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)] px-2 text-body-m text-[var(--color-text-text)]',
              'group-focus-visible/item:ring-2 group-focus-visible/item:ring-inset group-focus-visible/item:ring-[var(--color-focus-focus-ring)]',
              node.disabled
                ? 'cursor-not-allowed text-[var(--color-text-text-subtler)] opacity-60'
                : isSelected
                  ? 'bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-text-text-link-on-tonal)]'
                  : 'cursor-pointer hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
            )}
            style={{ paddingInlineStart: `calc(0.5rem + ${(level - 1) * 1}rem)` }}
          >
            {isParent ? (
              <NavArrowRight
                aria-hidden="true"
                className={cn(
                  'size-4 shrink-0 rtl:-scale-x-100 motion-safe:transition-transform',
                  open && 'rotate-90 rtl:-rotate-90',
                  isSelected ? 'text-[var(--color-text-text-link-on-tonal)]' : !node.disabled && 'text-[var(--color-icon-icon-subtle)]',
                )}
              />
            ) : (
              <span aria-hidden="true" className="size-4 shrink-0" />
            )}
            <span
              aria-hidden="true"
              className="flex shrink-0 items-center [&_svg]:size-4 [&_svg]:shrink-0"
            >
              {node.icon ?? (isParent ? <Folder /> : <Page />)}
            </span>
            <span id={labelId} className="min-w-0 flex-1 truncate">
              {node.label}
            </span>
          </div>
          {open && (
            <ul role="group" className="flex flex-col">
              {renderNodes(node.children!, level + 1)}
            </ul>
          )}
        </li>
      );
    });

  return (
    <ul data-slot="tree" role="tree" onKeyDown={onKeyDown} className={cn('flex flex-col', className)} {...props}>
      {renderNodes(items, 1)}
    </ul>
  );
}
