'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../lib/utils';

/**
 * TabNav — links to separate pages that look like underline Tabs (FUME T5 #332,
 * Мария 30.12.2026). Unlike Tabs (one page, panels, role="tablist") and RouteTabs
 * (a tab kept in the page's URL parameter), each item is a real link: Tab moves
 * between them, and the current page is marked with aria-current="page".
 *
 * Theme hooks shared with Tabs: --theme-tabs-weight (label weight) and
 * --theme-tabs-indicator (the current page's line).
 */
export interface TabNavProps extends React.ComponentProps<'nav'> {
  /** Names the navigation landmark, e.g. "Shop sections". Required: a page often has several navs. */
  'aria-label': string;
}

export function TabNav({ className, children, ...props }: TabNavProps) {
  return (
    <nav data-slot="tab-nav" className={cn('min-w-0', className)} {...props}>
      {/* Scrolls sideways on narrow screens, over the same hairline as Tabs. */}
      <ul className="flex gap-0.5 overflow-x-auto border-b border-solid border-[var(--color-border-border-subtler)] [scrollbar-width:none]">
        {children}
      </ul>
    </nav>
  );
}

export interface TabNavLinkProps extends React.ComponentProps<'a'> {
  /** This link is the current page: aria-current="page" and the underline. */
  current?: boolean;
  /** Render your router's link (Next.js Link, React Router NavLink) as the item. */
  asChild?: boolean;
}

export function TabNavLink({ className, current = false, asChild = false, ...props }: TabNavLinkProps) {
  const Comp = asChild ? Slot : 'a';
  return (
    <li className="flex shrink-0">
      <Comp
        data-slot="tab-nav-link"
        aria-current={current ? 'page' : undefined}
        className={cn(
          // Same frame and colours as an underline TabsTrigger.
          '-mb-px inline-flex items-center gap-2 whitespace-nowrap no-underline',
          'rounded-t-[var(--size-border-radius-border-radius-md)] border-b-2 border-solid border-transparent',
          'px-3 py-2.5 font-body text-body-m [font-weight:var(--theme-tabs-weight,var(--font-weight-medium))] text-[var(--color-text-text-subtler)]',
          'transition-[background-color,color,border-color] duration-standard ease-enter motion-reduce:transition-none',
          'not-aria-[current=page]:hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] not-aria-[current=page]:hover:text-[var(--color-text-text)]',
          'aria-[current=page]:border-[var(--theme-tabs-indicator,var(--color-border-border-primary))] aria-[current=page]:text-[var(--color-text-text-link)]',
          // Inset ring: the list scrolls, so an outer ring would be clipped (as on Tabs).
          'outline-none focus-visible:focus-ring-inset',
          'forced-colors:aria-[current=page]:border-[Highlight]',
          '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
          className,
        )}
        {...props}
      />
    </li>
  );
}
