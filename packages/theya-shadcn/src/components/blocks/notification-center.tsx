'use client';

import { useEffect, useId, useMemo, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Bell, Check, DoubleCheck, Search, Settings, Xmark } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { EmptyState } from '../ui/empty-state';
import { Filter } from '../ui/filter';
import { KebabIconHorizontal } from '../ui/kebab-icon';
import { ListItem } from '../ui/list-item';
import { StatusDot } from '../ui/status-dot';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import { ToneIcon } from '../ui/tone-icon';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { toast } from '../ui/sonner';
import { actionToast } from '../ui/action-toast';

type FilterOption = ComponentProps<typeof Filter>['options'][number];

export type NotificationTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface CenterNotification {
  id: string;
  title: string;
  description?: string;
  /** Relative time as a string ("2h ago"), for a stable server render. */
  time: string;
  /** Group heading: "Today", "Earlier". */
  group?: string;
  tone?: NotificationTone;
  /** Default: the tone's glyph. */
  icon?: ReactNode;
  read?: boolean;
  /** The row becomes a real link and is marked read when opened. */
  href?: string;
  /** What it is about (a studio, a project), for the second filter. */
  object?: string;
}

export interface NotificationCenterProps {
  /** Section heading (sentence case). Default: the localized "Notifications". */
  title?: string;
  /** Supporting copy under the title. */
  description?: ReactNode;
  /** The notifications, newest first. Defaults to a seeded inbox. */
  notifications?: CenterNotification[];
  /** Fired when "Mark all read" is pressed. */
  onMarkAllRead?: () => void;
  /** Fired when one notification is marked read: opened, or "Mark as read" from its menu. */
  onNotificationRead?: (n: CenterNotification) => void;
  /** Fired when a notification is marked unread from its menu. */
  onNotificationUnread?: (n: CenterNotification) => void;
  /** Fired when a notification is dismissed, before the undo window. */
  onDismiss?: (n: CenterNotification) => void;
  /** Fired by the settings button. Without it, no settings button. */
  onOpenSettings?: () => void;
  /** Adds a close button to the header. Without it, none. */
  onClose?: () => void;
  /** Its own rounded, bordered frame around the rows (default). Off when the host already gives the surface, e.g. a SidePanel body. */
  bordered?: boolean;
  /** Whether the Status (tone) filter shows. Default true. */
  showStatusFilter?: boolean;
  /** Label of the second filter. Default "Object". */
  objectFilterLabel?: string;
  /** Options of the second filter. Default: a list of studios. */
  objectOptions?: FilterOption[];
  /** What the second filter starts with. Default none (all). */
  defaultObjectFilter?: string[];
}

const SEED: CenterNotification[] = [
  { id: 'n-1', title: 'Export finished', description: 'Golden hour: 240 photos exported for print.', time: '8m ago', group: 'Today', tone: 'success', read: false, object: 'helios' },
  { id: 'n-2', title: 'New sign-in from a new device', description: "Chrome on macOS · 203.0.113.24. If this wasn't you, review your sessions.", time: '1h ago', group: 'Today', tone: 'warning', read: false },
  { id: 'n-3', title: 'Invoice paid', description: 'Your July invoice of $79.00 was paid.', time: '3h ago', group: 'Today', tone: 'info', read: true },
  { id: 'n-4', title: 'License renews soon', description: 'The web license for Moonrise over Othrys renews in 7 days.', time: 'Yesterday', group: 'Earlier', tone: 'neutral', read: false, object: 'othrys' },
  { id: 'n-5', title: 'Archive copy failed', description: 'The nightly copy of Blue hour to Mnemosyne did not complete.', time: '2d ago', group: 'Earlier', tone: 'danger', read: true, object: 'selene' },
  { id: 'n-6', title: 'Teammate joined', description: 'Elio Sanz accepted your invitation.', time: '3d ago', group: 'Earlier', tone: 'neutral', read: true },
];
const SEED_OBJECTS: FilterOption[] = [
  { value: 'helios', label: 'Helios Studio' },
  { value: 'selene', label: 'Selene Weddings' },
  { value: 'eos', label: 'Eos Portraits' },
  { value: 'phoebe', label: 'Phoebe Light Lab' },
  { value: 'othrys', label: 'Othrys Lodge' },
  { value: 'l4', label: 'Studio L4' },
] as FilterOption[];
const TONES: NotificationTone[] = ['danger', 'warning', 'info', 'success', 'neutral'];

/**
 * A notification center made of Theya parts. Pure content, like ConfirmDialog:
 * the host owns the trigger and the surface (SidePanel, Popover, a page section).
 */
export function NotificationCenter({
  title,
  description,
  notifications = SEED,
  onMarkAllRead,
  onNotificationRead,
  onNotificationUnread,
  onDismiss,
  onOpenSettings,
  onClose,
  bordered = true,
  showStatusFilter = true,
  objectFilterLabel,
  objectOptions = SEED_OBJECTS,
  defaultObjectFilter = [],
}: NotificationCenterProps) {
  const { t } = useTheyaI18n();
  const T = t.notificationCenter;
  const ids = useId();
  const [items, setItems] = useState(notifications);
  useEffect(() => setItems(notifications), [notifications]);
  const [view, setView] = useState<'all' | 'unread'>('all');
  const [tones, setTones] = useState<string[]>([]);
  const [objects, setObjects] = useState<string[]>(defaultObjectFilter);
  const section = useRef<HTMLElement>(null);
  const pendingFocus = useRef<(() => HTMLElement | null) | null>(null);

  // Some actions remove the control just used ("Mark all read" hides itself,
  // clearing leaves with the empty state, a dismissed row takes its menu).
  // Next frame, if focus is lost, put it on a sensible target (2.4.3).
  useEffect(() => {
    if (!pendingFocus.current) return;
    const pick = pendingFocus.current;
    pendingFocus.current = null;
    requestAnimationFrame(() => {
      const lost = !document.activeElement || document.activeElement === document.body;
      if (!lost) return;
      const target = pick() ?? section.current;
      if (target === section.current && section.current && !section.current.hasAttribute('tabindex')) section.current.setAttribute('tabindex', '-1');
      target?.focus();
    });
  });

  const toneOptions = useMemo(() => TONES.map((tone) => ({ value: tone, label: T.tones[tone] }) as FilterOption), [T]);

  const shown = items.filter(
    (n) => (view === 'all' || !n.read) && (!tones.length || tones.includes(n.tone ?? 'neutral')) && (!objects.length || (n.object !== undefined && objects.includes(n.object))),
  );
  const filtering = view === 'unread' || tones.length > 0 || objects.length > 0;
  const unread = items.filter((n) => !n.read).length;

  const setRead = (n: CenterNotification, read: boolean) => {
    setItems((all) => all.map((x) => (x.id === n.id ? { ...x, read } : x)));
    if (read) onNotificationRead?.(n);
    else onNotificationUnread?.(n);
  };

  const open = (n: CenterNotification) => {
    if (!n.read) setRead(n, true);
  };

  const markAll = () => {
    setItems((all) => all.map((x) => ({ ...x, read: true })));
    onMarkAllRead?.();
    toast.success(T.allMarkedRead);
    pendingFocus.current = () => null;
  };

  const dismiss = (n: CenterNotification) => {
    const at = items.findIndex((x) => x.id === n.id);
    const visibleAt = shown.findIndex((x) => x.id === n.id);
    const neighbour = shown[visibleAt + 1] ?? shown[visibleAt - 1];
    setItems((all) => all.filter((x) => x.id !== n.id));
    onDismiss?.(n);
    actionToast({
      title: T.dismissed,
      description: n.title,
      icon: <Xmark />,
      onUndo: () =>
        setItems((all) => {
          const next = [...all];
          next.splice(at, 0, n);
          return next;
        }),
    });
    // Focus the row that took its place (or the one before the last).
    pendingFocus.current = () => (neighbour ? (section.current?.querySelector<HTMLElement>(`[data-notification="${neighbour.id}"] a, [data-notification="${neighbour.id}"] button`) ?? null) : null);
  };

  const clear = () => {
    setView('all');
    setTones([]);
    setObjects([]);
    pendingFocus.current = () => null;
  };

  const groups = useMemo(() => {
    const map = new Map<string, CenterNotification[]>();
    for (const n of shown) {
      const g = n.group ?? '';
      map.set(g, [...(map.get(g) ?? []), n]);
    }
    return [...map.entries()];
  }, [shown]);

  const pad = bordered ? '' : 'px-4';

  return (
    <section ref={section} data-slot="notifications-inbox" aria-labelledby={`${ids}-title`} className="flex flex-col gap-4 outline-none">
      <header className={cn('flex flex-wrap items-start justify-between gap-3', pad)}>
        <div className="min-w-0">
          <p id={`${ids}-title`} className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">
            {title ?? T.title}
          </p>
          {description && <p className="mt-1 font-body text-body-s text-[var(--color-text-text-subtler)]">{description}</p>}
        </div>
        <div className="flex items-center gap-1">
          {unread > 0 && (
            <Button size="md" appearance="ghost" tone="primary" leftIcon={<DoubleCheck />} onClick={markAll}>
              {T.markAllRead}
            </Button>
          )}
          {onOpenSettings && (
            <Button size="md" appearance="ghost" tone="secondary" iconOnly leftIcon={<Settings />} aria-label={T.settings} onClick={onOpenSettings} />
          )}
          {onClose && <Button size="md" appearance="ghost" tone="secondary" iconOnly leftIcon={<Xmark />} aria-label={T.close} onClick={onClose} />}
        </div>
      </header>

      <div className={cn('flex flex-wrap items-center gap-4', pad)}>
        {(showStatusFilter || objectOptions.length > 0) && (
          <div className="flex flex-wrap items-center gap-2">
            {showStatusFilter && <Filter label={T.status} options={toneOptions} value={tones} onValueChange={setTones} />}
            {objectOptions.length > 0 && <Filter label={objectFilterLabel ?? T.object} options={objectOptions} value={objects} onValueChange={setObjects} searchable />}
          </div>
        )}
        <ToggleGroup type="single" appearance="outlined" value={view} onValueChange={(v: string) => v && setView(v as 'all' | 'unread')} aria-label={T.filterLabel}>
          <ToggleGroupItem value="all">{T.all}</ToggleGroupItem>
          <ToggleGroupItem value="unread">
            {T.unread}
            {unread > 0 && <Badge className="ms-2">{unread}</Badge>}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Always mounted: the list redraws in place and the empty state mounts silently (4.1.3). */}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {shown.length > 0 ? T.count(shown.length) : filtering ? T.noMatches : T.empty}
      </p>

      <div className={cn('w-full', bordered && 'overflow-hidden rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]')}>
        {shown.length === 0 ? (
          filtering ? (
            <EmptyState
              titleAs="h3"
              icon={<Search />}
              title={T.noMatches}
              description={T.noMatchesHint}
              action={
                <Button appearance="outlined" tone="secondary" onClick={clear}>
                  {T.resetFilters}
                </Button>
              }
            />
          ) : (
            <EmptyState titleAs="h3" icon={<Bell />} title={T.empty} description={T.emptyHint} />
          )
        ) : (
          groups.map(([group, list], g) => (
            <div key={group}>
              {group && (
                <p
                  className={cn(
                    'bg-[var(--color-bg-neutral-bg-neutral-subtle)] px-5 py-2 font-body text-body-xs font-medium tracking-wide text-[var(--color-text-text-subtler)] uppercase',
                    g > 0 && 'border-t border-solid border-[var(--color-border-border-subtler)]',
                  )}
                >
                  {group}
                </p>
              )}
              <ul role="list" aria-label={T.groupLabel(group || T.title)} className="flex flex-col">
                {list.map((n) => (
                  <li
                    key={n.id}
                    data-notification={n.id}
                    className="relative not-first:before:pointer-events-none not-first:before:absolute not-first:before:inset-x-3 not-first:before:top-0 not-first:before:z-1 not-first:before:h-px not-first:before:bg-[var(--color-border-border-subtler)] not-first:before:content-['']"
                  >
                    <ListItem
                      interactive
                      href={n.href}
                      onClick={() => open(n)}
                      className="rounded-none"
                      leading={n.icon ?? <ToneIcon tone={(n.tone ?? 'neutral') as never} size="sm" />}
                      title={
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="min-w-0 truncate">{n.title}</span>
                          {!n.read && (
                            <>
                              <StatusDot tone="primary" className="shrink-0" />
                              <span className="sr-only">{T.unreadWord}</span>
                            </>
                          )}
                        </span>
                      }
                      description={n.description}
                      trailing={
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="md" appearance="ghost" tone="primary" iconOnly leftIcon={<KebabIconHorizontal className="size-4" />} aria-label={T.actionsFor(n.title)} />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {n.read ? (
                              <DropdownMenuItem onSelect={() => setRead(n, false)}>{T.markUnread}</DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem onSelect={() => setRead(n, true)}>
                                <Check />
                                {T.markRead}
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem tone="danger" onSelect={() => dismiss(n)}>
                              <Xmark />
                              {T.dismiss}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      }
                    >
                      <span className="font-body text-body-xs text-[var(--color-text-text-subtler)]">{n.time}</span>
                    </ListItem>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
