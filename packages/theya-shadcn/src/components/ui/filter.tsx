'use client';

import { useState, useMemo, useRef, useId } from 'react';
import { NavArrowDown } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { Chip } from './chip';
import { TextField } from './text-field';
import { Popover, PopoverTrigger, PopoverContent } from './popover';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * A faceted filter control: a SelectTrigger-styled trigger button
 * (with an active-choice count badge) that opens a Popover of
 * checkbox options to narrow a list or table by one facet. Compose
 * several side by side to build a filter bar. Distinct from
 * MultiSelect (an inline form control that IS the value) and Combobox
 * (pick one option): this narrows a view, so it reads as button +
 * popover and clears back to "no filter". Uses a plain `<button>`
 * copying SelectTrigger's own classes rather than SelectTrigger
 * itself — Radix Select assumes an option-list popup, not this
 * checkbox-list content.
 *
 * The trigger sizes to its own content (`w-fit` + `whitespace-nowrap`),
 * not a fixed `--size-width-width-control-lg` — that fixed width was
 * wrapping the label onto a second line whenever it didn't happen to
 * match the value text's own width (worse the more facets sit side by
 * side in a filter bar with different label lengths).
 */
export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterProps extends Omit<React.ComponentProps<'button'>, 'value' | 'defaultValue' | 'children'> {
  /** The facet name shown on the trigger, e.g. "Status". */
  label: string;
  options: FilterOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Show a search box above the list (for facets with many options). */
  searchable?: boolean;
  align?: 'start' | 'center' | 'end';
  /** Trigger height (and search-field height, when `searchable`) — matches TextField/Select/Toggle/Button's shared scale. sm 32px, body-s | md (default) 40px, body-m | lg 48px, body-m. */
  heightSize?: 'sm' | 'md' | 'lg';
  /**
   * `field` (default): a field-like trigger and a checkbox list. `chip`: the trigger
   * matches a 44px outlined Chip (no fill, the plain border) and the options are
   * outlined chips — a shop's filter row next to choice chips (FUME T5 #332).
   * Type comes from the theme (Ash: 12/16 caps, 1.92px tracking). Ignores `heightSize`.
   */
  appearance?: 'field' | 'chip';
}

export function Filter({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  searchable = false,
  align = 'start',
  heightSize = 'md',
  appearance = 'field',
  className,
  disabled,
  ...props
}: FilterProps) {
  const { t } = useTheyaI18n();
  const [internal, setInternal] = useState<string[]>(defaultValue ?? []);
  const selected = value ?? internal;
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const optionIdPrefix = useId();

  const setSelected = (next: string[]) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const toggle = (v: string) => {
    setSelected(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
  };

  const shown = useMemo(
    () => (searchable ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase())) : options),
    [options, searchable, query],
  );

  const count = selected.length;

  return (
    <Popover sheet open={open} onOpenChange={setOpen}>
      <PopoverTrigger data-slot="filter" asChild>
        <button
          type="button"
          disabled={disabled}
          data-active={count > 0 || undefined}
          // The badge alone made the name "2 Status"; the count is spoken
          // after the facet name instead. Set as one string — an sr-only
          // span added a stray space ("Status , 2 selected").
          aria-label={count > 0 ? t.filter.countSelected(String(label), count) : undefined}
          className={cn(
            'flex w-fit items-center gap-2 whitespace-nowrap',
            'rounded-[var(--size-border-radius-border-radius-lg)] border border-solid',
            appearance === 'chip'
              ? 'border-[var(--color-border-border)] bg-transparent'
              : 'border-[var(--color-border-border)] bg-[var(--color-bg-input-bg-input)] shadow-field',
            // Start inset as on every field (12px sm/md, 16px lg); the end
            // keeps the chevron where it was (Мария, 2026-10-23).
            'pe-[var(--size-margin-margin-s)] text-[var(--color-text-text)]',
            appearance === 'chip'
              ? cn(
                  // Chip xl's frame; type from the theme by re-pointing the body-xs tokens.
                  'h-[var(--size-size-control-size-control-3xl)] ps-4 pe-4 font-body text-body-xs',
                  '[--text-body-xs--letter-spacing:var(--theme-filter-tracking,var(--typography-body-xs-letter-spacing))]',
                  '[text-transform:var(--theme-filter-transform,none)]',
                )
              : heightSize === 'sm'
              ? 'h-[var(--size-size-control-size-control-lg)] ps-[var(--size-padding-padding-md)] text-body-s'
              : heightSize === 'lg'
                ? 'h-[var(--size-size-control-size-control-4xl)] ps-[var(--size-padding-padding-lg)] text-body-m'
                : 'h-[var(--size-size-control-size-control-2xl)] ps-[var(--size-padding-padding-md)] text-body-m',
            'transition-[border-color,background-color,box-shadow] duration-standard ease-enter motion-reduce:transition-none outline-none',
            'hover:not-disabled:border-[var(--color-border-border-primary)]',
            'focus-visible:border-[var(--color-border-border-primary)]',
            appearance !== 'chip' && 'focus-visible:bg-[var(--color-bg-input-bg-input-active)]',
            'focus-visible:focus-ring',
            'disabled:cursor-not-allowed disabled:border-[var(--color-border-border)] disabled:bg-[var(--color-bg-input-bg-input-disabled)] disabled:text-[var(--color-text-text-disabled)] disabled:italic',
            'data-[state=open]:border-[var(--color-border-border-primary)]',
            appearance !== 'chip' && 'data-[state=open]:bg-[var(--color-bg-input-bg-input-active)]',
            count > 0 && 'border-[var(--color-border-border-primary)]',
            '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
            '[&_svg]:text-[var(--color-icon-icon)] disabled:[&_svg]:text-[var(--color-icon-icon-subtle)]',
            className,
          )}
          {...props}
        >
          {count > 0 && (
            <span aria-hidden="true" className="flex size-[22px] items-center justify-center rounded-[var(--size-border-radius-border-radius-md)] bg-[var(--color-bg-primary-bg-primary)] font-body text-body-xs text-[var(--color-text-text-on-primary)]">
              {count}
            </span>
          )}
          <span className="text-start">{label}</span>
          <NavArrowDown aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent align={align} className={cn('p-0', appearance === 'chip' ? 'w-80 max-w-[calc(100vw-2rem)]' : 'w-60')} sheetTitle={label} sheetClassName="gap-0 px-2 pt-0">
        {searchable && (
          <div className="border-b border-solid border-[var(--color-border-border-subtler)] p-2">
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.filter.searchPlaceholder(String(label))}
              heightSize={heightSize}
              widthSize="full"
              aria-label={t.filter.search(String(label))}
            />
          </div>
        )}
        <div ref={listRef} role="group" aria-label={label} className="max-h-64 overflow-y-auto p-1">
          {shown.length === 0 ? (
            <p className="px-2 py-6 text-center font-body text-body-s text-[var(--color-text-text-subtler)]">{t.filter.noOptions}</p>
          ) : appearance === 'chip' ? (
            // Options as outlined xl chips (aria-pressed buttons), wrapping.
            <div className="flex flex-wrap gap-2 p-2">
              {shown.map((o) => (
                <Chip
                  key={o.value}
                  appearance="outlined"
                  tone="primary"
                  size="xl"
                  pressed={selected.includes(o.value)}
                  onPressedChange={() => toggle(o.value)}
                  aria-label={o.count != null ? `${o.label} (${o.count})` : undefined}
                >
                  {o.label}
                  {o.count != null && <span aria-hidden="true" className="tabular-nums opacity-80">{o.count}</span>}
                </Chip>
              ))}
            </div>
          ) : (
            shown.map((o) => {
              const isOn = selected.includes(o.value);
              const optionLabelId = `${optionIdPrefix}-${o.value}`;
              return (
                <label
                  key={o.value}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)]',
                    'px-3 py-2 font-body text-body-m text-[var(--color-text-text)]',
                    'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] has-[:focus-visible]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
                  )}
                >
                  {/* Named by the option text only — the wrapping <label> also
                      pulled the count in ("Active 24") and Checkbox's own
                      dev check can't see a wrapping label. */}
                  <Checkbox checked={isOn} onCheckedChange={() => toggle(o.value)} aria-labelledby={optionLabelId} />
                  <span id={optionLabelId} className="min-w-0 flex-1 truncate">
                    {o.label}
                  </span>
                  {o.count != null && <span className="tabular-nums text-body-xs text-[var(--color-text-text-subtler)]">{o.count}</span>}
                </label>
              );
            })
          )}
        </div>
        {count > 0 && (
          <div className="border-t border-solid border-[var(--color-border-border-subtler)] p-1">
            <Button
              appearance="ghost"
              size="md"
              onClick={() => {
                setSelected([]);
                // This button unmounts once nothing is selected; without
                // this, focus fell out of the popover to <body>.
                listRef.current?.querySelector<HTMLElement>('[role="checkbox"], [aria-pressed]')?.focus();
              }}
              className="w-full justify-start !ps-2 text-[var(--color-text-text-subtler)]"
            >
              {t.filter.clearSelected(count)}
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
