'use client';

import { useState, useRef, useId, useMemo, useEffect, useLayoutEffect } from 'react';
import type { ReactNode, KeyboardEvent } from 'react';
import { NavArrowDown, Check, Xmark, Plus } from 'iconoir-react';
import { TruncatedText } from './truncated-text';
import { cn } from '../../lib/utils';
import { Spinner } from './spinner';
import { Popover, PopoverAnchor, PopoverContent } from './popover';
import { Chip, ChipRemove } from './chip';
import { ScrollArea } from './scroll-area';
import { Tooltip, TooltipTrigger, TooltipContent } from './tooltip';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * Theya's searchable picker: a text input that filters a listbox, built
 * on Theya's Popover (Radix has no combobox primitive, and cmdk is
 * avoided on purpose). Single mode commits one value; `multiple` mode
 * collects values as inside-input chips.
 *
 * Multiple mode keeps the field one line high (Figma, approved 11.12.2026):
 * the chips that fit, then a filled "+N" chip for the rest. At least one
 * chip is always shown, truncated in a narrow field; while a query is
 * typed the chips collapse further so the query keeps ~80px. Backspace in
 * an empty query removes the last value, hidden ones included. The open
 * list keeps every option in place; selected ones are tinted, with a check
 * on the left and a × hint on the right, and the whole row toggles.
 * Read-only fields still wrap and show every chip.
 *
 * Not included yet: animated chip add/remove/reorder.
 */
export interface ComboboxOption {
  value: string;
  label: string;
  /** Additional terms included in the default local match. */
  keywords?: string[];
  disabled?: boolean;
  /** A second, quieter line under the label (an office's street address). */
  description?: string;
  /** Group heading this option sits under ("Big cities"). Options of one group should be adjacent. */
  group?: string;
}

/** A row at the end of the list that runs an action instead of picking a value ("Choose on the map"). */
export interface ComboboxFooterAction {
  label: ReactNode;
  onSelect: () => void;
  icon?: ReactNode;
}

interface ComboboxCommonProps {
  options: ComboboxOption[];
  /**
   * The input's purpose for autofill, e.g. "country-name", "organization",
   * "email" (WCAG 1.3.5). Default "off": the browser's own suggestion list
   * would cover this one.
   */
  autoComplete?: string;
  /** Matches TextField's own heightSize: 'md' (40px, body-m), 'sm' (32px, body-s) or 'lg' (48px, body-m, 16px inset; list rows from 44px that wrap instead of truncating, list up to 320px) — the dropdown's own text size follows it too. */
  heightSize?: 'md' | 'sm' | 'lg';
  /** A last row that runs an action, reached with the arrow keys like an option (FUME T5.6: "Choose on the map"). */
  footerAction?: ComboboxFooterAction;
  /**
   * `full` (default) fills its container. `fit`: single mode only — as wide as
   * the longest option label (or the placeholder) plus the field chrome, so the
   * width tells what goes in (issue #172). Every label is laid out invisibly in
   * the input's grid cell: no measuring, no jump as the value changes.
   */
  widthSize?: 'full' | 'fit';
  placeholder?: string;
  emptyMessage?: ReactNode;
  loading?: boolean;
  loadingMessage?: ReactNode;
  /** Allow the current input to be committed even if it matches no option. */
  allowCreate?: boolean;
  /** In multiple mode, commit the current input as a chip when space or comma is typed. */
  createOnDelimiter?: boolean;
  /** Label for the create-option row in multiple mode. Defaults to `Create "{query}"`. */
  createOptionLabel?: (query: string) => ReactNode;
  createOptionIcon?: ReactNode;
  clearLabel?: string;
  /** Accessible label for the chevron button that opens the list. */
  chevronLabel?: string;
  showClear?: boolean;
  /** Shows the chevron button that opens the list. Hidden when `readOnly`. Default `true`. */
  showChevron?: boolean;
  disabled?: boolean;
  /** Presentation-only: muted fill, no hover, no chevron/clear/chip-remove. Chips always wrap. */
  readOnly?: boolean;
  id?: string;
  className?: string;
  contentClassName?: string;
  renderOption?: (option: ComboboxOption) => ReactNode;
  renderChip?: (option: ComboboxOption) => ReactNode;
  filter?: (option: ComboboxOption, query: string) => boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-describedby'?: string;
}

export type ComboboxSingleProps = ComboboxCommonProps & {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export type ComboboxMultipleProps = ComboboxCommonProps & {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

export type ComboboxProps = ComboboxSingleProps | ComboboxMultipleProps;

function defaultFilter(option: ComboboxOption, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const candidates = [option.label, ...(option.keywords ?? [])];
  return candidates.some((c) => {
    const lc = c.toLowerCase();
    if (lc.startsWith(q)) return true;
    return lc.split(/[^a-z0-9]+/i).some((word) => word.startsWith(q));
  });
}

export function Combobox(props: ComboboxProps) {
  const { t } = useTheyaI18n();
  // A wrapper (TimeField) names the root after itself: findings are attributed by data-slot.
  const slot = (props as { 'data-slot'?: string })['data-slot'] ?? 'combobox';
  const {
    options,
    placeholder = t.combobox.placeholder,
    heightSize = 'md',
    widthSize = 'full',
    emptyMessage = t.common.noResults,
    loading = false,
    loadingMessage = t.common.loading,
    allowCreate = false,
    createOnDelimiter = false,
    createOptionLabel = t.combobox.create,
    createOptionIcon = <Plus width={14} height={14} />,
    clearLabel = t.combobox.clear,
    chevronLabel = t.combobox.open,
    showClear = false,
    showChevron = true,
    footerAction,
    disabled = false,
    readOnly = false,
    id,
    autoComplete = 'off',
    className,
    contentClassName,
    renderOption,
    renderChip,
    filter = defaultFilter,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedby,
  } = props;
  const multiple = props.multiple === true;
  const fit = widthSize === 'fit' && !multiple;
  // Single mode, leaving the field with typed text that isn't the value (#203):
  // one matching option → it is selected; none or several → the text stays and
  // the field says to choose from the list. Before, the text silently went
  // back to the old value ("Ger" + Tab left "Bulgaria"). Escape still reverts.
  const [unmatched, setUnmatched] = useState(false);
  const isInvalid = ariaInvalid === true || ariaInvalid === 'true' || unmatched;
  const unmatchedId = useId();

  const isControlled = props.value !== undefined;
  const [internalSingle, setInternalSingle] = useState((!multiple ? (props as ComboboxSingleProps).defaultValue : undefined) ?? '');
  const [internalMultiple, setInternalMultiple] = useState<string[]>((multiple ? (props as ComboboxMultipleProps).defaultValue : undefined) ?? []);
  const currentSingle = !multiple ? ((isControlled ? (props as ComboboxSingleProps).value : internalSingle) ?? '') : '';
  const currentMultiple = multiple ? ((isControlled ? (props as ComboboxMultipleProps).value : internalMultiple) ?? []) : [];

  const selectedSingleOption = options.find((o) => o.value === currentSingle);
  const selectedMultipleOptions = currentMultiple
    .map((v) => options.find((o) => o.value === v) ?? (allowCreate ? { value: v, label: v } : undefined))
    .filter((o): o is ComboboxOption => Boolean(o));
  // Text the single-mode input shows for the committed value: the option's
  // label, or the raw value itself when free text is allowed.
  const committedText = selectedSingleOption?.label ?? (allowCreate && currentSingle ? currentSingle : '');

  const [open, setOpen] = useState(false);
  // Start with the selected option's label already in the field — the
  // sync effect below used to fill it a frame later, so a preselected
  // Combobox/TimeField/DateTimePicker first painted empty.
  const [query, setQuery] = useState(() => (multiple ? '' : committedText));
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const fieldRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  // How many chips fit on the single line; the rest fold into "+N".
  const [visibleCount, setVisibleCount] = useState(Number.POSITIVE_INFINITY);
  const [fieldWidth, setFieldWidth] = useState(0);
  const showClearControl = showClear && !readOnly;
  const showChevronControl = showChevron && !readOnly;

  // Keep the keyboard highlight visible: ArrowDown past the visible rows
  // used to move the highlight out of view without scrolling the list.
  useEffect(() => {
    if (!open) return;
    document.getElementById(`${listId}-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, open]);

  // Sync the visible text with the committed value when NOT actively
  // editing (closed) — mirrors it, but never fights the user's own
  // in-progress typing while the popup is open.
  // A new committed value (a pick, or a controlled reset by the parent)
  // ends the unmatched state, so the field mirrors that value again.
  useEffect(() => {
    setUnmatched(false);
  }, [currentSingle]);

  useEffect(() => {
    if (open || unmatched) return;
    setQuery(multiple ? '' : committedText);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSingle, open, multiple, unmatched]);

  const collapse = multiple && !readOnly;
  const clearVisible = showClearControl && (currentSingle !== '' || currentMultiple.length > 0);
  const controlCount = (clearVisible ? 1 : 0) + (showChevronControl ? 1 : 0);
  const chipKey = selectedMultipleOptions.map((o) => o.value).join('\u0000');
  const typing = query.length > 0;

  useEffect(() => {
    if (!collapse || !fieldRef.current || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => setFieldWidth(entries[0].contentRect.width));
    ro.observe(fieldRef.current);
    return () => ro.disconnect();
  }, [collapse]);

  // Fit the chips into one line. The hidden measuring row renders every
  // chip plus a "+N" chip at their natural widths; take the longest prefix
  // that leaves room for "+N" (when something is hidden) and the input.
  useLayoutEffect(() => {
    if (!collapse) return;
    const row = measureRef.current;
    const field = fieldRef.current;
    if (!row || !field) return;
    const n = selectedMultipleOptions.length;
    const kids = Array.from(row.children) as HTMLElement[];
    if (n === 0 || kids.length !== n + 1) {
      setVisibleCount(n);
      return;
    }
    const cs = getComputedStyle(field);
    const available = field.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const gap = parseFloat(getComputedStyle(row).columnGap) || 4;
    const widths = kids.slice(0, n).map((k) => k.getBoundingClientRect().width);
    const countWidth = kids[n].getBoundingClientRect().width;
    // The input keeps room for the caret at rest and ~80px for a query.
    const inputMin = typing ? 80 : 24;
    let next = 1;
    let sum = 0;
    for (let k = 1; k <= n; k++) {
      sum += widths[k - 1] + (k > 1 ? gap : 0);
      const used = sum + (k < n ? gap + countWidth : 0) + gap + inputMin;
      if (used <= available) next = k;
      else break;
    }
    setVisibleCount(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapse, chipKey, typing, fieldWidth, heightSize, controlCount]);

  const shownChips = collapse ? selectedMultipleOptions.slice(0, Math.max(1, visibleCount)) : selectedMultipleOptions;
  const hiddenChips = collapse ? selectedMultipleOptions.slice(shownChips.length) : [];
  const hiddenLabels = hiddenChips.map((o) => String(o.label)).join(', ');

  const notifySingle = (next: string) => {
    if (!isControlled) setInternalSingle(next);
    (props as ComboboxSingleProps).onValueChange?.(next);
  };
  const notifyMultiple = (next: string[]) => {
    if (!isControlled) setInternalMultiple(next);
    (props as ComboboxMultipleProps).onValueChange?.(next);
  };

  const filtered = useMemo(() => {
    // Multiple mode keeps selected options in the list, in place, so they
    // can be toggled off there too.
    if (!query) return options;
    return options.filter((o) => filter(o, query));
  }, [options, query, filter]);

  const trimmedQuery = query.trim();
  const hasExactMatch = trimmedQuery.length > 0 && filtered.some((o) => o.label.toLowerCase() === trimmedQuery.toLowerCase());
  const showCreateRow = allowCreate && multiple && trimmedQuery.length > 0 && !hasExactMatch;
  const items: ComboboxOption[] = showCreateRow ? [{ value: trimmedQuery, label: trimmedQuery }, ...filtered] : filtered;

  // The footer action is the row after the options (index items.length).
  const footerIndex = items.length;
  const lastIndex = footerAction ? footerIndex : items.length - 1;
  const runFooter = () => {
    setOpen(false);
    footerAction?.onSelect();
  };
  const lg = heightSize === 'lg';

  const commitSingle = (option: ComboboxOption) => {
    setUnmatched(false);
    notifySingle(option.value);
    setQuery(option.label);
    setOpen(false);
    inputRef.current?.focus();
  };

  const addChip = (option: ComboboxOption) => {
    if (currentMultiple.includes(option.value)) return;
    notifyMultiple([...currentMultiple, option.value]);
    setQuery('');
    setActiveIndex(0);
  };

  const removeChipAt = (index: number) => {
    notifyMultiple(currentMultiple.filter((_, i) => i !== index));
  };

  // A row click / Enter in multiple mode toggles the value.
  const toggleChip = (option: ComboboxOption) => {
    if (currentMultiple.includes(option.value)) notifyMultiple(currentMultiple.filter((v) => v !== option.value));
    else addChip(option);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, lastIndex));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (footerAction && activeIndex === footerIndex) {
        runFooter();
        return;
      }
      const item = items[activeIndex];
      // Disabled options are skipped by pointer (pointer-events-none) but
      // Enter used to commit them anyway when the highlight landed on one.
      if (item && !item.disabled) {
        if (multiple) toggleChip(item);
        else commitSingle(item);
      } else if (allowCreate && !multiple) {
        notifySingle(query);
        setOpen(false);
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
      setUnmatched(false);
      if (!multiple) setQuery(committedText);
    } else if (
      multiple &&
      createOnDelimiter &&
      allowCreate &&
      (e.key === ' ' || e.key === ',') &&
      trimmedQuery.length > 0
    ) {
      e.preventDefault();
      const existing = options.find((o) => o.label.toLowerCase() === trimmedQuery.toLowerCase());
      addChip(existing ?? { value: trimmedQuery, label: trimmedQuery });
    } else if (multiple && e.key === 'Backspace' && query === '' && currentMultiple.length > 0) {
      removeChipAt(currentMultiple.length - 1);
    }
  };

  // The popup closing by Tab or an outside click (not Escape, not a pick).
  const handleOpenChange = (next: boolean) => {
    if (!next && !multiple && !allowCreate) {
      const q = query.trim();
      if (q && q !== committedText) {
        const hits = options.filter((o) => !o.disabled && filter(o, q));
        const pick = hits.find((o) => o.label.toLowerCase() === q.toLowerCase()) ?? (hits.length === 1 ? hits[0] : undefined);
        if (pick) {
          notifySingle(pick.value);
          setQuery(pick.label);
          setUnmatched(false);
        } else setUnmatched(true);
      } else {
        // Left without typing (or with the committed label back): the
        // field shows the committed value again, so it is not unmatched.
        setUnmatched(false);
      }
    }
    setOpen(next);
  };

  const inputEl = (
    <input
      ref={inputRef}
      id={id}
      autoComplete={autoComplete}
      role="combobox"
      aria-expanded={open}
      aria-controls={listId}
      aria-autocomplete="list"
      // Tells assistive tech which option the arrow keys highlighted —
      // focus stays in the input, so without this the highlight was
      // visual only and screen readers announced nothing on ArrowDown.
      aria-activedescendant={open && !loading && (items[activeIndex] || (footerAction && activeIndex === footerIndex)) ? `${listId}-${activeIndex}` : undefined}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-invalid={unmatched ? true : ariaInvalid}
      aria-describedby={[ariaDescribedby, unmatched ? unmatchedId : undefined].filter(Boolean).join(' ') || undefined}
      tabIndex={readOnly ? -1 : 0}
      disabled={disabled}
      readOnly={readOnly}
      placeholder={multiple ? (selectedMultipleOptions.length === 0 ? placeholder : undefined) : placeholder}
      value={query}
      onFocus={() => {
        if (readOnly || disabled) return;
        setOpen(true);
        // Opening via focus/click (not typing) should show the full
        // option list, not filter it down to the currently displayed
        // label — query otherwise still holds that label from the
        // sync effect above, collapsing the list to near-one match.
        if (!multiple) setQuery('');
      }}
      onChange={(e) => {
        const next = e.target.value;
        setQuery(next);
        setUnmatched(false);
        setActiveIndex(0);
        if (!open) setOpen(true);
        if (!multiple && allowCreate) notifySingle(next);
      }}
      onKeyDown={handleKeyDown}
      className={cn(
        fit ? 'col-start-1 row-start-1 w-full min-w-0' : collapse && selectedMultipleOptions.length > 0 ? (typing ? 'min-w-20' : 'min-w-6') : 'min-w-[4rem]',
        'flex-1 bg-transparent outline-none',
        'font-body text-[var(--color-text-text)] placeholder:text-[var(--color-text-text-placeholder)]',
        // Value AND placeholder both go danger when invalid, matching
        // the wrapper's own border/bg.
        'aria-[invalid=true]:text-[var(--color-text-text-danger)]',
        'aria-[invalid=true]:placeholder:text-[var(--color-text-text-danger)]',
        heightSize === 'sm' ? 'text-body-s' : 'text-body-m',
        // lg: 16px on phones so iOS doesn't zoom (theme hook shared with TextField).
        lg && 'max-sm:[font-size:var(--theme-field-size-phone,var(--text-body-m))]',
        // Same 24px box as py-0.5, text --field-text-raise higher (default 1px), like TextField (issue #151).
        'px-1 pt-[calc(2px-var(--field-text-raise,1px))] pb-[calc(2px+var(--field-text-raise,1px))]',
        readOnly && 'italic cursor-default',
      )}
    />
  );

  return (
    <>
    <Popover open={open && !readOnly && !disabled} onOpenChange={handleOpenChange}>
      <PopoverAnchor data-slot={slot} asChild>
        <div
          ref={fieldRef}
          className={cn(
            'relative flex items-center gap-1',
            fit ? 'w-fit max-w-full' : 'w-full',
            collapse ? 'flex-nowrap' : 'flex-wrap',
            // 32px / 40px, matches TextField. sm: 2px vertical padding so a row of
            // 24px chips (+ border) stays 32px instead of growing to 34px.
            heightSize === 'sm' ? 'py-0.5 min-h-[var(--size-size-control-size-control-lg)]' : lg ? 'py-1 min-h-[var(--size-size-control-size-control-4xl)]' : 'py-1 min-h-[var(--size-size-control-size-control-2xl)]',
            'rounded-[var(--theme-radius-field,var(--size-border-radius-border-radius-lg))] border border-solid',
            // With chips, the side gap equals the vertical one — (height − 24px chip − 2px
            // border) / 2, i.e. 3px sm / 7px md — so a chip sits the same distance from the
            // start edge as from top and bottom; otherwise TextField's inset.
            multiple && selectedMultipleOptions.length > 0 ? (heightSize === 'sm' ? 'px-[calc((var(--size-size-control-size-control-lg)_-_1.5rem_-_2px)/2)]' : lg ? 'px-[calc((var(--size-size-control-size-control-4xl)_-_1.5rem_-_2px)/2)]' : 'px-[calc((var(--size-size-control-size-control-2xl)_-_1.5rem_-_2px)/2)]') : lg ? 'px-3' : 'px-2', // + the input's own px-1 = TextField's 12px inset, both sides
            // Read-only: same visible-but-muted treatment as TextField/
            // Autocomplete (a distinct bg + subtle border), not fully
            // transparent — a transparent border+bg made the whole field
            // disappear instead of reading as "here, but not editable".
            readOnly
              ? 'border-[var(--color-border-border)] bg-[var(--color-bg-neutral-bg-neutral-subtler)]'
              : 'border-[var(--color-border-border)] bg-[var(--color-bg-input-bg-input)] shadow-field',
            // hover:not-disabled: was a no-op here — this div is never
            // itself :disabled (only the nested input is), so the hover
            // rule fired even while disabled. Gate on the actual JS prop.
            // aria-invalid lives on the nested <input>, not this wrapper —
            // `aria-[invalid=true]` was checking the wrapper's OWN (never
            // set) attribute and never matched. Fixed to has-[input[...]],
            // and hover/focus-within gated off it so they can't paint over
            // the danger border once it actually works (2026-09-26 fix).
            !readOnly && !disabled && 'hover:not-has-[input[aria-invalid=true]]:border-[var(--color-border-border-primary)]',
            !readOnly && 'focus-within:not-has-[input[aria-invalid=true]]:border-[var(--color-border-border-primary)]',
            // Guarded the same way as the border rule above — unguarded,
            // this could still paint the neutral "active" blue bg over an
            // invalid combobox on focus.
            !readOnly && 'focus-within:not-has-[input[aria-invalid=true]]:bg-[var(--color-bg-input-bg-input-active)]',
            !readOnly && 'focus-within:focus-ring',
            // Both border AND bg change together on error, matching
            // TextField's own danger pairing.
            'has-[input[aria-invalid=true]]:border-[var(--color-border-border-danger)]',
            'has-[input[aria-invalid=true]]:bg-[var(--color-bg-input-bg-input-danger)]',
            'has-[input[aria-invalid=true]]:hover:border-[var(--color-border-border-danger-hover)]',
            'has-[input[aria-invalid=true]]:focus-within:border-[var(--color-border-border-danger)]',
            // One step denser than the idle/hover danger bg while the
            // inner input is actively focused.
            'has-[input[aria-invalid=true]]:focus-within:bg-[var(--color-bg-input-bg-input-danger-pressed)]',
            'has-[input[aria-invalid=true]]:focus-within:focus-ring-error',
            'transition-[border-color,background-color,box-shadow] duration-standard ease-enter motion-reduce:transition-none',
            disabled && 'border-[var(--color-border-border)] bg-[var(--color-bg-input-bg-input-disabled)] text-[var(--color-text-text-subtler)] italic',
            // Room for the absolute controls: their end inset + 24px each + a
            // 4px gap. Two controls need more than one, or chips (and the
            // "+N" chip) would run under the clear button.
            controlCount === 1 && 'pe-9',
            controlCount === 2 && (heightSize === 'sm' ? 'pe-14' : 'pe-[3.75rem]'),
            className,
          )}
        >
          {collapse && selectedMultipleOptions.length > 0 && (
            // Measuring row: every chip and the "+N" chip at natural width,
            // invisible and out of the flow (so nothing here is focusable).
            // The clipping box keeps the wide row from widening the page
            // (it overflowed the 360px phone pass); it holds nothing visible.
            <div aria-hidden="true" className="pointer-events-none invisible absolute inset-0 overflow-hidden">
            <div ref={measureRef} className="absolute start-0 top-0 flex w-max gap-1 whitespace-nowrap">
              {selectedMultipleOptions.map((option) => (
                <Chip key={option.value} size="sm" interactive={false} className="shrink-0">
                  <span className="max-w-[10rem] truncate">{renderChip?.(option) ?? option.label}</span>
                  <ChipRemove tabIndex={-1} aria-label="" />
                </Chip>
              ))}
              <Chip size="sm" tone="primary" appearance="filled" interactive={false} className="shrink-0">
                +{selectedMultipleOptions.length}
              </Chip>
            </div>
            </div>
          )}
          {multiple &&
            shownChips.map((option, index) => (
              // Inside-input chip — always `size="sm"` regardless of the
              // field's own heightSize (Combobox's compact/default control
              // height is a separate axis from chip size: chips *inside* an
              // input are always S, chips standalone elsewhere default M).
              // In the single-line field the chips keep their width; only a
              // lone chip shrinks and truncates when even it does not fit.
              <Chip key={option.value} size="sm" interactive={false} className={cn('max-w-full', collapse && shownChips.length === 1 && 'min-w-0 shrink')}>
                {/* TruncatedText: a cut label (narrow field, 200% text, wider
                    spacing) opens in full on hover and focus (WCAG 1.4.4 / 1.4.12). */}
                <TruncatedText className="max-w-[10rem]">{renderChip?.(option) ?? option.label}</TruncatedText>
                {!readOnly && <ChipRemove aria-label={t.common.remove(String(option.label))} onClick={() => removeChipAt(index)} />}
              </Chip>
            ))}
          {hiddenChips.length > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                {/* Not a tab stop: the hidden values are reachable in the
                    list (and by Backspace); the name lists them for screen
                    readers. A click opens the list. */}
                <Chip
                  size="sm"
                  tone="primary"
                  appearance="filled"
                  interactive={false}
                  className={cn('shrink-0', disabled && 'opacity-50')}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    if (disabled) return;
                    setOpen(true);
                    inputRef.current?.focus();
                  }}
                >
                  <span aria-hidden="true">+{hiddenChips.length}</span>
                  <span className="sr-only">{t.combobox.more(hiddenChips.length, hiddenLabels)}</span>
                </Chip>
              </TooltipTrigger>
              <TooltipContent>{hiddenLabels}</TooltipContent>
            </Tooltip>
          )}
          {fit ? (
            // Fit width: every option label (and the placeholder) sits invisibly in
            // the input's own grid cell, so the cell — and the field — is as wide
            // as the longest one; same font and px-1 as the input.
            <span className="grid min-w-0 flex-1">
              {[placeholder, ...options.map((o) => o.label)].map((label, n) => (
                <span
                  key={n}
                  aria-hidden="true"
                  className={cn('invisible col-start-1 row-start-1 h-0 overflow-hidden whitespace-nowrap px-1 font-body', heightSize === 'sm' ? 'text-body-s' : 'text-body-m')}
                >
                  {label}
                </span>
              ))}
              {inputEl}
            </span>
          ) : (
            inputEl
          )}
          {(showClearControl || showChevronControl) && (
            <div
              className={cn(
                'absolute top-1/2 -translate-y-1/2 flex items-center',
                // Matches the vertical gap (container height minus the
                // 24px button, halved) exactly at each heightSize, so the
                // gap to the right edge equals the gap to top/bottom:
                // m: (40-24)/2 = 8px -> right-2. s: (32-24)/2 = 4px -> right-1.
                heightSize === 'sm' ? 'end-1' : 'end-2',
              )}
            >
              {clearVisible && (
                <button
                  type="button"
                  aria-label={clearLabel}
                  onClick={() => {
                    if (multiple) notifyMultiple([]);
                    else {
                      notifySingle('');
                      setQuery('');
                    }
                  }}
                  className={cn(
                    'flex items-center justify-center size-6 rounded-[var(--size-border-radius-border-radius-md)]',
                    isInvalid
                      ? 'text-[var(--color-icon-icon-danger)] hover:bg-[var(--color-bg-danger-bg-danger-subtler-hover)]'
                      : 'text-[var(--color-icon-icon-subtle)] hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                  )}
                >
                  <Xmark width={14} height={14} aria-hidden="true" />
                </button>
              )}
              {showChevronControl && (
                <button
                  type="button"
                  aria-label={chevronLabel}
                  disabled={disabled}
                  onClick={() => {
                    setOpen((o) => {
                      const next = !o;
                      // Same reasoning as onFocus above: opening without
                      // typing should show the full list, not filter it
                      // down to the currently displayed label.
                      if (next && !multiple) setQuery('');
                      return next;
                    });
                    inputRef.current?.focus();
                  }}
                  className={cn(
                    'flex items-center justify-center size-6 rounded-[var(--size-border-radius-border-radius-md)]',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    isInvalid
                      ? 'text-[var(--color-icon-icon-danger)] hover:not-disabled:bg-[var(--color-bg-danger-bg-danger-subtler-hover)]'
                      : 'text-[var(--color-icon-icon-subtle)] hover:not-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                  )}
                >
                  <NavArrowDown width={14} height={14} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </PopoverAnchor>
      <PopoverContent
        // Anchor-opened (no Radix Trigger), so PopoverContent can't label
        // itself by one; without this the panel was an unnamed "dialog".
        aria-labelledby={ariaLabelledby}
        aria-label={ariaLabelledby ? undefined : (ariaLabel ?? t.combobox.options)}
        align="start"
        onOpenAutoFocus={(e) => e.preventDefault()}
        // Opening via `onFocus` on the input (no Radix `Trigger`, unlike
        // the dropdown-arrow button above, which toggles state itself and
        // never hits this) means Radix's own "ignore the interaction that
        // just opened me" exemption never applies — it only checks
        // `context.triggerRef`. Without these guards, the very
        // pointerdown/focus that opens the popover can immediately be
        // re-seen as an outside interaction and close it again — a visible
        // open-then-instantly-closed flash on the FIRST click into the
        // field. Same fix as Autocomplete's identical Anchor+onFocus
        // pattern (confirmed live, Sep 2026).
        onPointerDownOutside={(e) => {
          if (e.target === inputRef.current) e.preventDefault();
        }}
        onFocusOutside={(e) => {
          if (e.target === inputRef.current) e.preventDefault();
        }}
        className={cn('w-[var(--radix-popover-trigger-width)] p-1', contentClassName)}
      >
        {/* The listbox is always there while open, empty when loading or
            when nothing matches: the input's aria-controls must point at
            something (it pointed at nothing: a11y-states, 2026-11-12). The
            message beside it is a status, so it is announced. */}
        {loading ? (
          <div role="status" className={cn('flex h-16 items-center justify-center gap-2 font-body text-[var(--color-text-text-subtler)]', heightSize === 'sm' ? 'text-body-s' : 'text-body-m')}>
            <Spinner className="size-3.5 text-[var(--color-icon-icon-primary)]" />
            {loadingMessage}
          </div>
        ) : items.length === 0 ? (
          <div role="status" className={cn('flex h-16 items-center justify-center font-body text-[var(--color-text-text-subtler)]', heightSize === 'sm' ? 'text-body-s' : 'text-body-m')}>
            {emptyMessage}
          </div>
        ) : null}
        {loading || (items.length === 0 && !footerAction) ? (
          <ul id={listId} role="listbox" aria-labelledby={ariaLabelledby} aria-label={ariaLabelledby ? undefined : (ariaLabel ?? t.combobox.options)} className="m-0 h-0 p-0" />
        ) : (
          <ScrollArea focusable={false} className={lg ? 'max-h-80' : 'max-h-60'}>
          <ul id={listId} role="listbox" aria-multiselectable={multiple || undefined} aria-labelledby={ariaLabelledby} aria-label={ariaLabelledby ? undefined : (ariaLabel ?? t.combobox.options)}>
            {(() => {
              const renderRow = (option: ComboboxOption, index: number) => {
              const isCreateRow = showCreateRow && index === 0;
                const isSelected = multiple
                  ? currentMultiple.includes(option.value)
                  : option.value === currentSingle;
                return (
                  <li
                    key={option.value}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      if (option.disabled) return;
                      if (multiple) toggleChip(option);
                      else commitSingle(option);
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      'relative flex cursor-default select-none items-center gap-2',
                      'rounded-[var(--size-border-radius-border-radius-md)]',
                      lg ? 'min-h-[var(--size-size-control-size-control-3xl)] px-3 py-3' : 'px-3 py-[var(--size-margin-margin-xs)]',
                      heightSize === 'sm' ? 'text-body-s' : 'text-body-m', 'text-[var(--color-text-text)]',
                      multiple && isSelected && !isCreateRow
                        ? index === activeIndex
                          ? // The hover fill alone is 1.09:1 against the selected fill, so the
                            // active selected row also gets a start bar (issue #6, Мария 23.12).
                            'bg-[var(--color-bg-primary-bg-primary-subtle-hover)] before:pointer-events-none before:absolute before:inset-y-1 before:start-0.5 before:w-0.5 before:rounded-full before:bg-[var(--color-border-border-primary)]'
                          : 'bg-[var(--color-bg-primary-bg-primary-subtle)]'
                        : index === activeIndex && 'bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                      option.disabled && 'pointer-events-none opacity-50',
                    )}
                  >
                    {isCreateRow && (
                      <span className="flex items-center justify-center size-4 shrink-0 text-[var(--color-icon-icon-subtle)]">
                        {createOptionIcon}
                      </span>
                    )}
                    {/* Multiple mode: a check column on the left (empty when
                        not selected, so labels line up). */}
                    {multiple && !isCreateRow && (
                      <span className="flex items-center justify-center size-4 shrink-0" aria-hidden="true">
                        {isSelected && <Check width={16} height={16} className="text-[var(--color-icon-icon-primary)]" />}
                      </span>
                    )}
                    {/* lg: long labels wrap (a city list at the field's width); a description is a second line. */}
                    <span className={cn('min-w-0 flex-1', lg ? 'break-words whitespace-normal' : 'truncate')}>
                      {isCreateRow ? createOptionLabel(trimmedQuery) : (renderOption?.(option) ?? option.label)}
                      {!isCreateRow && option.description && (
                        <span className="block font-body text-body-s text-[var(--color-text-text-subtler)]">{option.description}</span>
                      )}
                    </span>
                    {!multiple && isSelected && (
                      <Check width={14} height={14} className="text-[var(--color-icon-icon-primary)] shrink-0" aria-hidden="true" />
                    )}
                    {/* × is only a hint that a click deselects — the row is
                        the control, there is no button inside an option. */}
                    {multiple && !isCreateRow && (
                      <span className="flex items-center justify-center size-4 shrink-0" aria-hidden="true">
                        {isSelected && <Xmark width={16} height={16} className="text-[var(--color-icon-icon-subtle)]" />}
                      </span>
                    )}
                  </li>
                );
                };
              // Adjacent options with the same `group` sit in a named group under a heading.
              const runs: { group?: string; rows: { option: ComboboxOption; index: number }[] }[] = [];
              items.forEach((option, index) => {
                const g = showCreateRow && index === 0 ? undefined : option.group;
                const last = runs[runs.length - 1];
                if (last && last.group === g) last.rows.push({ option, index });
                else runs.push({ group: g, rows: [{ option, index }] });
              });
              return runs.map((run, r) =>
                run.group ? (
                  <li key={`g-${r}`} role="none">
                    <div id={`${listId}-g${r}`} className={cn('px-3 pb-1 pt-2 font-body text-body-xs text-[var(--color-text-text-subtler)]', r > 0 && 'mt-1 border-t border-solid border-[var(--color-border-border-subtler)]')}>
                      {run.group}
                    </div>
                    <ul role="group" aria-labelledby={`${listId}-g${r}`} className="m-0 p-0">
                      {run.rows.map(({ option, index }) => renderRow(option, index))}
                    </ul>
                  </li>
                ) : (
                  run.rows.map(({ option, index }) => renderRow(option, index))
                ),
              );
            })()}
            {footerAction && (
              // An action row, not a value: Enter / click runs it and closes the list.
              <li
                id={`${listId}-${footerIndex}`}
                role="option"
                aria-selected={false}
                onMouseDown={(e) => e.preventDefault()}
                onClick={runFooter}
                onMouseEnter={() => setActiveIndex(footerIndex)}
                className={cn(
                  'relative mt-1 flex cursor-default select-none items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)]',
                  'before:pointer-events-none before:absolute before:inset-x-0 before:-top-0.5 before:h-px before:bg-[var(--color-border-border-subtler)]',
                  lg ? 'min-h-[var(--size-size-control-size-control-3xl)] px-3 py-3' : 'px-3 py-[var(--size-margin-margin-xs)]',
                  heightSize === 'sm' ? 'text-body-s' : 'text-body-m', 'font-body text-[var(--color-text-text-link)]',
                  activeIndex === footerIndex && 'bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                )}
              >
                {footerAction.icon && <span className="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">{footerAction.icon}</span>}
                <span className="min-w-0 flex-1">{footerAction.label}</span>
              </li>
            )}
          </ul>
          </ScrollArea>
        )}
      </PopoverContent>
    </Popover>
    {unmatched && (
      <p id={unmatchedId} role="alert" className="mt-1.5 font-body text-body-s text-[var(--color-text-text-danger)]">
        {t.combobox.noMatch}
      </p>
    )}
    </>
  );
}
