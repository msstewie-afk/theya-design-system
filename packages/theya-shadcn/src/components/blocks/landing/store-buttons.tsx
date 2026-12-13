'use client';

import { useEffect, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../../lib/utils';

export type Store = 'app-store' | 'google-play';
export type StoreDevice = 'ios' | 'android' | 'other';

export interface StoreButtonsProps extends ComponentProps<'div'> {
  /** The App Store page. Leave out when the app is not on iOS. */
  appStore?: string;
  /** The Google Play page. Leave out when the app is not on Android. */
  googlePlay?: string;
  /**
   * `device` (default): one button on a phone or tablet — App Store on
   * iPhone and iPad, Google Play on Android — and both on a computer.
   * `both`: always both.
   */
  show?: 'device' | 'both';
  /** Pretend to be this device (stories, tests). Default: read the browser. */
  device?: StoreDevice;
  /**
   * The official badges, when you have them (needed at launch: the stores
   * ask for their own artwork). Each replaces the drawn button's content;
   * the link and the device choice stay.
   */
  badges?: Partial<Record<Store, ReactNode>>;
  /** Default 'lg' (48px); 'md' 40px, 'xl' 56px for a hero. */
  size?: 'md' | 'lg' | 'xl';
}

/** Which store this browser belongs to. iPadOS reports itself as a Mac with touch. */
export function detectStoreDevice(): StoreDevice {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  return 'other';
}

// Drawn marks in the stores' own manner: a filled white apple, and the
// four-colour play triangle. raw-ok: brand colours, not theme colours.
function AppleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path fill="#00c3ff" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" />
      <path fill="#00e676" d="M3.6 1.8 13.4 12l3.1-3.1L5 2.1c-.5-.3-1-.4-1.4-.3Z" />
      <path fill="#ff3d47" d="M3.6 22.2 13.4 12l3.1 3.1L5 21.9c-.5.3-1 .4-1.4.3Z" />
      <path fill="#ffc400" d="m16.5 8.9 3.7 2.2c.7.4.7 1.4 0 1.8l-3.7 2.2-3.1-3.1Z" />
    </svg>
  );
}

const SIZE = {
  md: { box: 'h-10 gap-2 ps-3 pe-4', mark: 'size-5', top: 'text-[0.5625rem] leading-[0.75rem]', name: 'text-[0.9375rem] leading-[1.125rem]' },
  lg: { box: 'h-12 gap-2.5 ps-3.5 pe-5', mark: 'size-6', top: 'text-[0.625rem] leading-[0.875rem]', name: 'text-[1.125rem] leading-[1.25rem]' },
  xl: { box: 'h-14 gap-3 ps-4 pe-6', mark: 'size-7', top: 'text-[0.6875rem] leading-[0.875rem]', name: 'text-[1.375rem] leading-[1.5rem]' },
} as const;

const LABEL: Record<Store, { top: string; name: string }> = {
  'app-store': { top: 'Download on the', name: 'App Store' },
  'google-play': { top: 'Get it on', name: 'Google Play' },
};

/**
 * App store buttons for a landing page: black, borderless, two lines and the
 * stores' own marks (a white apple, the four-colour play triangle), like the
 * stores' badges, and one per device. The page renders both first (also on the
 * server) and narrows to the visitor's store after it loads, so nothing
 * shifts for a computer and a phone sees its own store.
 *
 * The drawn buttons are for building and previews; swap in the official
 * badges through `badges` before launch.
 */
export function StoreButtons({ appStore, googlePlay, show = 'device', device, badges, size = 'lg', className, ...props }: StoreButtonsProps) {
  const [detected, setDetected] = useState<StoreDevice>(device ?? 'other');
  useEffect(() => {
    if (!device) setDetected(detectStoreDevice());
  }, [device]);
  const current = device ?? detected;

  const stores: [Store, string][] = [];
  if (appStore && (show === 'both' || current !== 'android')) stores.push(['app-store', appStore]);
  if (googlePlay && (show === 'both' || current !== 'ios')) stores.push(['google-play', googlePlay]);

  return (
    <div data-slot="store-buttons" className={cn('flex flex-wrap items-center gap-3', className)} {...props}>
      {stores.map(([store, href]) => (
        <a
          key={store}
          href={href}
          data-store={store}
          // The visible text reads "Download on the App Store": the name says the same.
          aria-label={`${LABEL[store].top} ${LABEL[store].name}`}
          className={cn(
            // raw-ok: the stores' badges are black with white type in every theme; not a theme color.
            'inline-flex items-center rounded-[var(--size-border-radius-border-radius-lg)] border border-solid border-transparent bg-[#000000] text-[#ffffff] no-underline',
            'outline-none ring-offset-2 ring-offset-[var(--color-bg-surface-bg-surface-base)] transition-[opacity] duration-fast ease-standard focus-visible:ring-2 focus-visible:ring-[var(--color-focus-focus-ring)] hover:opacity-85',
            // Forced colors: the black fill is dropped; the edge shows as a link.
            'forced-colors:border-[LinkText]',
            badges?.[store] ? 'p-0' : SIZE[size].box,
          )}
        >
          {badges?.[store] ?? (
            <>
              {store === 'app-store' ? (
                // The apple's leaf sits high: nudge it so the mark centres optically.
                <AppleMark className={cn('shrink-0 -translate-y-px', SIZE[size].mark)} />
              ) : (
                <PlayMark className={cn('shrink-0', SIZE[size].mark)} />
              )}
              <span className="flex flex-col items-start">
                <span className={cn('font-body font-medium tracking-[0.02em] whitespace-nowrap', SIZE[size].top)}>{LABEL[store].top}</span>
                <span className={cn('font-body font-semibold tracking-[-0.01em] whitespace-nowrap', SIZE[size].name)}>{LABEL[store].name}</span>
              </span>
            </>
          )}
        </a>
      ))}
    </div>
  );
}
