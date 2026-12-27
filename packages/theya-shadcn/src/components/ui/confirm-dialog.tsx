'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog';
import { Label } from './label';
import { TextField } from './text-field';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';

export interface ConfirmDialogProps {
  title: ReactNode;
  titleSize?: 'md' | 'lg';
  description?: ReactNode;
  /** Body content between the header and the footer. */
  children?: ReactNode;
  /**
   * Text that has to be typed exactly (a portal address, a name) before the
   * confirm button turns on. Without it, a click confirms.
   */
  confirmValue?: string;
  /** Show the required value in the mono font. Default true: it is usually an identifier. */
  confirmValueMono?: boolean;
  /** Default "Delete" for danger, "Confirm" for neutral (2.4.6). */
  confirmLabel?: string;
  cancelLabel?: string;
  confirmIcon?: ReactNode;
  /** Default danger. */
  tone?: 'neutral' | 'danger';
  onConfirm?: () => void;
  /**
   * Where focus goes after a confirmed action, when the opener is about to
   * disappear with it (a revoked key's row). Called at the moment of the
   * click; focus lands there directly when the dialog closes, without a stop
   * on a surrounding container, so a screen reader doesn't read that container
   * over the action's own status message (2.4.3, 4.1.3).
   */
  focusAfterConfirm?: () => HTMLElement | null | undefined;
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Dividers follow the body by default: drawn around it, left out when there is none. */
  showHeaderDivider?: boolean;
  showFooterDivider?: boolean;
  contentGap?: 'none' | 'md' | 'sm';
}

// Landmarks and containers that are likely to survive when the row holding
// the trigger is removed by the confirmed action.
const SURVIVOR = '[role="region"], [role="dialog"], section, main, form';

/**
 * Remembers who opened the dialog and, if that element is gone after the
 * dialog closes, moves focus to its nearest surviving container (2.4.3).
 */
function useFocusRescue() {
  const opener = useRef<HTMLElement | null>(null);
  const shelter = useRef<HTMLElement | null>(null);

  const remember = () => {
    const el = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    opener.current = el;
    shelter.current = el?.parentElement?.closest<HTMLElement>(SURVIVOR) ?? null;
  };

  // Idempotent: safe to schedule from several exits.
  const rescue = () => {
    const opened = opener.current;
    const target = shelter.current;
    requestAnimationFrame(() => {
      if (!opened || opened.isConnected) return;
      const lost = !document.activeElement || document.activeElement === document.body;
      if (!lost || !target?.isConnected) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus();
    });
  };

  return { remember, rescue };
}

/**
 * A modal confirmation for irreversible, high-stakes actions. Optionally asks
 * for a value to be typed exactly before the action unlocks.
 */
export function ConfirmDialog({
  title,
  titleSize,
  description,
  children,
  confirmValue,
  confirmValueMono = true,
  confirmLabel,
  cancelLabel,
  confirmIcon,
  tone = 'danger',
  onConfirm,
  focusAfterConfirm,
  trigger,
  open: openProp,
  onOpenChange,
  showHeaderDivider,
  showFooterDivider,
  contentGap,
}: ConfirmDialogProps) {
  const { t } = useTheyaI18n();
  const fieldId = useId();
  const [ownOpen, setOwnOpen] = useState(false);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : ownOpen;
  const [typed, setTyped] = useState('');
  const { remember, rescue } = useFocusRescue();
  // Set by a confirm that names its own focus target: Radix's own return to
  // the (removed) trigger is then skipped.
  const focusHandled = useRef(false);

  const setOpen = (next: boolean) => {
    if (next) remember();
    else rescue();
    if (!next) setTyped('');
    if (!controlled) setOwnOpen(next);
    onOpenChange?.(next);
  };

  // A controlled dialog opened from outside still needs its opener.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !wasOpen.current) remember();
    wasOpen.current = open;
  });

  // Removed together with its row while open: Radix never reports the close,
  // so the rescue has to run on unmount as well.
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(
    () => () => {
      if (openRef.current) rescue();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const needsValue = confirmValue !== undefined && confirmValue !== '';
  const matches = !needsValue || typed === confirmValue;
  const hasBody = needsValue || children !== undefined;
  // Dividers frame content of the caller's own; the typing field alone needs none.
  const headerDivider = showHeaderDivider ?? children !== undefined;
  const footerDivider = showFooterDivider ?? children !== undefined;
  const actionLabel = confirmLabel ?? (tone === 'danger' ? t.confirmAction.delete : t.confirmAction.confirm);

  const valueNode = <span className={cn('text-[var(--color-text-text)]', confirmValueMono && 'font-mono')}>{confirmValue}</span>;

  return (
    <AlertDialog open={open} onOpenChange={setOpen} titleSize={titleSize} contentGap={contentGap ?? (hasBody && !headerDivider ? 'none' : undefined)}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogContent data-slot="confirm-dialog"
        onCloseAutoFocus={(e) => {
          if (focusHandled.current) e.preventDefault();
          focusHandled.current = false;
        }}
      >
        <AlertDialogHeader showDivider={headerDivider}>
          <AlertDialogTitle size={titleSize}>{title}</AlertDialogTitle>
          {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        </AlertDialogHeader>
        {hasBody && (
          <AlertDialogBody className="flex-none pt-0 pb-5">
            {children}
            {needsValue && (
              <div className="flex flex-col gap-2">
                <Label htmlFor={fieldId}>
                  {/* Long addresses wrap anywhere instead of widening the dialog. */}
                  <span className="min-w-0 [overflow-wrap:anywhere]">{t.confirmAction.typeValue(valueNode)}</span>
                </Label>
                <TextField
                  id={fieldId}
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={confirmValue}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className={confirmValueMono ? 'font-mono' : undefined}
                  widthSize="full"
                />
              </div>
            )}
          </AlertDialogBody>
        )}
        <AlertDialogFooter showDivider={footerDivider}>
          <AlertDialogCancel appearance="outlined" tone="secondary">
            {cancelLabel ?? t.common.cancel}
          </AlertDialogCancel>
          <AlertDialogAction
            tone={tone === 'danger' ? 'danger' : 'primary'}
            leftIcon={confirmIcon}
            disabled={!matches}
            onClick={() => {
              const target = focusAfterConfirm?.();
              if (target) {
                focusHandled.current = true;
                // After the dialog has released its focus trap.
                requestAnimationFrame(() => {
                  if (target.isConnected) target.focus();
                  else rescue();
                });
              } else rescue();
              onConfirm?.();
            }}
          >
            {actionLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
