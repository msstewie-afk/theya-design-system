'use client';

import { createContext, useContext, useState, useRef, useEffect, useLayoutEffect, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import { Search } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { decorativeChildren } from '../../lib/decorative-icon';
import { Spinner } from './spinner';
import { ScrollArea } from './scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './dialog';
import { ToneIcon } from './tone-icon';
import type { StatusTone } from './status-dot';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * The ⌘K palette primitive. Not built on Base UI Autocomplete (we
 * don't use Base UI) or cmdk (same reasoning as Combobox — avoid the
 * extra dependency) — a self-contained inline list with our own
 * substring filtering and keyboard nav (↑/↓/Enter/Esc), matching
 * cmdk's shaped API (CommandItem value/keywords/onSelect, CommandGroup
 * heading, CommandInput value/onValueChange). A non-matching item
 * unmounts itself; a group with no remaining item hides via `:has()`.
 */
interface CommandContextValue {
  search: string;
  setSearch: (v: string) => void;
  matches: (text: string) => boolean;
  loading?: boolean;
  label?: string;
  listRef: React.RefObject<HTMLDivElement | null>;
  activeValue: string | null;
  setActiveValue: (v: string | null) => void;
  /** The CommandList's DOM id — CommandInput points `aria-controls` at it (combobox role requires it). */
  listId: string;
  /** Visible (post-filter) option count — CommandList only takes `role="listbox"` once this is >0: an empty listbox has no valid children and trips `aria-required-children`. */
  itemCount: number;
  /** Always-mounted status region (sr-only) that CommandEmpty writes "No results" into, so it is announced (WCAG 4.1.3). */
  statusNode: HTMLDivElement | null;
}

const CommandContext = createContext<CommandContextValue | null>(null);

function useCommandContext(part: string) {
  const ctx = useContext(CommandContext);
  if (!ctx) throw new Error(`${part} must be used within <Command>`);
  return ctx;
}

export interface CommandProps extends Omit<React.ComponentProps<'div'>, 'onChange'> {
  label?: string;
  shouldFilter?: boolean;
  loading?: boolean;
}

export function Command({ className, label, shouldFilter = true, loading = false, children, ...props }: CommandProps) {
  const [search, setSearch] = useState('');
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const [itemCount, setItemCount] = useState(0);
  const [statusNode, setStatusNode] = useState<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const matches = useCallback(
    (text: string) => !shouldFilter || search.trim() === '' || text.toLowerCase().includes(search.trim().toLowerCase()),
    [search, shouldFilter],
  );

  // Keep the highlight on a visible item — if the active value filtered
  // out (or nothing is active yet), fall back to the first visible one.
  useLayoutEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('[data-command-item]');
    if (!items || items.length === 0) {
      setActiveValue(null);
      setItemCount(0);
      return;
    }
    // Disabled items can't hold the highlight (2026-09-29: they could, so
    // Enter silently did nothing and the doc's "skipped by keyboard nav"
    // wasn't true).
    const values = Array.from(items)
      .filter((el) => el.getAttribute('aria-disabled') !== 'true')
      .map((el) => el.dataset.value ?? '');
    if (!activeValue || !values.includes(activeValue)) setActiveValue(values[0] ?? null);
    setItemCount(items.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, children]);

  return (
    <CommandContext.Provider value={{ search, setSearch, matches, loading, label, listRef, activeValue, setActiveValue, listId, itemCount, statusNode }}>
      <div data-slot="command" className={cn('flex h-full w-full flex-col overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] bg-[var(--color-bg-surface-bg-surface-overlay)] text-[var(--color-text-text)]', className)} {...props}>
        {children}
        <div ref={setStatusNode} role="status" aria-live="polite" className="sr-only" />
      </div>
    </CommandContext.Provider>
  );
}

export interface CommandDialogProps extends Omit<React.ComponentProps<typeof Dialog>, 'children'> {
  title?: string;
  description?: string;
  className?: string;
  children?: ReactNode;
}

export function CommandDialog({
  title,
  description,
  children,
  className,
  ...props
}: CommandDialogProps) {
  const { t } = useTheyaI18n();
  if (title === undefined) title = t.command.title;
  if (description === undefined) description = t.command.description;
  return (
    <Dialog {...props}>
      <DialogContent showCloseButton={false} className={cn('overflow-hidden p-0', className)}>
        {/* Visually hidden but accessible title/description (Dialog requires
            both for a11y). `sr-only` alone loses this fight: DialogHeader's
            own layout classes (`relative flex flex-col gap-1 px-6 pt-6 pb-4`)
            and `sr-only`'s reset (`position:absolute; padding:0; …`) are all
            plain (non-!important) utilities on the same element, and
            Tailwind orders its generated CSS by its own internal utility
            grouping, not by className string order — so `px-6 pt-6 pb-4`
            and the base `relative` were winning over `sr-only`'s override,
            leaving a real 48×40px padded box floating above the search
            input (confirmed via computed style: position was still
            `relative`, padding still `24px 24px 16px`). `!sr-only` forces
            every property `!important`, which wins regardless of source
            order. `showDivider={false}` also skips the header's bottom-line
            pseudo-element entirely, rather than relying on `sr-only`'s own
            `overflow:hidden`/`clip` to hide it. */}
        <DialogHeader className="!sr-only" showDivider={false}>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command label={title}>{children}</Command>
      </DialogContent>
    </Dialog>
  );
}

export interface CommandInputProps extends Omit<React.ComponentProps<'input'>, 'value' | 'onChange'> {
  value?: string;
  onValueChange?: (value: string) => void;
}

export function CommandInput({ className, value, onValueChange, ...props }: CommandInputProps) {
  const { search, setSearch, listRef, activeValue, setActiveValue, label, listId } = useCommandContext('CommandInput');
  const current = value ?? search;

  // A controlled `value` only ever drove this input's own display — Command's
  // filtering (`matches`, in CommandContext) always reads its own internal
  // `search` state, which a controlled/readOnly CommandInput never touches
  // (no onChange ever fires). Result: a pre-seeded `value` like the Empty
  // story's "no-such-command" rendered in the box but filtered nothing, so
  // every CommandItem stayed mounted and CommandEmpty never showed. Sync
  // the controlled value into `search` so filtering follows it too.
  useLayoutEffect(() => {
    if (value !== undefined) setSearch(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const moveHighlight = (dir: 1 | -1) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-command-item]') ?? []).filter(
      (el) => el.getAttribute('aria-disabled') !== 'true',
    );
    if (items.length === 0) return;
    const values = items.map((el) => el.dataset.value ?? '');
    const index = Math.max(values.indexOf(activeValue ?? ''), 0);
    const next = Math.min(Math.max(index + dir, 0), values.length - 1);
    setActiveValue(values[next]);
    items[next]?.scrollIntoView({ block: 'nearest' });
  };

  return (
    // ps-5 + gap-3: the search icon sits at 20 from the edge and the text starts at 48,
    // in line with item icons (8 group + 12 item) and labels (Мария 15.12.2026).
    <div data-slot="command-input" className="flex h-12 items-center gap-3 border-b border-solid border-[var(--color-border-border-subtler)] ps-5 pe-4">
      <Search width={16} height={16} className="shrink-0 text-[var(--color-icon-icon-subtle)]" aria-hidden="true" />
      <input
        // "search" in name keeps iCloud Passwords from offering credentials
        // here; it ignores autoComplete="off" and the data-*-ignore hints.
        name="command-search"
        autoComplete="off"
        data-1p-ignore="true"
        data-lpignore="true"
        data-bwignore="true"
        data-form-type="other"
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        // Focus stays in the input, so the highlighted option must be
        // pointed at explicitly or screen readers announce nothing on
        // ArrowUp/Down (same fix as Combobox, f78db5e).
        aria-activedescendant={activeValue ? commandItemId(listId, activeValue) : undefined}
        aria-label={props['aria-label'] ?? label}
        value={current}
        onChange={(e) => {
          setSearch(e.target.value);
          onValueChange?.(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            moveHighlight(1);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            moveHighlight(-1);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            const el = listRef.current?.querySelector<HTMLElement>(`[data-command-item][data-value="${CSS.escape(activeValue ?? '')}"]`);
            el?.click();
          } else if (e.key === 'Escape') {
            // Clear the query rather than stopPropagation — a CommandDialog's
            // own Escape-to-close still bubbles up and fires afterward.
            e.preventDefault();
            setSearch('');
            onValueChange?.('');
          }
        }}
        className={cn(
          'flex h-10 w-full cursor-text bg-transparent font-body text-body-m text-[var(--color-text-text)] outline-none',
          'placeholder:text-[var(--color-text-text-placeholder)] disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, ...props }: React.ComponentProps<'div'>) {
  const { listRef, listId, itemCount, label } = useCommandContext('CommandList');
  return (
    // Overlay scrollbar; not a tab stop — the CommandInput owns the keyboard
    // and scrolls the highlighted item into view itself. className goes on
    // the scroll root, so a consumer's max-h-* / p-* keep working.
    <ScrollArea focusable={false} className={cn('max-h-[20.75rem]', className)} viewportClassName="scroll-py-1">
      <div
        ref={listRef as React.RefObject<HTMLDivElement>}
        id={listId}
        // A listbox with zero option children fails aria-required-children —
        // only claim the role once there's at least one CommandItem to own it.
        // The empty state (CommandEmpty) still renders either way.
        role={itemCount > 0 ? 'listbox' : undefined}
        // role="listbox" is one of the input-type roles aria-input-field-name
        // checks too — it needs its own accessible name, same source as the
        // combobox input's. Only with the role: aria-label on a role-less
        // <div> is prohibited (axe aria-prohibited-attr, 2026-09-28).
        aria-label={itemCount > 0 ? (props['aria-label'] ?? label) : undefined}
        className="overflow-x-hidden"
        {...props}
      />
    </ScrollArea>
  );
}

export function CommandEmpty({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { loading, itemCount, statusNode, search } = useCommandContext('CommandEmpty');
  // The status text is set once typing pauses. Set on the first keystroke,
  // VoiceOver's typing echo spoke over it and it never changed again, so
  // "No results" was never heard (Safari 26.6, 2026-10-29). Each new query
  // clears it, so the message is repeated after the next pause.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    setSettled(false);
    const id = window.setTimeout(() => setSettled(true), 500);
    return () => window.clearTimeout(id);
  }, [search]);
  if (loading || itemCount > 0) return null;
  return (
    <>
      {/* Visual only: the same text goes to Command's status region below,
          outside the listbox (a status inside it would be an invalid child). */}
      <div data-slot="command-empty" aria-hidden="true" className={cn('py-8 text-center font-body text-body-s text-[var(--color-text-text-subtler)]', className)} {...props}>
        {children}
      </div>
      {statusNode && settled && createPortal(children, statusNode)}
    </>
  );
}

export function CommandLoading({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { t } = useTheyaI18n();
  const { loading } = useCommandContext('CommandLoading');
  if (!loading) return null;
  return (
    <div data-slot="command-loading" role="status" aria-live="polite" className={cn('flex items-center justify-center gap-2 py-8 font-body text-body-s text-[var(--color-text-text-subtler)]', className)} {...props}>
      {children ?? (
        <>
          <Spinner className="size-3.5 text-[var(--color-icon-icon-primary)]" />
          {t.common.loading}
        </>
      )}
    </div>
  );
}

export interface CommandGroupProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  heading?: ReactNode;
  children?: ReactNode;
}

export function CommandGroup({ className, heading, children, ...props }: CommandGroupProps) {
  // A listbox may only own options and groups — the heading used to be a
  // loose text node between options (axe aria-required-children on the
  // Inline story, 2026-09-28). role="group" named by its heading is the
  // valid ARIA shape and lets screen readers announce the section.
  const headingId = useId();
  return (
    <div data-slot="command-group"
      role="group"
      aria-labelledby={heading != null ? headingId : undefined}
      // p-2 and a 2px gap between items; the heading sits 12 below the group top and 8 above
      // the first item (6 + the 2px gap) — Мария 15.12.2026, tried on the Lumendesk case.
      className={cn('flex flex-col gap-0.5 overflow-hidden p-2 text-[var(--color-text-text)]', '[&:not(:has([data-command-item]))]:hidden', className)}
      {...props}
    >
      {heading != null && <div id={headingId} className="px-3 pb-1.5 pt-3 font-body text-body-xs font-medium uppercase tracking-[0.05em] text-[var(--color-text-text-subtler)]">{heading}</div>}
      {children}
    </div>
  );
}

export function CommandSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  // Decorative, and role="separator" isn't an allowed child of a listbox.
  return <div data-slot="command-separator" aria-hidden="true" className={cn('-mx-1 my-1 h-px bg-[var(--color-border-border-subtler)]', className)} {...props} />;
}

export interface CommandItemProps extends Omit<React.ComponentProps<'div'>, 'value' | 'onClick' | 'onSelect'> {
  value?: string;
  keywords?: string[];
  onSelect?: (value: string) => void;
  disabled?: boolean;
  /** Icon before the label — 16px, decorative. Mutually exclusive with `toneIcon` (same slot). You can still embed an icon directly in `children` instead (existing pattern) if you don't need `description`. */
  icon?: ReactNode;
  /** Tone-tinted glyph before the label instead of `icon` — same slot. */
  toneIcon?: { tone: StatusTone; icon?: ReactNode; shape?: 'circle' | 'square' };
  /** Second line under the label, smaller and subtler. When set (or `breadcrumb` is set), `children` is treated as the label only — don't also embed a leading icon or trailing CommandShortcut in children; use the `icon`/`toneIcon` props instead. */
  description?: ReactNode;
  /** Path/context line ABOVE the label, smaller and subtler — e.g. "Settings > Review". */
  breadcrumb?: ReactNode;
}

// Option ids derived from the list id + item value, so the input can
// reference the highlighted one via aria-activedescendant.
const commandItemId = (listId: string, value: string) => `${listId}-opt-${value.replace(/[^\w-]/g, '_')}`;

export function CommandItem({ className, value, keywords, onSelect, disabled, icon, toneIcon, description, breadcrumb, children, ...props }: CommandItemProps) {
  const ctx = useCommandContext('CommandItem');
  const reactId = useId();
  const itemValue = value ?? reactId;
  const text = `${value ?? ''} ${(keywords ?? []).join(' ')}`.trim();

  if (!ctx.matches(text)) return null;

  const isHighlighted = ctx.activeValue === itemValue;

  return (
    <div data-slot="command-item"
      role="option"
      id={commandItemId(ctx.listId, itemValue)}
      aria-selected={isHighlighted}
      data-command-item=""
      data-value={itemValue}
      data-highlighted={isHighlighted || undefined}
      aria-disabled={disabled}
      onMouseEnter={() => !disabled && ctx.setActiveValue(itemValue)}
      onClick={() => !disabled && onSelect?.(value ?? itemValue)}
      className={cn(
        // 40px (56 with a description): density padding + 2px; radius lg like other 40px controls; icon gap 12.
        'relative flex cursor-default select-none items-center gap-3 rounded-[var(--size-border-radius-border-radius-lg)]',
        'px-3 py-[calc(var(--size-density-density-item-py)+0.125rem)] font-body text-body-m text-[var(--color-text-text)] outline-none',
        // Plain bg fill, matching Select's own dropdown-item highlight convention — no extra ring.
        'data-[highlighted]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        disabled && 'pointer-events-none opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4 [&_svg]:text-[var(--color-icon-icon-subtle)]',
        className,
      )}
      {...props}
    >
      {(icon || toneIcon) && (
        <span aria-hidden="true" className="flex shrink-0 items-center justify-center">
          {toneIcon ? <ToneIcon tone={toneIcon.tone} icon={toneIcon.icon} shape={toneIcon.shape} size="sm" /> : icon}
        </span>
      )}
      {description || breadcrumb ? (
        <span className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {breadcrumb && <span className="min-w-0 truncate text-body-xs font-normal text-[var(--color-text-text-subtler)]">{breadcrumb}</span>}
          <span className="min-w-0 truncate">{children}</span>
          {description && <span className="min-w-0 truncate text-body-xs font-normal text-[var(--color-text-text-subtler)]">{description}</span>}
        </span>
      ) : (
        decorativeChildren(children)
      )}
    </div>
  );
}

export function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  // Same type as DropdownMenuShortcut: body-xs mono, no raw size (pp-01, 2026-12-29).
  return <span data-slot="command-shortcut" className={cn('ms-auto font-mono text-body-xs leading-none text-[var(--color-text-text-subtler)]', className)} {...props} />;
}

/** Keyboard-hint footer — ↑/↓ Navigate, ↵ Select, Esc Close by default. Pass `children` to customize (e.g. add ⌘↵ "Open in new tab" for a link-like palette). */
export function CommandFooter({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { t } = useTheyaI18n();
  return (
    <div data-slot="command-footer"
      className={cn(
        'flex items-center gap-3 border-t border-solid border-[var(--color-border-border-subtler)]',
        'px-4 py-2 font-body text-body-xs text-[var(--color-text-text-subtler)]',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="flex items-center gap-1">
            <kbd className="rounded-[var(--size-border-radius-border-radius-sm)] border border-solid border-[var(--color-border-border)] px-1 py-0.5 font-sans text-[0.6875rem]">↑↓</kbd>
            {t.command.navigate}
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded-[var(--size-border-radius-border-radius-sm)] border border-solid border-[var(--color-border-border)] px-1 py-0.5 font-sans text-[0.6875rem]">↵</kbd>
            {t.command.select}
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded-[var(--size-border-radius-border-radius-sm)] border border-solid border-[var(--color-border-border)] px-1 py-0.5 font-sans text-[0.6875rem]">Esc</kbd>
            {t.common.close}
          </span>
        </>
      )}
    </div>
  );
}
