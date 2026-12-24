'use client';

import type { ReactNode } from 'react';
import { Trash } from 'iconoir-react';
import { toast } from './sonner';
import { getTheyaMessages } from '../../lib/i18n';

export interface ActionToastOptions {
  /** What was done: "Gallery archived". */
  title: string;
  /** The object, when the title does not name it. */
  description?: string;
  /**
   * Grace period before the action commits, in ms. Default 10 000 — long
   * enough to reach Undo by keyboard or screen reader. Scale it up with the
   * person's "more time" setting (2.2.1); don't shorten it.
   */
  duration?: number;
  /** Default: the localized "Undo". */
  undoLabel?: string;
  /** Default: a trash can. Pass null to show no icon. */
  icon?: ReactNode;
  /** Put the change back. */
  onUndo?: () => void;
  /** Make the change final: the window ran out or the toast was swiped away. */
  onCommit?: () => void;
}

const STYLE_ID = 'theya-action-toast-style';

// The drain bar shows the time that is left, so it keeps moving under
// prefers-reduced-motion: the explicit copy of the rule in that media query
// marks it as a deliberate choice rather than an oversight.
const CSS = `
@keyframes theya-action-toast-drain { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.theya-action-toast-bar {
  position: absolute; inset-inline: 16px; bottom: 6px; height: 2px; border-radius: 9999px;
  background: currentColor; opacity: 0.6; pointer-events: none;
  transform-origin: left center;
  animation-name: theya-action-toast-drain; animation-timing-function: linear; animation-fill-mode: forwards;
}
[dir="rtl"] .theya-action-toast-bar { transform-origin: right center; }
[data-sonner-toast][data-expanded="true"] .theya-action-toast-bar,
[data-sonner-toaster]:hover .theya-action-toast-bar,
[data-sonner-toaster]:focus-within .theya-action-toast-bar { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .theya-action-toast-bar { animation-name: theya-action-toast-drain; animation-timing-function: linear; }
}
`;

function ensureStyle() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = CSS;
  document.head.appendChild(el);
}

/**
 * Optimistic destructive action: apply the change first, then show a toast
 * with Undo and a grace period. Undo rolls it back; otherwise the action
 * commits once, when the toast closes. No close button on purpose: closing
 * would commit early while reading like "hide this notice".
 * Returns the toast id.
 */
export function actionToast({
  title,
  description,
  duration = 10_000,
  undoLabel,
  icon,
  onUndo,
  onCommit,
}: ActionToastOptions): string | number {
  ensureStyle();
  let undone = false;
  let committed = false;
  const commit = () => {
    if (undone || committed) return;
    committed = true;
    onCommit?.();
  };

  return toast(
    // A fragment, not a wrapper: the title stays the toast title's own text.
    <>
      {title}
      <span data-slot="action-toast" aria-hidden="true" className="theya-action-toast-bar" style={{ animationDuration: `${duration}ms` }} />
    </>,
    {
      description,
      duration,
      closeButton: false,
      // Wrapped so the icon stays hidden whatever the toast layer does to it.
      icon: icon === null ? undefined : (
        <span aria-hidden="true" className="contents [&_svg]:size-4">
          {icon ?? <Trash />}
        </span>
      ),
      action: {
        label: undoLabel ?? getTheyaMessages().actionToast.undo,
        onClick: () => {
          if (committed) return;
          undone = true;
          onUndo?.();
        },
      },
      onAutoClose: commit,
      onDismiss: commit,
    },
  );
}
