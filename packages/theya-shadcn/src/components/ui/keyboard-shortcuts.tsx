'use client';

import { Fragment, useEffect, useState, type ComponentProps, type ReactElement, type ReactNode, type RefObject } from 'react';
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './dialog';
import { Kbd } from './kbd';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { isApplePlatform, isCharacterHotkey, isTypingTarget, matchesHotkey } from '../../lib/hotkey';

export interface Shortcut {
  /** Keys pressed together: ['Mod', 'K']. "then" makes a sequence: ['g', 'then', 'd']. "Mod" is ⌘ on Apple, Ctrl elsewhere; Shift, Alt and Enter show as ⇧ ⌥ ⏎ on Apple. */
  keys: string[];
  description: string;
}

export interface ShortcutGroup {
  heading?: string;
  shortcuts: Shortcut[];
}

export interface KeyboardShortcutsProps extends Omit<ComponentProps<typeof DialogContent>, 'children' | 'title'> {
  groups: ShortcutGroup[];
  /** Default: the localized "Keyboard shortcuts". */
  title?: ReactNode;
  description?: ReactNode;
  /** A button that opens the dialog. */
  trigger?: ReactElement;
  /**
   * Opens the dialog from anywhere: "?" or a chord like "Mod+/". A single
   * character is ignored while people type. Give people a way to turn it
   * off or remap it, or limit it with scopeRef (2.1.4).
   */
  hotkey?: string;
  /** The hotkey only works while focus is inside this element. */
  scopeRef?: RefObject<HTMLElement | null>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const APPLE_KEYS: Record<string, string> = { Mod: '⌘', Shift: '⇧', Alt: '⌥', Enter: '⏎' };

function keyLabel(key: string) {
  if (isApplePlatform()) return APPLE_KEYS[key] ?? key;
  return key === 'Mod' ? 'Ctrl' : key;
}

/**
 * One shortcut's keys. Keys pressed together share one Kbd ("⌘ K"); "then"
 * splits a sequence into steps, each its own Kbd, with the word between.
 */
function Keys({ keys, then }: { keys: string[]; then: string }) {
  const steps: string[][] = [[]];
  for (const key of keys) {
    if (key.toLowerCase() === 'then') steps.push([]);
    else steps[steps.length - 1].push(key);
  }
  return (
    <>
      {steps.map((step, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="px-0.5 font-body text-body-xs text-[var(--color-text-text-subtler)]">{then}</span>}
          <Kbd>{step.map(keyLabel).join(' ')}</Kbd>
        </Fragment>
      ))}
    </>
  );
}

/** A help dialog listing the app's keyboard shortcuts, opened from a button or a hotkey. */
export function KeyboardShortcuts({
  groups,
  title,
  description,
  trigger,
  hotkey,
  scopeRef,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  ...contentProps
}: KeyboardShortcutsProps) {
  const { t } = useTheyaI18n();
  const [own, setOwn] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : own;

  const setOpen = (next: boolean) => {
    if (!controlled) setOwn(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!hotkey) return;
    const single = isCharacterHotkey(hotkey);
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      // A single character must not fire while typing; chords with a modifier may.
      if (single && isTypingTarget(event.target)) return;
      const scope = scopeRef?.current;
      if (scopeRef && (!scope || !(event.target instanceof Node) || !scope.contains(event.target))) return;
      if (!matchesHotkey(event, hotkey)) return;
      event.preventDefault();
      if (!controlled) setOwn(true);
      onOpenChange?.(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [hotkey, scopeRef, controlled, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent data-component="keyboard-shortcuts" className={cn('max-w-md', className)} {...contentProps}>
        <DialogHeader>
          <DialogTitle>{title ?? t.shortcutsHelp.title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <DialogBody className="max-h-[60svh] gap-6 pt-2">
          {groups.map((group, g) => (
            <section key={g} className="flex flex-col gap-1">
              {group.heading && (
                <h3 className="mb-1 font-heading text-heading-3xs uppercase tracking-[0.07em] text-[var(--color-text-text-subtler)]">{group.heading}</h3>
              )}
              <dl className="flex flex-col">
                {group.shortcuts.map((s, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 py-1.5">
                    <dt className="min-w-0 font-body text-body-m text-[var(--color-text-text)]">{s.description}</dt>
                    <dd className="flex shrink-0 items-center gap-1">
                      <Keys keys={s.keys} then={t.shortcutsHelp.then} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
