'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Toaster as SonnerToaster, toast as sonnerToast, type ExternalToast, type ToasterProps } from 'sonner';
import { Progress } from './progress';
import { SuccessCheck } from './success-check';
import { useTheme } from './use-theme';
import { getTheyaMessages } from '../../lib/i18n';
import { cn } from '../../lib/utils';

/**
 * Mount once near the app root. Trigger toasts with the `toast` this
 * module re-exports (not sonner's own): `import { toast } from
 * '@theya/shadcn/ui/sonner'`. Wires our token system into sonner's CSS
 * variable theming API rather than reskinning its DOM.
 *
 * `dark` forces the fixed dark-overlay surface (the same `-overlay-dark`/
 * `-on-dark` token family Tooltip's dark surface uses) regardless of the
 * page's own light/dark theme — the toast always reads the same, like a
 * floating notification rather than a themed page element. Default `false`
 * keeps the current theme-reactive surface (light tokens in light mode).
 *
 * `position` defaults to `"bottom-right"` (matches sonner's own library
 * default — set explicitly here so it's a documented choice, not an
 * implicit one).
 *
 * `closeButton` defaults to `true` (every toast gets one) — pass `false`
 * to turn it off globally, same sonner prop as before, just a different
 * default.
 *
 * Timing (WCAG 2.2.1): the timer pauses on hover and — unlike Sonner on
 * its own — while keyboard focus is inside the toasts. Toasts with an
 * action or cancel button stay until dismissed unless you pass a
 * `duration`. Plain toasts close after Sonner's 4 s; give users a
 * "keep notifications open" setting and feed it to `duration`
 * (`Number.POSITIVE_INFINITY`, or 10× the default).
 */
export interface DsToasterProps extends ToasterProps {
  dark?: boolean;
}

export function Toaster({ closeButton = true, dark = false, position = 'bottom-right', toastOptions, icons, ...props }: DsToasterProps) {
  const { resolvedTheme } = useTheme();

  // Sonner pauses toast timers while the list is hovered (onMouseEnter →
  // expanded) but not while it has keyboard focus, so Tab-ing to an action
  // can lose the race. Mirror focus into the same hover state: React derives
  // onMouseEnter/Leave from mouseover/mouseout, so dispatching those on the
  // list drives Sonner's own state. (Sonner 2.0.8.)
  useEffect(() => {
    const listOf = (node: EventTarget | null) => (node instanceof Element ? node.closest<HTMLElement>('[data-sonner-toaster]') : null);
    const onFocusIn = (e: FocusEvent) => {
      const list = listOf(e.target);
      if (list && listOf(e.relatedTarget) !== list) list.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, relatedTarget: null }));
    };
    const onFocusOut = (e: FocusEvent) => {
      const list = listOf(e.target);
      if (!list || listOf(e.relatedTarget) === list || list.matches(':hover')) return;
      list.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body }));
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <SonnerToaster
      theme={dark ? 'dark' : resolvedTheme}
      position={position}
      className="toaster group"
      closeButton={closeButton}
      // toast.success draws its check on (SuccessCheck); the other kinds keep Sonner's icons.
      icons={{ success: <SuccessCheck />, ...icons }}
      style={
        {
          // 400px per the Figma spec (width/width-notification) — applies to
          // both surfaces, not just dark.
          '--width': 'var(--size-width-width-notification)',
          ...(dark
            ? {
                '--normal-bg': 'var(--color-bg-surface-bg-surface-overlay-dark)',
                '--normal-text': 'var(--color-text-text-on-dark)',
                // No border on the dark surface — same call as Tooltip's dark
                // surface (shadow carries the edge, not a border color).
                '--normal-border': 'transparent',
              }
            : {
                // A theme can give toasts their own colours (Ash: --toast-*, FUME T5 #332).
                '--normal-bg': 'var(--toast-bg, var(--color-bg-surface-bg-surface-overlay))',
                '--normal-text': 'var(--toast-text, var(--color-text-text))',
                '--normal-border': 'var(--toast-border, var(--color-border-border))',
              }),
          '--border-radius': 'var(--size-border-radius-border-radius-2xl)',
          '--toast-close-button-transform': 'translateY(-50%)',
          // Sonner pins its <ol> at z-index 999999999, above everything incl.
          // tooltips; put it on the shared layering scale instead (inline
          // style beats its stylesheet). Fallback = the token's value.
          zIndex: 'var(--z-index-toast, 600)',
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast:
            'group toast has-[[data-description]]:items-start! has-[[data-description]]:[&_[data-icon]]:mt-1 ' +
            (dark ? 'border-0! shadow-elevation-md!' : 'border! border-solid! shadow-elevation-md!') +
            ' has-[[data-close-button]]:pe-12!' +
            // A toast is a Tab stop (Sonner, alt+T): Theya's focus ring
            // instead of Sonner's faint 2px rgba(0,0,0,.2) one.
            // Forced colors drop the ring (a box-shadow): an inset Highlight
            // outline instead, inside the toast list's clip (a11y-forced, 2026-11-16).
            ' focus-visible:outline-none! focus-visible:focus-ring! forced-colors:focus-visible:[outline:2px_solid_Highlight]! forced-colors:focus-visible:[outline-offset:-2px]!',
          content: 'flex-1 min-w-0',
          // Sonner injects its own unlayered stylesheet ([data-sonner-toast]
          // [data-title] etc.), which beats Tailwind's @layer utilities — so
          // every type/shadow/border class here needs `!`, or the toast falls
          // back to Sonner's 15/22.5 w500 title and its own grey 13/18.2 description.
          title: 'font-body! text-body-m! font-semibold!',
          description: dark ? 'font-body! text-body-s! text-[var(--color-text-text-subtle-on-dark)]!' : 'font-body! text-body-s! text-[var(--toast-text-subtle,var(--color-text-text-subtler))]!',
          // Sonner paints [data-button] with --normal-text / --normal-bg (a near-black
          // pill on light) and its own 4px radius and weight 500; `!` keeps Theya's.
          actionButton: 'bg-[var(--color-bg-primary-bg-primary)]! text-[var(--color-text-text-on-primary)]! rounded-[var(--size-border-radius-border-radius-sm)]! font-medium!',
          cancelButton: dark
            ? 'bg-[var(--color-bg-secondary-bg-secondary-subtler-on-dark-hover)]! text-[var(--color-text-text-subtle-on-dark)]! rounded-[var(--size-border-radius-border-radius-sm)]! font-medium!'
            : 'bg-[var(--color-bg-neutral-bg-neutral-subtle)]! text-[var(--toast-text-subtle,var(--color-text-text-subtler))]! rounded-[var(--size-border-radius-border-radius-sm)]! font-medium!',
          closeButton:
            'size-7! rounded-[var(--size-border-radius-border-radius-sm)]! border-0! bg-transparent! max-sm:after:absolute max-sm:after:-inset-2 max-sm:after:content-[""] opacity-80! ' +
            (dark ? 'text-[var(--color-icon-icon-subtler-on-dark)]! hover:bg-[var(--color-bg-secondary-bg-secondary-subtler-on-dark-hover)]!' : 'text-[var(--color-icon-icon-subtle)]! hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)]!') +
            ' start-auto! end-[13px]! top-1/2! transition-colors hover:opacity-100! ' +
            'focus-visible:outline-none! focus-visible:focus-ring! forced-colors:focus-visible:[outline:2px_solid_Highlight]! forced-colors:focus-visible:[outline-offset:-2px]! [&_svg]:size-4!',
          error: dark ? '[&_[data-icon]]:text-[var(--color-icon-icon-danger-on-dark)]' : '[&_[data-icon]]:text-[var(--color-icon-icon-danger)]',
          success: dark ? '[&_[data-icon]]:text-[var(--color-icon-icon-success-on-dark)]' : '[&_[data-icon]]:text-[var(--color-icon-icon-success)]',
          // Fixed 2026-09-26 (DS-wide token pass): '--color-icon-icon-warning-bright' was
          // never a real token — same invented-token bug already fixed on StatusDot
          // earlier this session, missed here. Swapped to the real
          // '--color-icon-icon-warning' token, matching the error/success/info
          // siblings' own light-theme pattern exactly.
          warning: dark ? '[&_[data-icon]]:text-[var(--color-icon-icon-warning-on-dark)]' : '[&_[data-icon]]:text-[var(--color-icon-icon-warning)]',
          info: dark ? '[&_[data-icon]]:text-[var(--color-icon-icon-info-on-dark)]' : '[&_[data-icon]]:text-[var(--color-icon-icon-info)]',
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}

// Token re-points for parts of toast.progress on the dark toast surface
// (sonner marks it with data-sonner-theme="dark" on the toaster list).
// The track is white at 10% and the fill the dark-theme primary (blue-200), so
// the fill is 3:1 or more against the track (WCAG 1.4.11; at 20% white it was 2.8:1).
const ON_DARK =
  '[[data-sonner-theme=dark]_&]:[--color-bg-neutral-bg-neutral-subtle:var(--white-a100)] ' +
  '[[data-sonner-theme=dark]_&]:[--color-icon-icon-primary:var(--color-blue-blue-200)] ' +
  '[[data-sonner-theme=dark]_&]:[--color-text-text-subtler:var(--color-text-text-subtle-on-dark)] ' +
  '[[data-sonner-theme=dark]_&]:[--color-text-text:var(--color-text-text-on-dark)]';

/** Data for `toast.progress` — everything toast() takes except description, plus the required value. */
export type ProgressToastData = Omit<ExternalToast, 'description'> & {
  /** 0-100. Out-of-range values are clamped. */
  value: number;
  description?: ReactNode;
};

// A toast with a button stays until dismissed (WCAG 2.2.1): reaching the
// button by keyboard or screen reader takes longer than Sonner's 4 s.
// An explicit `duration` (e.g. actionToast's grace window) still wins.
const persistIfActionable = (data?: ExternalToast): ExternalToast | undefined =>
  data && (data.action || data.cancel) && data.duration === undefined ? { duration: Number.POSITIVE_INFINITY, closeButton: true, ...data } : data;

type ToastApi = typeof sonnerToast & {
  progress: (message: Parameters<typeof sonnerToast>[0], data: ProgressToastData) => ReturnType<typeof sonnerToast>;
  accent: (message: Parameters<typeof sonnerToast>[0], data?: ExternalToast) => ReturnType<typeof sonnerToast>;
};

/**
 * sonner's API with these additions:
 * - A toast with an `action` or `cancel` persists until dismissed
 *   unless you pass a `duration`.
 * - `toast.error` persists until dismissed (an error scrolled past is
 *   an error hit again) and always renders a close button.
 * - `toast.warning` always renders a close button.
 * - `toast.progress` composes our Progress bar into the description
 *   slot for a percentage-driven toast sonner has no primitive for.
 *   Keep the returned id and call it again to update in place; pass
 *   `description` explicitly on whatever toast ends the sequence
 *   (sonner MERGES a same-id update, it doesn't replace the toast).
 * - `toast.accent` is the sixth, odd-one-out kind from the Figma spec
 *   (Feedback/Toaster): a fixed light-blue surface, independent of the
 *   Toaster's own `dark` mode — it stays the same light-blue tint whether
 *   the rest of the toasts on the page are light or dark. For a message
 *   that should read as "worth noticing" rather than any of the five
 *   status kinds (a tip, a new-feature callout, not success/error/warning/
 *   info about an action just taken).
 */
export const toast: ToastApi = Object.assign(((message: Parameters<ToastApi>[0], data?: ExternalToast) => sonnerToast(message, persistIfActionable(data))) as ToastApi, sonnerToast, {
  error: ((message: Parameters<ToastApi['error']>[0], data?: Parameters<ToastApi['error']>[1]) =>
    sonnerToast.error(message, { duration: Number.POSITIVE_INFINITY, closeButton: true, ...data })) as ToastApi['error'],
  warning: ((message: Parameters<ToastApi['warning']>[0], data?: Parameters<ToastApi['warning']>[1]) =>
    sonnerToast.warning(message, { closeButton: true, ...persistIfActionable(data) })) as ToastApi['warning'],
  success: ((message: Parameters<ToastApi['success']>[0], data?: ExternalToast) => sonnerToast.success(message, persistIfActionable(data))) as ToastApi['success'],
  info: ((message: Parameters<ToastApi['info']>[0], data?: ExternalToast) => sonnerToast.info(message, persistIfActionable(data))) as ToastApi['info'],
  message: ((message: Parameters<ToastApi['message']>[0], data?: ExternalToast) => sonnerToast.message(message, persistIfActionable(data))) as ToastApi['message'],
  progress: ((message: Parameters<ToastApi>[0], { value, description, classNames, ...rest }: ProgressToastData) => {
    // Clamp to 0..100 so a stray value never overflows the bar or the label.
    const percent = value < 0 ? 0 : value > 100 ? 100 : value;
    return sonnerToast(message, {
      duration: Number.POSITIVE_INFINITY,
      ...rest,
      classNames: {
        ...classNames,
        toast: cn('has-[[data-action]]:pe-13!', classNames?.toast),
        actionButton: cn(
          // Ghost action. The Toaster's filled actionButton classes are `!` too,
          // so colour and fill go through data-[button]: for higher specificity
          // instead of relying on stylesheet order.
          'absolute! end-[13px]! top-3! h-7! rounded-[var(--size-border-radius-border-radius-sm)]! border-0! data-[button]:bg-transparent! px-2! ' +
            'text-body-xs! font-medium! data-[button]:text-[var(--color-text-text)]! opacity-80! shadow-none! transition-colors ' +
            'data-[button]:hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)]! hover:opacity-100! focus-visible:outline-none! ' +
            'focus-visible:focus-ring! forced-colors:focus-visible:[outline:2px_solid_Highlight]! forced-colors:focus-visible:[outline-offset:-2px]! ' +
            ON_DARK,
          classNames?.actionButton,
        ),
      },
      description: (
        // On the dark surface (Toaster `dark`, or the dark theme) the track, the
        // % label and the ghost action re-point to their on-dark values: the
        // `dark` Toaster sits on light-theme tokens, where a light gray track
        // on the dark toast read as a glitch.
        // --toast-text-subtle / --toast-progress: a themed toast's pale text and bar fill (Ash, #342).
        <div className={cn('flex flex-col gap-1', ON_DARK, '[--progress-fill:var(--toast-progress,var(--color-icon-icon-primary))]')}>
          {description}
          <div className="flex items-center gap-2">
            <span className="shrink-0 font-body text-body-xs text-[var(--toast-text-subtle,var(--color-text-text-subtler))] tabular-nums">{Math.round(percent)}%</span>
            {/* Named after the toast's own message: an unnamed progressbar
                is an axe aria-progressbar-name violation and is announced
                as just "progress bar". */}
            <Progress value={percent} aria-label={typeof message === 'string' ? message : getTheyaMessages().toaster.progress} className="flex-1" />
          </div>
        </div>
      ),
    });
  }) as ToastApi['progress'],
  accent: ((message: Parameters<typeof sonnerToast>[0], data?: ExternalToast) => {
    const { classNames, ...rest } = persistIfActionable(data) ?? {};
    return sonnerToast(message, {
      ...rest,
      classNames: {
        ...classNames,
        // Fixed light-blue surface (bg-primary-subtle, same value as
        // bg-info-subtle in the Figma file) — `!` because this overrides
        // the Toaster's own --normal-bg/-text/-border, on top of dark mode.
        toast: cn(
          'bg-[var(--color-bg-primary-bg-primary-subtle)]! border-transparent! text-[var(--color-text-text)]! shadow-elevation-md!',
          classNames?.toast,
        ),
        title: cn('font-body! text-body-m! font-semibold!', classNames?.title),
        description: cn('font-body! text-body-s! text-[var(--color-text-text-subtler)]!', classNames?.description),
        closeButton: cn(
          'size-7! rounded-[var(--size-border-radius-border-radius-sm)]! border-0! bg-transparent! max-sm:after:absolute max-sm:after:-inset-2 max-sm:after:content-[""] text-[var(--color-icon-icon-subtle)]! opacity-80! ' +
            'start-auto! end-[13px]! top-1/2! transition-colors hover:bg-[var(--color-bg-primary-bg-primary-subtle-hover)]! hover:opacity-100! ' +
            'focus-visible:outline-none! focus-visible:focus-ring! forced-colors:focus-visible:[outline:2px_solid_Highlight]! forced-colors:focus-visible:[outline-offset:-2px]! [&_svg]:size-4!',
          classNames?.closeButton,
        ),
      },
    });
  }) as ToastApi['accent'],
});
