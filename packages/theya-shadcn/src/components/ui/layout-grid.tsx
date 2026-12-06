'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../lib/utils';

/**
 * LayoutGrid — the page column grid (styles/layout-grid.css): 4 columns on a
 * phone, 8 from 768 px, 12 from 1024 px, gaps and margins from tokens.
 * Opt-in: only its own children are placed on it.
 */
export type LayoutGridProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Render the child element as the grid (a <section>, <main>). */
  asChild?: boolean;
  /** `none`: columns meet edge to edge (a photo against its cards); the outer margin stays. */
  gap?: 'default' | 'none';
};

export const LayoutGrid = React.forwardRef<HTMLDivElement, LayoutGridProps>(({ asChild, gap = 'default', className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'div';
  return <Comp ref={ref} data-slot="layout-grid" data-gap={gap === 'none' ? 'none' : undefined} className={cn('layout-grid', className)} {...props} />;
});
LayoutGrid.displayName = 'LayoutGrid';

/** Columns an item spans, 1-based and inclusive; -1 is the last column. */
export interface GridColumns {
  from?: number;
  to?: number;
}

/** Run through the outer margin to the screen edge: a full-bleed photo. */
export type GridBleed = 'start' | 'end' | 'both';

export type LayoutGridItemProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Columns on a phone (4 columns) and up. Default: all. */
  cols?: GridColumns;
  /** Columns from 768 px (8 columns). Default: as `cols`. */
  md?: GridColumns;
  /** Columns from 1024 px (12 columns). Default: as `md`. */
  lg?: GridColumns;
  /** Bleed at every width. */
  bleed?: GridBleed;
  /** Bleed from 768 px; `none` returns to the columns. */
  bleedMd?: GridBleed | 'none';
  /** Bleed from 1024 px; `none` returns to the columns. */
  bleedLg?: GridBleed | 'none';
  asChild?: boolean;
};

const vars = (suffix: string, c?: GridColumns) => ({
  ...(c?.from !== undefined && { [`--col-from${suffix}`]: c.from }),
  ...(c?.to !== undefined && { [`--col-to${suffix}`]: c.to }),
});

export const LayoutGridItem = React.forwardRef<HTMLDivElement, LayoutGridItemProps>(
  ({ cols, md, lg, bleed, bleedMd, bleedLg, asChild, style, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        ref={ref}
        data-slot="layout-grid-item"
        data-bleed={bleed}
        data-bleed-md={bleedMd}
        data-bleed-lg={bleedLg}
        style={{ ...vars('', cols), ...vars('-md', md), ...vars('-lg', lg), ...style } as React.CSSProperties}
        {...props}
      />
    );
  },
);
LayoutGridItem.displayName = 'LayoutGridItem';
