'use client';

import { useEffect, useRef, useState, type CSSProperties, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Marquee } from '../../ui/marquee';
import { Wordmark } from './wordmark';

/*
 * Landing flourishes (14.12, Maria, after thunder-buns.com): small
 * decorative pieces to build presentational pages with. All of them are
 * decoration: hidden from assistive tech, no text a reader needs, and still
 * under prefers-reduced-motion.
 *
 *   SectionEdge   a torn, zigzag, wavy or scalloped edge between two sections
 *   BackdropWord  a giant pale word behind a block, set across its width
 *   TickerStrip   a thin band of repeated words running along the top of a page
 *   Doodle        a drawn mark (bolt, spark, squiggle, burst, arrow, loop)
 *                 that flies into place once
 */

/* SectionEdge -------------------------------------------------------------- */

export type SectionEdgeShape = 'jagged' | 'zigzag' | 'wave' | 'scallop';

/**
 * One tile of each edge, drawn in a 0..W × 0..H box with the shape filled
 * from the bottom up; it repeats along the width at its own size, so the
 * teeth keep their proportions on any screen. `jagged` is irregular on
 * purpose (a torn edge), over a longer tile.
 */
const EDGE_TILES: Record<SectionEdgeShape, { w: number; h: number; d: string }> = {
  jagged: { w: 480, h: 64, d: 'M0 64 L0 40 L38 6 L70 44 L118 2 L150 36 L196 14 L236 52 L282 0 L318 40 L366 18 L404 50 L446 8 L480 40 L480 64 Z' },
  zigzag: { w: 48, h: 24, d: 'M0 24 L0 24 L24 0 L48 24 Z' },
  wave: { w: 160, h: 24, d: 'M0 24 L0 12 C40 -4 40 -4 80 12 C120 28 120 28 160 12 L160 24 Z' },
  scallop: { w: 48, h: 24, d: 'M0 24 A24 24 0 0 1 48 24 Z' },
};
const EDGE_HEIGHT = { sm: 16, md: 32, lg: 56 } as const;

export interface SectionEdgeProps extends ComponentProps<'div'> {
  /** The colour above the edge: the section it leaves. A CSS colour or var(). */
  from: string;
  /** The colour that rises into it: the section that comes next. */
  to: string;
  shape?: SectionEdgeShape;
  /** Height of the teeth: 16, 32 or 56 px. */
  size?: keyof typeof EDGE_HEIGHT;
  /** Hang the teeth down from the top instead (the edge at the end of a section). */
  flip?: boolean;
}

/**
 * The seam between two sections, drawn as a shape instead of a straight
 * line. Put it between them: it paints `from` and lets `to` rise into it.
 */
export function SectionEdge({ from, to, shape = 'jagged', size = 'md', flip = false, className, style, ...props }: SectionEdgeProps) {
  const tile = EDGE_TILES[shape];
  const h = EDGE_HEIGHT[size];
  const w = (tile.w / tile.h) * h;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${tile.w} ${tile.h}' preserveAspectRatio='none'><path d='${tile.d}'/></svg>`;
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 0 0 / ${w}px ${h}px repeat-x`;
  return (
    <div aria-hidden data-slot="section-edge" className={cn('relative w-full', className)} style={{ ...style, background: flip ? to : from, height: h }} {...props}>
      <div className={cn('absolute inset-0', flip && '-scale-y-100')} style={{ background: flip ? from : to, mask, WebkitMask: mask }} />
    </div>
  );
}

/* BackdropWord --------------------------------------------------------------- */

export interface BackdropWordProps extends ComponentProps<'div'> {
  /** The word, one line per item: each line is set across the full width. */
  lines: string[];
  /** How strong the word is against its ground, in percent of the text colour. Default 8. */
  strength?: number;
  /** Classes for the letters: a face (font-display-heavy), weight, tracking. */
  textClassName?: string;
  /** What stands in front of the word. */
  children: ReactNode;
}

/**
 * A giant pale word behind a block (a badge, a quote, a number), filling the
 * block's width, as the award section on thunder-buns. Decoration only: the
 * real heading lives in `children`.
 */
export function BackdropWord({ lines, strength = 8, textClassName, className, style, children, ...props }: BackdropWordProps) {
  // The word and the block share one grid cell: the taller of the two sets
  // the height, the block is centred over the word.
  return (
    <div className={cn('grid grid-cols-[minmax(0,1fr)] isolate', className)} style={style} {...props}>
      <div aria-hidden data-slot="backdrop-word" className="pointer-events-none col-start-1 row-start-1 flex flex-col justify-center overflow-hidden select-none" style={{ color: `color-mix(in oklab, var(--color-text-text) ${strength}%, transparent)` } as CSSProperties}>
        {lines.map((line, i) => (
          <Wordmark key={i} textClassName={textClassName}>
            {line}
          </Wordmark>
        ))}
      </div>
      <div className="relative col-start-1 row-start-1 grid place-items-center">{children}</div>
    </div>
  );
}

/* TickerStrip ------------------------------------------------------------------ */

const TICKER_TONE = {
  inverse: 'bg-[var(--color-bg-surface-bg-surface-sunken)] text-[var(--color-text-text)] [color-scheme:dark]',
  primary: 'bg-[var(--color-bg-primary-bg-primary)] text-[var(--color-text-text-on-primary)]',
  yellow: 'bg-[var(--color-bg-accent-yellow)] text-[var(--color-text-on-accent-yellow)]',
} as const;

export interface TickerStripProps extends ComponentProps<'div'> {
  /** The words that repeat, e.g. ["Free for 500 links", "No card needed"]. */
  items: string[];
  tone?: keyof typeof TICKER_TONE;
  /** Seconds for one loop. */
  duration?: number;
}

/**
 * A thin band of repeated words along the top of a page (a promise, a
 * launch, an offer). Built on Marquee, so it stops on hover and focus and
 * has a pause button (WCAG 2.2.2); under reduced motion the words stand still.
 * The words are read once by a screen reader.
 */
export function TickerStrip({ items, tone = 'inverse', duration = 40, className, ...props }: TickerStripProps) {
  return (
    // The primary tone is a primary surface, so the pause button takes the
    // on-primary focus ring (#91). Its focus fill follows the strip's own
    // colour like the hover fill, or the icon vanished on the opaque neutral
    // focus fill (#90).
    <div data-slot="ticker-strip" data-theme={tone === 'inverse' ? 'dark' : undefined} data-surface={tone === 'primary' ? 'primary' : undefined} className={cn('w-full overflow-hidden', TICKER_TONE[tone], className)} {...props}>
      <Marquee duration={duration} gap="1.5rem" fade={false} className="h-9 ps-4 pe-1 [&_[data-slot=button]]:!text-current [&_[data-slot=button]_svg]:!text-current [&_[data-slot=button]:hover]:!bg-[color-mix(in_oklab,currentColor_12%,transparent)] [&_[data-slot=button]:focus-visible]:!bg-[color-mix(in_oklab,currentColor_12%,transparent)]">
        {items.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-6 font-body text-body-s font-semibold whitespace-nowrap uppercase tracking-[0.06em]">
            {item}
            <span aria-hidden>✶</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* Doodle ------------------------------------------------------------------------- */

export type DoodleShape = 'bolt' | 'spark' | 'squiggle' | 'burst' | 'arrow' | 'loop';

/** Drawn in a 64×64 box with round strokes; `fill` shapes are solid. */
const DOODLES: Record<DoodleShape, { d: string; fill?: boolean }> = {
  bolt: { d: 'M36 4 L14 36 L30 36 L24 60 L50 24 L34 24 Z', fill: true },
  spark: { d: 'M32 4 C34 22 42 30 60 32 C42 34 34 42 32 60 C30 42 22 34 4 32 C22 30 30 22 32 4 Z', fill: true },
  squiggle: { d: 'M4 40 C12 20 20 20 24 34 C28 48 36 48 40 30 C44 14 52 14 60 28' },
  burst: { d: 'M32 6 L32 18 M32 46 L32 58 M6 32 L18 32 M46 32 L58 32 M13 13 L21 21 M43 43 L51 51 M51 13 L43 21 M21 43 L13 51' },
  arrow: { d: 'M6 50 C18 20 38 12 56 16 M44 6 L56 16 L46 28' },
  loop: { d: 'M6 44 C14 44 26 40 30 28 C34 14 20 10 18 24 C16 38 34 46 58 36' },
};

const DOODLE_TONE = {
  yellow: 'var(--color-bg-accent-yellow)',
  pink: 'var(--color-bg-accent-pink)',
  orange: 'var(--color-bg-accent-orange)',
  primary: 'var(--color-bg-primary-bg-primary)',
  ink: 'var(--color-text-text)',
} as const;

export interface DoodleProps extends Omit<ComponentProps<'span'>, 'children'> {
  shape: DoodleShape;
  tone?: keyof typeof DOODLE_TONE;
  /** Size in px. */
  size?: number;
  /** Where it flies in from, in px from its spot, and how far it turns. Default: from the upper left. */
  from?: { x: number; y: number; rotate?: number };
  /** Delay before it flies, in ms, so a few doodles land one after another. */
  delay?: number;
  /** Fly in when the doodle first scrolls into view (default) or straight away. */
  trigger?: 'view' | 'load';
}

/**
 * A drawn mark that decorates a first screen or a headline: it flies into
 * its spot once and stays. Place it with absolute positioning inside a
 * relative parent. Decoration only; still under reduced motion.
 */
export function Doodle({ shape, tone = 'yellow', size = 64, from = { x: -120, y: -80, rotate: -40 }, delay = 0, trigger = 'view', className, style, ...props }: DoodleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [go, setGo] = useState(trigger === 'load');
  useEffect(() => {
    if (go || !ref.current || typeof IntersectionObserver === 'undefined') return setGo(true);
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setGo(true), io.disconnect()), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [go]);
  const doodle = DOODLES[shape];
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="doodle"
      data-shape={shape}
      className={cn(
        'pointer-events-none inline-block',
        go ? 'motion-safe:animate-[theya-doodle-in_var(--motion-duration-journey)_var(--motion-easing-glide)_both]' : 'motion-safe:opacity-0',
        className,
      )}
      style={{ ...style, width: size, height: size, color: DOODLE_TONE[tone], '--doodle-x': `${from.x}px`, '--doodle-y': `${from.y}px`, '--doodle-r': `${from.rotate ?? 0}deg`, animationDelay: `${delay}ms` } as CSSProperties}
      {...props}
    >
      <svg viewBox="0 0 64 64" width="100%" height="100%" fill={doodle.fill ? 'currentColor' : 'none'} stroke={doodle.fill ? 'none' : 'currentColor'} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <path d={doodle.d} />
      </svg>
    </span>
  );
}
