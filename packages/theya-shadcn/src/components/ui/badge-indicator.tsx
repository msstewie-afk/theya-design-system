'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

/**
 * BadgeIndicator — a small counter/status indicator (16/20px), distinct from
 * the pill-shaped <Badge/>. Renders a qty value, a plain dot, or an icon,
 * with a filled or outlined treatment and a round or squared corner.
 *
 * Geometry (size/radius/dot/icon dimensions) is set via inline `style`
 * rather than Tailwind's `size-*` / `rounded-*` utilities — this project's
 * build was found to silently drop those utility classes when combined with
 * CSS vars (see Avatar). Colors stay as Tailwind arbitrary-value classes,
 * which are confirmed to work fine.
 */
export type BadgeIndicatorTone = 'neutral' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
export type BadgeIndicatorAppearance = 'filled' | 'outlined';
export type BadgeIndicatorShape = 'circle' | 'square';
export type BadgeIndicatorSize = 'sm' | 'md';

const SIZE_PX: Record<BadgeIndicatorSize, number> = { sm: 16, md: 20 };

// Square-shape corner radius. EXTRAPOLATED from Theya's radius scale
// (sm=4 / md=6) — the Figma MCP rate limit was hit before the Squared-border
// variant of this component could be fetched directly. Worth a Figma re-check.
// Read from the radius tokens (md = 4px, lg = 6px in Theya, the same
// numbers), so a theme's radii reach the square badge too: ash has radius 0
// and gets a square-cornered counter (06.12).
const SQUARE_RADIUS: Record<BadgeIndicatorSize, string> = {
  sm: 'var(--size-border-radius-border-radius-md)',
  md: 'var(--size-border-radius-border-radius-lg)',
};

// Dot-value diameter and icon-value box. Not present in the fetched Qty specs
// (those only covered the text/number treatment) — EXTRAPOLATED as roughly
// half the badge box, centered. Worth a Figma re-check against the real
// Dot Small / Dot Medium / Icon variants.
const DOT_PX: Record<BadgeIndicatorSize, number> = { sm: 8, md: 10 };
const ICON_PX: Record<BadgeIndicatorSize, number> = { sm: 10, md: 12 };

// Horizontal padding for the qty/value treatment. `sm` (4px) matches the
// fetched Figma spec (Inactive/Filled/Small/Round/Qty, padding-2xs); `md` is
// extrapolated up one step.
const PADDING_X_PX: Record<BadgeIndicatorSize, number> = { sm: 4, md: 5 };

interface ToneTokens {
  filledBg: string;
  filledText: string;
  outlinedBg: string;
  outlinedBorder: string;
  outlinedText: string;
}

/**
 * Filled treatment uses the same `bg-{tone}-bg-{tone}-status` family
 * StatusDot's Tones and Timeline's dots/icon-chips use — one ramp step
 * lighter than the plain solid `bg-{tone}-bg-{tone}` fill (see
 * status-dot.tsx for the full rationale/token values). Went through two
 * iterations this session: first from the wrong `icon-icon-{tone}` tokens
 * (meant for an icon glyph ON a surface, not for BEING one — read as an
 * oddly pale, washed-out blue) to the plain solid `bg-{tone}-bg-{tone}`
 * fill Button/Chip/Alert-stripe use — which Мария then flagged as too DARK
 * next to StatusDot's own (lighter) Tones, so it landed here instead, on
 * the same `-status` tokens for consistency across every small
 * tone-indicator component in the library. `neutral` first tried the real solid neutral fill
 * `bg-neutral-bg-neutral` (Мария: "надо bg-neutral какой-то") with
 * `--color-black` text (that alpha white composites light enough that white
 * text would wash out against it) — but Мария then asked for something less
 * flatly gray, so it's on Button's own filled-Secondary base color instead
 * (`bg-secondary-strong`, slate-400, a purple-leaning gray — same token
 * as button.tsx's `tone: 'secondary'` filled variant), with white `text-on-dark` (same
 * pairing Button uses, confirmed working contrast).
 * Outlined treatment (all subtle-bg + tone border/text) is unaffected by
 * this fix and still EXTRAPOLATED for Success/Warning/Danger — worth a
 * Figma re-check once the MCP rate limit resets.
 */
const TONE_TOKENS: Record<BadgeIndicatorTone, ToneTokens> = {
  neutral: {
    filledBg: 'bg-[var(--color-bg-secondary-bg-secondary-strong)]',
    // Button's filled-secondary ink (white; lime sets it dark for its light strong fill).
    filledText: 'text-[var(--button-secondary-ink,var(--color-text-text-on-dark))]',
    outlinedBg: 'bg-[var(--color-bg-secondary-bg-secondary-subtle)]',
    outlinedBorder: 'border-[var(--color-border-border-strong)]',
    outlinedText: 'text-[var(--color-text-text-subtler)]',
  },
  primary: {
    // Brand blue for a count within its usual range that should not look disabled
    // (Мария 15.12.2026, Lumendesk nav "Orders 4"). Light: bg-primary with the
    // brand-aware text-on-primary (white in Theya 5.2:1; dark green in lime 9.5:1,
    // where white was 1.47:1 — issue #116). Dark: bg-primary is 2.7:1 on the dark nav, so like danger it takes the
    // lighter icon-primary fill (5.9:1 on #282944) with dark ink (7.6:1).
    filledBg: 'bg-[var(--color-bg-primary-bg-primary)] theme-dark:bg-[var(--color-icon-icon-primary)]',
    filledText: 'text-[var(--color-text-text-on-primary)] theme-dark:text-[var(--color-icon-icon-on-light)]',
    outlinedBg: 'bg-[var(--color-bg-primary-bg-primary-subtle)]',
    outlinedBorder: 'border-[var(--color-border-border-primary)]',
    outlinedText: 'text-[var(--color-text-text-link-on-tonal)]',
  },
  accent: {
    // A product's rare accent (Ash: ember, for the cart counter; FUME T5 #332, Мария
    // 30.12.2026). The theme sets --theme-accent / --theme-on-accent; without them
    // it looks exactly like primary.
    filledBg: 'bg-[var(--theme-accent,var(--color-bg-primary-bg-primary))] theme-dark:bg-[var(--theme-accent,var(--color-icon-icon-primary))]',
    filledText: 'text-[var(--theme-on-accent,var(--color-text-text-on-primary))] theme-dark:text-[var(--theme-on-accent,var(--color-icon-icon-on-light))]',
    outlinedBg: 'bg-[var(--color-bg-primary-bg-primary-subtle)]',
    outlinedBorder: 'border-[var(--theme-accent,var(--color-border-border-primary))]',
    outlinedText: 'text-[var(--theme-accent,var(--color-text-text-link-on-tonal))]',
  },
  info: {
    filledBg: 'bg-[var(--color-bg-info-bg-info)]',
    filledText: 'text-[var(--color-text-text-on-info)]',
    outlinedBg: 'bg-[var(--color-bg-info-bg-info-subtle)]',
    outlinedBorder: 'border-[var(--color-border-border-info)]',
    outlinedText: 'text-[var(--color-text-text-link-on-tonal)]',
  },
  success: {
    // Light: the solid success green with white, like info and danger (4.74:1;
    // dark ink on the lighter status green passed at 5.2:1 but read as the odd
    // one out). Dark: the status green with dark ink, 5.2:1 (white was 3.45).
    filledBg: 'bg-[var(--color-bg-success-bg-success)] theme-dark:bg-[var(--color-bg-success-bg-success-status)]',
    filledText: 'text-[var(--color-text-text-on-success)] theme-dark:text-[var(--color-icon-icon-on-light)]',
    // Outlined — extrapolated, not fetched
    outlinedBg: 'bg-[var(--color-bg-success-bg-success-subtle)]',
    outlinedBorder: 'border-[var(--color-border-border-success)]',
    // on-tonal: the plain success text was ~3.6:1 on the translucent tint in dark (needs 4.5).
    outlinedText: 'text-[var(--color-text-text-success-on-tonal)]',
  },
  warning: {
    // Outlined — extrapolated, not fetched
    filledBg: 'bg-[var(--color-bg-warning-bg-warning-status)]',
    // Dark: the status orange takes dark ink too (5.2:1; white was 3.45:1).
    filledText: 'text-[var(--color-text-text-on-warning)] theme-dark:text-[var(--color-icon-icon-on-light)]',
    outlinedBg: 'bg-[var(--color-bg-warning-bg-warning-subtle)]',
    outlinedBorder: 'border-[var(--color-border-border-warning)]',
    // on-tonal: the plain warning text was ~3.6:1 on the translucent tint in dark (needs 4.5).
    outlinedText: 'text-[var(--color-text-text-warning-on-tonal)]',
  },
  danger: {
    // Outlined — extrapolated, not fetched
    filledBg: 'bg-[var(--color-bg-danger-bg-danger-status)]',
    // Dark: the status red is light enough to read as a dot on dark
    // surfaces (4.3:1), so the count on it is dark ink (5.5:1), not white.
    filledText: 'text-[var(--color-text-text-on-danger)] theme-dark:text-[var(--color-icon-icon-on-light)]',
    outlinedBg: 'bg-[var(--color-bg-danger-bg-danger-subtle)]',
    outlinedBorder: 'border-[var(--color-border-border-danger)]',
    outlinedText: 'text-[var(--color-text-text-danger)]',
  },
};

const TEXT_SIZE: Record<BadgeIndicatorSize, string> = {
  sm: 'text-body-xs', // 11px/14 — matches fetched Figma spec (Body/XS Bold) at Small
  md: 'text-body-s', // extrapolated one step up Theya's type scale
};

export interface BadgeIndicatorProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Qty/text content, e.g. '5' or '99+'. Ignored when `dot` is set; if `icon` is also set, `icon` wins. */
  value?: ReactNode;
  /** Renders a plain dot instead of `value`/`icon` — takes priority over both. */
  dot?: boolean;
  /** Icon content (sized by BadgeIndicator, colored via currentColor). Ignored when `dot` is set. */
  icon?: ReactNode;
  appearance?: BadgeIndicatorAppearance;
  shape?: BadgeIndicatorShape;
  tone?: BadgeIndicatorTone;
  size?: BadgeIndicatorSize;
  /**
   * Draw attention to something new: two rings spread from the badge, three times, then
   * it rests (well under 5 seconds — WCAG 2.2.2). Change `pulseKey` (e.g. to the new
   * item's id) to play it again. Skipped with reduced motion.
   */
  pulse?: boolean;
  /** Replays the pulse whenever it changes. */
  pulseKey?: string | number;
}

export function BadgeIndicator({
  value,
  dot = false,
  icon,
  appearance = 'filled',
  shape = 'circle',
  tone = 'neutral',
  size = 'sm',
  pulse = false,
  pulseKey,
  className,
  style,
  ...props
}: BadgeIndicatorProps) {
  // The count pops each time it changes (Kinetics' Badge Counter, MIT) — not on first
  // render. Only a text or number value is compared; an element is new on every render.
  const count = typeof value === 'string' || typeof value === 'number' ? value : undefined;
  const previous = useRef(count);
  const [pops, setPops] = useState(0);
  useEffect(() => {
    if (previous.current === count) return;
    previous.current = count;
    if (count !== undefined) setPops((n) => n + 1);
  }, [count]);

  const tokens = TONE_TOKENS[tone];
  const box = SIZE_PX[size];
  const isFilled = appearance === 'filled';

  const colorClass = isFilled
    ? cn(tokens.filledBg, tokens.filledText)
    : cn(tokens.outlinedBg, tokens.outlinedText, tokens.outlinedBorder, 'border border-solid');

  // Rings inside the badge, behind its fill (`isolate` + -z-10), so the badge keeps
  // whatever positioning the caller gives it.
  const rings = pulse
    ? [0, 600].map((delay) => (
        <span
          key={`${pulseKey ?? ''}-${delay}`}
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 -z-10 rounded-[inherit] animate-[theya-pulse-ring_1.6s_ease-out_3_both] motion-reduce:hidden', tokens.filledBg)}
          style={{ animationDelay: `${delay}ms` }}
        />
      ))
    : null;

  if (dot) {
    const dotPx = DOT_PX[size];
    const dotRadius = shape === 'circle' ? 9999 : SQUARE_RADIUS[size];
    return (
      <span
        data-slot="badge-indicator"
        aria-hidden="true"
        className={cn('inline-block shrink-0', pulse && 'relative isolate', colorClass, className)}
        style={{ width: dotPx, height: dotPx, borderRadius: dotRadius, boxSizing: 'border-box', ...style }}
        {...props}
      >
        {rings}
      </span>
    );
  }

  const hasIcon = icon != null;
  const content = hasIcon ? (
    <span
      className="flex items-center justify-center [&_svg]:h-full [&_svg]:w-full"
      style={{ width: ICON_PX[size], height: ICON_PX[size] }}
    >
      {icon}
    </span>
  ) : (
    value
  );

  const geometry: CSSProperties = {
    minWidth: box,
    height: box,
    borderRadius: shape === 'circle' ? 9999 : SQUARE_RADIUS[size],
    paddingLeft: hasIcon ? 0 : PADDING_X_PX[size],
    paddingRight: hasIcon ? 0 : PADDING_X_PX[size],
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <span
      key={pops}
      data-slot="badge-indicator"
      className={cn(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap',
        pulse && 'relative isolate',
        pops > 0 && 'animate-[theya-pop_var(--transition-duration-slow)_var(--ease-spring)] motion-reduce:animate-none',
        'font-body font-bold leading-none',
        TEXT_SIZE[size],
        colorClass,
        className,
      )}
      style={geometry}
      {...props}
    >
      {rings}
      {content}
    </span>
  );
}
