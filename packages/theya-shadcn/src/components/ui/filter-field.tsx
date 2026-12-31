'use client';

import { useState, useRef, useId, useMemo, useEffect } from 'react';
import type { ReactNode, KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { DateRange } from 'react-day-picker';
import { ArrowLeft, Type, List, Calendar as CalendarDaysIcon, Hashtag, Search, FilterList, Check } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import { TextField } from './text-field';
import { NumberField } from './number-field';
import { FieldError } from './field';
import { Calendar } from './calendar';
import { Chip, ChipRemove } from './chip';
import { Kbd } from './kbd';
import { StatusDot, type StatusTone } from './status-dot';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from './command';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Popover, PopoverAnchor, PopoverContent } from './popover';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * One compact field combining keyword search and attribute-based
 * filtering, with a two-step popover: step one lists "search for…" plus
 * the attributes; step two is the chosen attribute's value editor.
 *
 * Built on Theya's Popover (Radix). Pointer/focus events inside the
 * field itself are not treated as "outside", so typing or clicking a
 * chip never closes it. Focus moves into the value editor whenever step
 * two appears — via onOpenAutoFocus when the popover opens straight into
 * it, and via an effect on activeKey when step two replaces step one in
 * an already-open popover.
 *
 * Step one is a plain role="listbox"/"option" list (not Command): the
 * field's own input must keep focus throughout, and Command expects to
 * own the input it navigates from. Step two's searchable select does use
 * Command — that's a separate query over the attribute's own options.
 */
export interface FilterFieldOption {
  value: string;
  label: string;
  tone?: StatusTone;
}

export type FilterAttribute =
  | { key: string; label: string; type: 'text'; placeholder?: string; operators?: boolean; icon?: ReactNode }
  | { key: string; label: string; type: 'select'; options: FilterFieldOption[]; multiple?: boolean; searchable?: boolean; icon?: ReactNode }
  | { key: string; label: string; type: 'date'; range?: boolean; icon?: ReactNode }
  | { key: string; label: string; type: 'number'; icon?: ReactNode };

export interface AppliedFilter {
  key: string;
  value: string;
  operator?: TextFilterOperator;
}

export type TextFilterOperator = 'contains' | 'equals' | 'is-present' | 'is-missing';

const RANGE_SEPARATOR = '..';

const ATTRIBUTE_ICON = { text: Type, select: List, date: CalendarDaysIcon, number: Hashtag } as const;

/** First focusable control in the value editor, skipping its back button. */
const EDITOR_FOCUS_TARGET =
  'input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), button:not([disabled]):not([data-filter-back])';

/** Reserved AppliedFilter.key for a committed search query. */
export const FILTER_FIELD_SEARCH_KEY = '__search__';

function toISODate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function fromISODate(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return undefined;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function encodeDate(selection: Date | DateRange | undefined): string {
  if (!selection) return '';
  if (selection instanceof Date) return toISODate(selection);
  if (!selection.from) return '';
  const from = toISODate(selection.from);
  const to = selection.to ? toISODate(selection.to) : from;
  return to === from ? from : `${from}${RANGE_SEPARATOR}${to}`;
}

function decodeDate(value: string): DateRange | undefined {
  const [from, to] = value.split(RANGE_SEPARATOR);
  const start = from ? fromISODate(from) : undefined;
  if (!start) return undefined;
  return { from: start, to: to ? fromISODate(to) : undefined };
}

/** Parse a `date` filter value into inclusive local-time bounds. */
export function parseFilterDate(value: string): { from: Date; to: Date } | undefined {
  const decoded = decodeDate(value);
  if (!decoded?.from) return undefined;
  const from = new Date(decoded.from);
  from.setHours(0, 0, 0, 0);
  const to = new Date(decoded.to ?? decoded.from);
  to.setHours(23, 59, 59, 999);
  return { from, to };
}

function parseNumberPart(part: string | undefined): number | undefined {
  if (!part || part.trim() === '') return undefined;
  const parsed = Number(part);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function encodeNumberRange(min: number | undefined, max: number | undefined): string {
  return `${min ?? ''}${RANGE_SEPARATOR}${max ?? ''}`;
}

function decodeNumberRange(value: string): { min: number | undefined; max: number | undefined } {
  const [minRaw, maxRaw] = value.split(RANGE_SEPARATOR);
  return { min: parseNumberPart(minRaw), max: parseNumberPart(maxRaw) };
}

/** Parse a `number` filter value into its bounds — either side undefined when open-ended. */
export function parseFilterNumber(value: string): { min: number | undefined; max: number | undefined } {
  return decodeNumberRange(value);
}

export interface FilterFieldProps {
  attributes: FilterAttribute[];
  value?: AppliedFilter[];
  defaultValue?: AppliedFilter[];
  onValueChange?: (value: AppliedFilter[]) => void;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  placeholder?: string;
  addLabel?: string;
  attributeLabel?: string;
  emptyMessage?: string;
  /** Lead-in for the free-text search row in the dropdown ("Search for" "query"). Defaults to the locale's `filterField.searchFor`. */
  searchLabel?: string;
  /**
   * What Enter on the "Search for" row does. `true` (default): the text becomes a search chip and
   * the field clears. `false`: the text stays in the field and the dropdown closes, for a parent
   * that filters on `query` as it is typed (ListView) and has nowhere to keep a search chip.
   */
  searchChips?: boolean;
  applyLabel?: string;
  disabled?: boolean;
  align?: 'start' | 'center' | 'end';
  id?: string;
  className?: string;
  inputClassName?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

export function FilterField({
  attributes,
  value,
  defaultValue,
  onValueChange,
  query,
  defaultQuery,
  onQueryChange,
  placeholder,
  addLabel,
  attributeLabel,
  emptyMessage,
  searchLabel,
  searchChips = true,
  applyLabel,
  disabled,
  align = 'start',
  id,
  className,
  inputClassName,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: FilterFieldProps) {
  const { t, locale } = useTheyaI18n();
  if (placeholder === undefined) placeholder = t.filterField.placeholder;
  if (addLabel === undefined) addLabel = t.filterField.add;
  if (attributeLabel === undefined) attributeLabel = t.filterField.attribute;
  if (emptyMessage === undefined) emptyMessage = t.filterField.noAttributes;
  if (searchLabel === undefined) searchLabel = t.filterField.searchFor;
  if (applyLabel === undefined) applyLabel = t.filterField.apply;
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<AppliedFilter[]>(defaultValue ?? []);
  const filters = isControlled ? value! : internal;

  const isQueryControlled = query !== undefined;
  const [internalQuery, setInternalQuery] = useState(defaultQuery ?? '');
  const text = isQueryControlled ? query! : internalQuery;

  const [open, setOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [textOperator, setTextOperator] = useState<TextFilterOperator>('contains');
  const textOperatorNeedsValue = textOperator !== 'is-present' && textOperator !== 'is-missing';
  const [dateDraft, setDateDraft] = useState<DateRange | undefined>(undefined);
  const [numberDraft, setNumberDraft] = useState<{ min: number | undefined; max: number | undefined }>({ min: undefined, max: undefined });
  // Apply on an empty range used to do nothing at all (WCAG 3.3.1): now both
  // fields turn invalid and a message says what's missing, until one changes.
  const [rangeEmpty, setRangeEmpty] = useState(false);
  const rangeErrorId = useId();
  useEffect(() => setRangeEmpty(false), [numberDraft]);
  const inputRef = useRef<HTMLInputElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  // A pointer down outside the field: that close leaves focus where it went.
  const interactedOutsideRef = useRef(false);
  const listboxId = useId();
  const [activeOption, setActiveOption] = useState(0);
  const optionListboxId = useId();
  const editorRef = useRef<HTMLDivElement>(null);
  const [chipsSelected, setChipsSelected] = useState(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dateFormat = useMemo(
    () => new Intl.DateTimeFormat(mounted ? locale : 'en-US', { dateStyle: 'medium', timeZone: mounted ? undefined : 'UTC' }),
    [mounted, locale],
  );

  const byKey = useMemo(() => {
    const map = new Map<string, FilterAttribute>();
    for (const attribute of attributes) map.set(attribute.key, attribute);
    return map;
  }, [attributes]);

  const active = activeKey != null ? byKey.get(activeKey) : undefined;

  const normalizedQuery = text.trim();
  const filteredAttributes = useMemo(() => {
    if (!normalizedQuery) return attributes;
    const q = normalizedQuery.toLowerCase();
    return attributes.filter((attribute) => attribute.label.toLowerCase().includes(q));
  }, [attributes, normalizedQuery]);

  // The "Search for" row (index 0) is disabled while the query is empty,
  // so highlighting starts on the first attribute instead of on a row
  // that Enter can't act on.
  const firstActiveRow = normalizedQuery ? 0 : 1;
  const [activeRow, setActiveRow] = useState(firstActiveRow);
  useEffect(() => {
    setActiveRow(firstActiveRow);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- firstActiveRow derives from normalizedQuery
  }, [normalizedQuery, open, activeKey]);
  const optionId = (index: number) => `${listboxId}-option-${index}`;
  const stepOneOpen = open && activeKey === null;
  // The arrow keys move REAL focus into the list and back (GitHub-filter
  // style). The usual combobox pattern — focus stays in the input and
  // aria-activedescendant points at the row — made VoiceOver in Safari
  // swallow every letter after the first, while the same page's plain
  // search inputs typed fine (hand checks, 2026-12-13).
  const rowEls = () =>
    Array.from(document.getElementById(listboxId)?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? []);
  const onRowKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const rows = rowEls();
    const index = rows.indexOf(event.currentTarget);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      rows[Math.min(index + 1, rows.length - 1)]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (index <= 0) inputRef.current?.focus();
      else rows[index - 1]?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.click();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closePopover();
      inputRef.current?.focus();
    } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      // Typing goes on in the field: focus moves before the character is
      // inserted, so the letter lands in the input.
      inputRef.current?.focus();
    }
  };
  // Step one has no Radix dismissable layer, so close it ourselves when the
  // pointer or focus leaves the field (the inline list is inside the wrapper).
  useEffect(() => {
    if (!stepOneOpen) return;
    const away = (event: Event) => {
      const target = event.target as Node | null;
      if (target && fieldRef.current && !fieldRef.current.contains(target)) closePopover();
    };
    document.addEventListener('pointerdown', away, true);
    document.addEventListener('focusin', away, true);
    return () => {
      document.removeEventListener('pointerdown', away, true);
      document.removeEventListener('focusin', away, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- closePopover is stable enough per open cycle
  }, [stepOneOpen]);

  const setFilters = (next: AppliedFilter[]) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };
  const setQuery = (next: string) => {
    if (!isQueryControlled) setInternalQuery(next);
    onQueryChange?.(next);
  };

  const displayValue = (key: string, raw: string) => {
    const attribute = byKey.get(key);
    if (attribute?.type === 'select') return attribute.options.find((o) => o.value === raw)?.label ?? raw;
    if (attribute?.type === 'date') {
      const decoded = decodeDate(raw);
      if (!decoded?.from) return raw;
      return decoded.to ? `${dateFormat.format(decoded.from)} – ${dateFormat.format(decoded.to)}` : dateFormat.format(decoded.from);
    }
    if (attribute?.type === 'number') {
      const { min, max } = decodeNumberRange(raw);
      if (min == null && max == null) return raw;
      if (min != null && max != null) return `${min} – ${max}`;
      return min != null ? `${min}+` : `≤${max}`;
    }
    return raw;
  };

  // Operator words come from the locale dictionary, the same strings the
  // operator Select shows, so chips and the value field's label match it.
  const operatorLabel = (operator: TextFilterOperator) =>
    ({
      contains: t.filterField.contains,
      equals: t.filterField.equals,
      'is-present': t.filterField.isPresent,
      'is-missing': t.filterField.isMissing,
    })[operator];

  const chipLabel = (filter: AppliedFilter) =>
    filter.operator
      ? `${byKey.get(filter.key)?.label ?? filter.key}: ${operatorLabel(filter.operator)}${filter.value ? ` ${displayValue(filter.key, filter.value)}` : ''}`
      : `${byKey.get(filter.key)?.label ?? filter.key}: ${displayValue(filter.key, filter.value)}`;

  const closePopover = () => {
    setOpen(false);
    setActiveKey(null);
    setDraft('');
    setTextOperator('contains');
    setDateDraft(undefined);
    setNumberDraft({ min: undefined, max: undefined });
  };

  const applyFilter = (key: string, raw: string, keepOpen = false, operator?: TextFilterOperator) => {
    const attribute = byKey.get(key);
    const next = raw.trim();
    const isPresenceOperator = operator === 'is-present' || operator === 'is-missing';
    if (!attribute || (!next && !isPresenceOperator)) return;

    if (attribute.type === 'select' && attribute.multiple) {
      const applied = filters.some((f) => f.key === key && f.value === next);
      setFilters(applied ? filters.filter((f) => !(f.key === key && f.value === next)) : [...filters, { key, value: next }]);
      return;
    }

    setFilters([...filters.filter((f) => f.key !== key), { key, value: isPresenceOperator ? '' : next, ...(operator ? { operator } : {}) }]);
    if (!keepOpen) closePopover();
  };

  const removeAt = (index: number) => {
    setChipsSelected(false);
    setFilters(filters.filter((_, i) => i !== index));
  };

  const commitSearch = () => {
    const next = normalizedQuery;
    if (!next) return;
    if (!searchChips) {
      // The parent already filters on the query: keep it and just close the dropdown.
      closePopover();
      inputRef.current?.focus();
      return;
    }
    setChipsSelected(false);
    setFilters([...filters, { key: FILTER_FIELD_SEARCH_KEY, value: next }]);
    setQuery('');
    setActiveRow(1);
    inputRef.current?.focus();
  };

  const openStep = (key: string) => {
    setChipsSelected(false);
    const attribute = byKey.get(key);
    const current = filters.find((f) => f.key === key);
    const applied = current?.value;
    setDraft(attribute?.type === 'text' ? (applied ?? '') : '');
    setTextOperator(current?.operator ?? 'contains');
    setDateDraft(attribute?.type === 'date' && applied ? decodeDate(applied) : undefined);
    setNumberDraft(attribute?.type === 'number' && applied ? decodeNumberRange(applied) : { min: undefined, max: undefined });
    setActiveOption(0);
    setActiveKey(key);
  };

  const focusEditor = () => {
    editorRef.current?.querySelector<HTMLElement>(EDITOR_FOCUS_TARGET)?.focus();
  };

  // Covers step two opening while the popover was ALREADY open (a mouse
  // click on an attribute row) — onOpenAutoFocus below only fires on the
  // closed→open edge, not on this later activeKey change.
  const wasOpenRef = useRef(open);
  useEffect(() => {
    const openedJustNow = open && !wasOpenRef.current;
    wasOpenRef.current = open;
    // A closed->open jump straight into step two (a chip click while the
    // popover was shut) is that same transition, already handled by the
    // onOpenAutoFocus prop below — skip it here to avoid double-handling.
    if (!open || activeKey == null || openedJustNow) return;
    focusEditor();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- focusEditor only reads a ref
  }, [activeKey, open]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    const isSelectAll = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a';
    if (isSelectAll && filters.length > 0) {
      event.preventDefault();
      setChipsSelected(true);
      return;
    }
    if (chipsSelected) {
      if (event.key === 'Backspace' || event.key === 'Delete') {
        event.preventDefault();
        setFilters([]);
        setChipsSelected(false);
        return;
      }
      setChipsSelected(false);
    }
    if (event.key === 'Backspace' && text === '' && filters.length > 0) {
      event.preventDefault();
      removeAt(filters.length - 1);
      return;
    }
    if (!open || activeKey !== null) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closePopover();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const rows = rowEls();
      (event.key === 'ArrowDown' ? rows[0] : rows[rows.length - 1])?.focus();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      commitSearch();
    }
  };

  // Step one (the attribute list) is NOT a Radix popover: while any Radix
  // popover is open, Radix mounts portalled content plus two focusable,
  // nameless focus-guard spans on <body>, and with VoiceOver in Safari a
  // letter was inserted into the field only while all of that was closed,
  // whatever ARIA was stripped (hand checks, 2026-12-13). The list is a plain
  // positioned block inside the field wrapper; it never takes focus, so it
  // needs none of the popover focus handling. Step two, the value editor
  // that takes focus, stays a Radix popover.
  return (
    <Popover
      open={open && activeKey !== null}
      onOpenChange={(next) => {
        if (next) {
          interactedOutsideRef.current = false;
          setOpen(true);
          setChipsSelected(false);
          return;
        }
        closePopover();
      }}
    >
      <PopoverAnchor data-slot="filter-field" asChild>
        <div
          ref={fieldRef}
          data-disabled={disabled || undefined}
          className={cn(
            'relative flex min-h-[var(--size-size-control-size-control-2xl)] w-[25rem] max-w-full shrink flex-wrap items-center gap-1',
            'rounded-[var(--theme-radius-field,var(--size-border-radius-border-radius-lg))] border border-solid p-1',
            'border-[var(--color-border-border)] bg-[var(--color-bg-input-bg-input)] shadow-field',
            'transition-[border-color,box-shadow] duration-standard ease-enter motion-reduce:transition-none',
            'hover:not-data-[disabled]:border-[var(--color-border-border-primary)]',
            'focus-within:border-[var(--color-border-border-primary)]',
            'focus-within:focus-ring',
            disabled && 'cursor-not-allowed bg-[var(--color-bg-neutral-bg-neutral-subtler)] opacity-70',
            className,
          )}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !disabled) {
              event.preventDefault();
              inputRef.current?.focus();
              setOpen(true);
            }
          }}
        >
          {/* The input stays a plain textbox: combobox ARIA on it broke typing
              under VoiceOver in Safari (13.12, accepted deviation for 4.1.2,
              issue #81). This button only says whether the attribute list is
              open and which list it opens (4.1.2); focus still goes to the
              input, and Escape puts it back there. */}
          <button
            type="button"
            aria-label={addLabel}
            aria-expanded={stepOneOpen}
            aria-controls={stepOneOpen ? listboxId : undefined}
            disabled={disabled}
            onClick={() => {
              if (stepOneOpen) closePopover();
              else {
                setActiveKey(null);
                setOpen(true);
              }
              inputRef.current?.focus();
            }}
            className={cn(
              'grid size-6 shrink-0 place-items-center rounded-[var(--size-border-radius-border-radius-md)] text-[var(--color-icon-icon-subtle)]',
              'transition-colors duration-standard ease-enter motion-reduce:transition-none',
              'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] hover:text-[var(--color-icon-icon)]',
              'focus-visible:outline-none focus-visible:focus-ring',
              'disabled:pointer-events-none',
            )}
          >
            <FilterList width={16} height={16} aria-hidden="true" />
          </button>

          {filters.map((filter, index) => {
            const isSearch = filter.key === FILTER_FIELD_SEARCH_KEY;
            const label = isSearch ? filter.value : chipLabel(filter);
            return (
              <Chip
                key={`${filter.key}-${filter.value}-${index}`}
                // Inside-input chip (this field renders as a bordered
                // input surface, same as Combobox) — always size="sm".
                size="sm"
                interactive={!isSearch}
                // Clicking a chip opens its editor; it isn't a toggle, so no
                // aria-pressed ("toggle button, not pressed" before).
                toggleable={false}
                disabled={disabled}
                className={chipsSelected ? 'shadow-[0_0_0_2px_var(--color-border-border-primary)]' : undefined}
                aria-label={isSearch ? undefined : label}
                onClick={
                  isSearch || disabled
                    ? undefined
                    : () => {
                        openStep(filter.key);
                        setOpen(true);
                      }
                }
                onKeyDown={
                  isSearch || disabled
                    ? undefined
                    : (event) => {
                        if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                          event.preventDefault();
                          openStep(filter.key);
                          setOpen(true);
                        }
                      }
                }
              >
                {isSearch && <Search width={14} height={14} aria-hidden="true" />}
                <span className="min-w-0 truncate">{label}</span>
                <ChipRemove
                  aria-label={isSearch ? t.filterField.removeSearch(String(filter.value)) : t.filterField.removeFilter(String(label))}
                  tabIndex={disabled ? -1 : 0}
                  disabled={disabled}
                  onClick={() => {
                    removeAt(index);
                    inputRef.current?.focus();
                  }}
                />
              </Chip>
            );
          })}

          <input
            ref={inputRef}
            id={id}
            type="text"
            // "search" in name keeps iCloud Passwords from offering credentials here;
            // it ignores autoComplete="off" and the data-*-ignore hints.
            name="filter-search"
            autoComplete="off"
            data-1p-ignore="true"
            data-lpignore="true"
            data-bwignore="true"
            data-form-type="other"
            value={text}
            disabled={disabled}
            placeholder={filters.length > 0 ? undefined : placeholder}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onClick={() => setOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              if (!open) setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            onBlur={() => setChipsSelected(false)}
            // A plain text field on purpose, no combobox semantics: with
            // role="combobox" + aria-expanded/-controls/-activedescendant,
            // VoiceOver in Safari swallowed every letter after the first,
            // while plain search inputs on the same pages typed fine (hand
            // checks, 2026-12-13). The arrow keys move real focus into the
            // list instead, so screen readers hear the rows natively.
            aria-label={ariaLabel ?? placeholder}
            aria-labelledby={ariaLabelledby}
            aria-describedby={ariaDescribedby}
            className={cn(
              'h-6 w-auto min-w-10 flex-1 border-0 bg-transparent px-0 py-0 outline-none',
              'font-body text-body-m text-[var(--color-text-text)] placeholder:text-[var(--color-text-text-placeholder)]',
              'disabled:bg-transparent disabled:opacity-100',
              inputClassName,
            )}
          />

          <span className="sr-only" role="status">
            {chipsSelected
              ? t.filterField.selectedHint(filters.length)
              : filters.length === 0
                ? t.filterField.none
                : t.filterField.applied(filters.length)}
          </span>
          {/* "No attributes" lives here, next to the field and always mounted, not
              in the list: inside the listbox VoiceOver counted it as an item
              ("list, 2 items" with one row), and a live region that appears
              together with the popover is often not read. */}
          <span className="sr-only" role="status">
            {stepOneOpen && filteredAttributes.length === 0 ? emptyMessage : ''}
          </span>
          {stepOneOpen && (
            <div
              className={cn(
                'absolute inset-x-0 top-full z-popover mt-1 overflow-hidden',
                'rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--overlay-border,var(--color-border-border))]',
                'bg-[var(--color-bg-surface-bg-surface-overlay)] text-[var(--color-text-text)] shadow-overlay',
              )}
            >
              <div id={listboxId} role="listbox" aria-label={attributeLabel} className="max-h-64 overflow-y-auto p-1">
                <div
                  id={optionId(0)}
                  role="option"
                  aria-selected={activeRow === 0}
                  aria-disabled={normalizedQuery === '' || undefined}
                  tabIndex={normalizedQuery === '' ? undefined : -1}
                  onMouseEnter={() => setActiveRow(0)}
                  onFocus={() => setActiveRow(0)}
                  onKeyDown={onRowKeyDown}
                  onClick={commitSearch}
                  className={cn(
                    'flex cursor-default select-none items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)]',
                    'px-3 py-2 font-body text-body-s outline-none',
                    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-[var(--color-icon-icon-subtle)]',
                    normalizedQuery === ''
                      ? 'pointer-events-none text-[var(--color-text-text-subtler)] opacity-70'
                      : cn('cursor-pointer text-[var(--color-text-text)]', activeRow === 0 && 'bg-[var(--color-bg-neutral-bg-neutral-subtle)]'),
                  )}
                >
                  <Search width={16} height={16} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{normalizedQuery === '' ? searchLabel : `${searchLabel} "${normalizedQuery}"`}</span>
                  <Kbd className="ms-auto shrink-0">Enter</Kbd>
                </div>
                {filteredAttributes.map((attribute, index) => {
                  const Icon = ATTRIBUTE_ICON[attribute.type];
                  const isActiveRow = activeRow === index + 1;
                  return (
                    <div
                      key={attribute.key}
                      id={optionId(index + 1)}
                      role="option"
                      aria-selected={isActiveRow}
                      tabIndex={-1}
                      onMouseEnter={() => setActiveRow(index + 1)}
                      onFocus={() => setActiveRow(index + 1)}
                      onKeyDown={onRowKeyDown}
                      onClick={() => openStep(attribute.key)}
                      className={cn(
                        'flex cursor-pointer select-none items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)]',
                        'px-3 py-2 font-body text-body-s text-[var(--color-text-text)] outline-none',
                        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-[var(--color-icon-icon-subtle)]',
                        isActiveRow && 'bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                      )}
                    >
                      {attribute.icon ?? <Icon width={16} height={16} aria-hidden="true" />}
                      <span className="min-w-0 truncate">{attribute.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </PopoverAnchor>

      <PopoverContent
        align={align}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          focusEditor();
        }}
        onFocusOutside={(event) => {
          if (fieldRef.current?.contains(event.target as Node)) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          if (fieldRef.current?.contains(event.target as Node)) event.preventDefault();
          else interactedOutsideRef.current = true;
        }}
        // A keyboard close (Escape, a filter applied) puts focus back in the
        // field's input, where typing goes on. Radix's default sent it to the
        // "Add filter" button even when the list was opened by typing
        // (a11y-auto keyboard model, 2026-11-12).
        onCloseAutoFocus={(event) => {
          if (interactedOutsideRef.current) return;
          event.preventDefault();
          inputRef.current?.focus();
        }}
        // A fixed 320px for the list and every editor (the calendar sizes itself):
        // with w-fit the popover jumped between steps and grew as you typed (the
        // clear button widened the field). 320 = 12 + 136 operator + 8 + 152 value + 12.
        className={cn('max-h-[var(--radix-popover-content-available-height)] overflow-y-auto p-0', active?.type === 'date' ? 'w-auto' : 'w-80 max-w-[var(--radix-popover-trigger-width)]')}
      >
        {active === undefined ? null : (
          <div ref={editorRef}>
            <div className="flex items-center gap-1 border-b border-solid border-[var(--color-border-border-subtler)] p-2">
              <button
                type="button"
                aria-label={t.filterField.back}
                data-filter-back=""
                onClick={() => {
                  setActiveKey(null);
                  setDraft('');
                  inputRef.current?.focus();
                }}
                className={cn(
                  'grid size-6 shrink-0 place-items-center rounded-[var(--size-border-radius-border-radius-md)] text-[var(--color-icon-icon-subtle)]',
                  'transition-colors duration-standard ease-enter motion-reduce:transition-none',
                  'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] hover:text-[var(--color-icon-icon)]',
                  'focus-visible:outline-none focus-visible:focus-ring',
                )}
              >
                <ArrowLeft width={16} height={16} aria-hidden="true" className="rtl:-scale-x-100" />
              </button>
              <span className="min-w-0 truncate font-body text-body-s font-medium text-[var(--color-text-text)]">{active.label}</span>
            </div>

            {active.type === 'text' ? (
              // Editors on the 4px grid (Maria, 2026-10-23): 12px padding, 12px from the
              // fields to Apply; Apply md is 32px, the same height as the sm fields. The header's 8px puts the back
              // arrow's icon (16 in a 24 button) on the same 12px edge as the content.
              <div className="flex flex-col gap-3 p-3">
                <div className="flex items-center gap-2">
                  {active.operators && (
                    <Select heightSize="sm" value={textOperator} onValueChange={(v) => setTextOperator(v as TextFilterOperator)}>
                      <SelectTrigger className={cn('shrink-0', textOperatorNeedsValue ? 'w-[8.5rem]' : 'w-full')} aria-label={t.filterField.operator(String(active.label))}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="contains">{t.filterField.contains}</SelectItem>
                        <SelectItem value="equals">{t.filterField.equals}</SelectItem>
                        <SelectItem value="is-present">{t.filterField.isPresent}</SelectItem>
                        <SelectItem value="is-missing">{t.filterField.isMissing}</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                  {(!active.operators || textOperatorNeedsValue) && (
                    <TextField
                      value={draft}
                      placeholder={active.operators ? t.filterField.valuePlaceholder : (active.placeholder ?? t.filterField.containsPlaceholder)}
                      aria-label={`${active.label} ${operatorLabel(textOperator).toLowerCase()}`}
                      onChange={(event) => setDraft(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          event.preventDefault();
                          applyFilter(active.key, draft, false, active.operators ? textOperator : undefined);
                        }
                      }}
                      widthSize="full"
                      heightSize="sm"
                    />
                  )}
                </div>
                <div className="flex justify-end">
                  <Button
                    appearance="filled"
                    tone="primary"
                    size="md"
                    disabled={textOperatorNeedsValue && draft.trim() === ''}
                    onClick={() => applyFilter(active.key, draft, false, active.operators ? textOperator : undefined)}
                  >
                    {applyLabel}
                  </Button>
                </div>
              </div>
            ) : active.type === 'select' && active.searchable === false ? (
              <div
                id={optionListboxId}
                role="listbox"
                aria-label={active.label}
                aria-multiselectable={active.multiple || undefined}
                tabIndex={0}
                aria-activedescendant={`${optionListboxId}-${activeOption}`}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault();
                    setActiveOption((i) => Math.min(i + 1, active.options.length - 1));
                  } else if (event.key === 'ArrowUp') {
                    event.preventDefault();
                    setActiveOption((i) => Math.max(i - 1, 0));
                  } else if (event.key === 'Enter') {
                    event.preventDefault();
                    const option = active.options[activeOption];
                    if (option) applyFilter(active.key, option.value);
                  }
                }}
                className="max-h-64 overflow-y-auto p-1 outline-none"
              >
                {active.options.map((option, index) => (
                  <div
                    key={option.value}
                    id={`${optionListboxId}-${index}`}
                    role="option"
                    aria-selected={filters.some((f) => f.key === active.key && f.value === option.value)}
                    onMouseEnter={() => setActiveOption(index)}
                    onClick={() => applyFilter(active.key, option.value)}
                    className={cn(
                      'flex cursor-default select-none items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)]',
                      'px-3 py-2 font-body text-body-s text-[var(--color-text-text)] outline-none',
                      index === activeOption && 'bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                    )}
                  >
                    {option.tone && <StatusDot tone={option.tone} aria-hidden="true" />}
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                    {filters.some((f) => f.key === active.key && f.value === option.value) && <Check width={14} height={14} aria-hidden="true" />}
                  </div>
                ))}
              </div>
            ) : active.type === 'select' ? (
              <Command label={t.filterField.search(String(active.label))}>
                <CommandInput placeholder={t.filterField.search(String(active.label))} />
                <CommandList className="max-h-64 p-1">
                  <CommandEmpty>{t.filterField.noOptions}</CommandEmpty>
                  {active.options.map((option) => (
                    <CommandItem key={option.value} value={option.value} keywords={[option.label]} onSelect={() => applyFilter(active.key, option.value)}>
                      {option.tone && <StatusDot tone={option.tone} aria-hidden="true" />}
                      <span className="min-w-0 flex-1 truncate">{option.label}</span>
                      {filters.some((f) => f.key === active.key && f.value === option.value) && <Check width={14} height={14} aria-hidden="true" />}
                    </CommandItem>
                  ))}
                </CommandList>
              </Command>
            ) : active.type === 'number' ? (
              <div className="flex flex-col gap-3 p-3">
                {/* Min and Max side by side: label 4px above its field, 8px between the
                    two, 12px around: 12 + 144 + 8 + 144 + 12 = the popover's 320. */}
                <div className="grid grid-cols-2 gap-2">
                  <NumberField
                    value={numberDraft.min}
                    onValueChange={(min) => setNumberDraft((prev) => ({ ...prev, min }))}
                    // Visible "Min"/"Max" (WCAG 3.3.2): a placeholder disappears once you type.
                    label={t.filterField.min}
                    heightSize="sm"
                    widthSize="full"
                    aria-label={t.filterField.minimum(String(active.label))}
                    aria-invalid={rangeEmpty || undefined}
                    aria-describedby={rangeEmpty ? rangeErrorId : undefined}
                    decrementLabel={t.filterField.decreaseMin(String(active.label))}
                    incrementLabel={t.filterField.increaseMin(String(active.label))}
                  />
                  <NumberField
                    value={numberDraft.max}
                    onValueChange={(max) => setNumberDraft((prev) => ({ ...prev, max }))}
                    label={t.filterField.max}
                    heightSize="sm"
                    widthSize="full"
                    aria-label={t.filterField.maximum(String(active.label))}
                    aria-invalid={rangeEmpty || undefined}
                    aria-describedby={rangeEmpty ? rangeErrorId : undefined}
                    decrementLabel={t.filterField.decreaseMax(String(active.label))}
                    incrementLabel={t.filterField.increaseMax(String(active.label))}
                  />
                </div>
                <FieldError id={rangeErrorId}>{rangeEmpty ? t.filterField.rangeEmpty : null}</FieldError>
                <div className="flex justify-end">
                  <Button
                    appearance="filled"
                    tone="primary"
                    size="md"
                    // Not disabled on an empty draft: NumberField commits typed
                    // text on blur, so a typed "3" only lands here when this
                    // click blurs the field — a disabled Apply swallowed that
                    // first click. An empty range gets a message instead.
                    onClick={() => {
                      if (numberDraft.min == null && numberDraft.max == null) {
                        setRangeEmpty(true);
                        return;
                      }
                      applyFilter(active.key, encodeNumberRange(numberDraft.min, numberDraft.max));
                    }}
                  >
                    {applyLabel}
                  </Button>
                </div>
              </div>
            ) : active.range ? (
              <Calendar
                mode="range"
                selected={dateDraft}
                onSelect={(next) => {
                  setDateDraft(next);
                  if (next?.from) applyFilter(active.key, encodeDate(next), true);
                }}
              />
            ) : (
              <Calendar
                mode="single"
                selected={dateDraft?.from}
                onSelect={(next) => {
                  if (next) applyFilter(active.key, encodeDate(next));
                }}
              />
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
