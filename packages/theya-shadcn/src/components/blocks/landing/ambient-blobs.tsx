import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '../../../lib/utils';

export interface AmbientBlob {
  /** Centre, % of the ground from the inline start. */
  x: number;
  /** Centre, % of the ground from the top. */
  y: number;
  /** Diameter, % of the ground's width. */
  size: number;
}

export interface AmbientBlobsProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Default: two, top start behind the text and bottom end. */
  blobs?: AmbientBlob[];
  /**
   * The blobs' color. `light` (default): white at 14%, for a gradient or
   * colored ground, dark or bright (PlateCovery's persimmon: white 10–14%).
   * `primary`: the theme's primary at 16%, for a plain page.
   */
  tone?: 'light' | 'primary';
  /**
   * Keep moving for as long as the page is open (one loop is 16 s). Only
   * with a visible pause wired to `paused`: anything that moves for longer
   * than 5 s needs one (WCAG 2.2.2). Default false: the blobs drift for under
   * 5 s after load and settle, so no pause is needed.
   */
  loop?: boolean;
  /**
   * Stop the movement. With `loop`, wire it to the page's own pause control.
   * With reduced motion the blobs are still anyway.
   */
  paused?: boolean;
}

/** Seconds of drift without `loop`: under WCAG 2.2.2's 5 s. */
const SETTLE_AFTER = 4.8;
/**
 * The loop's length in seconds: the value of --transition-duration-ambient.
 * It turns the drift time into a share of a loop (iteration count); if the
 * token changes, change it here too.
 */
const LOOP_SECONDS = 16;

const DEFAULT_BLOBS: AmbientBlob[] = [
  { x: 18, y: 30, size: 46 },
  { x: 92, y: 96, size: 52 },
];

/**
 * Soft shapes behind a landing ground that slowly change their outline and
 * breathe, out of step with each other. By default they drift for under 5 s
 * after load and settle; with `loop` they keep going (one loop is 16 s) and
 * the page must offer a visible pause (`paused`). Decoration only:
 * hidden from screen readers, never in front of content. Put it first inside
 * a positioned ground (SectionPanel, Hero's backdrop slot).
 */
export function AmbientBlobs({ blobs = DEFAULT_BLOBS, tone = 'light', loop = false, paused = false, className, style, ...props }: AmbientBlobsProps) {
  return (
    <div
      aria-hidden
      data-slot="ambient-blobs"
      data-paused={paused || undefined}
      data-loop={loop || undefined}
      // -z-1: above a gradient canvas's paint (::after, z -2), level with its grain, under the content.
      className={cn('pointer-events-none absolute inset-0 -z-1 overflow-hidden', className)}
      style={
        {
          // raw-ok: white 14% is the light blob of PlateCovery's reference (white 10–14% on any ground); no token at this alpha.
          '--blob-color': tone === 'primary' ? 'color-mix(in oklab, var(--color-bg-primary-bg-primary) 16%, transparent)' : 'rgb(255 255 255 / 0.14)',
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {blobs.map((b, i) => {
        // Out of step: each blob starts at another point of the loop and every other one runs backwards.
        const delay = i * 5.3;
        return (
          <span
            key={i}
            className={cn(
              'absolute aspect-square -translate-x-1/2 -translate-y-1/2 bg-[var(--blob-color)] blur-2xl',
              'animate-[theya-blob_var(--transition-duration-ambient)_ease-in-out_infinite] motion-reduce:animate-none',
              '[[data-paused]_&]:[animation-play-state:paused]',
            )}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: `${b.size}%`,
              animationDelay: `${-delay}s`,
              animationDirection: i % 2 ? 'reverse' : 'normal',
              // Without loop: play from the blob's own start point for SETTLE_AFTER
              // seconds, then hold that frame (the negative delay counts as played).
              ...(loop ? null : { animationIterationCount: (delay + SETTLE_AFTER) / LOOP_SECONDS, animationFillMode: 'both' }),
            }}
          />
        );
      })}
    </div>
  );
}
