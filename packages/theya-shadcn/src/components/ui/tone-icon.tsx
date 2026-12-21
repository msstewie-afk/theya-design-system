import type { ReactNode } from 'react';
import { Bell, WarningCircle, CheckCircle, InfoCircle, Star, WarningTriangle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import type { StatusTone } from './status-dot';

/**
 * A tone-tinted glyph: a subtle-fill container plus a shape-distinct
 * icon in the matching darker ink — the same pair Tabs/Toggle/Chip
 * already use. Stacks three independent signals (fill color, icon
 * shape, icon color) so tone still reads in grayscale, unlike a bare
 * StatusDot. Decorative by default (aria-hidden) — always pair with a
 * visible text label; this glyph reinforces it, it doesn't replace it. Pass
 * aria-hidden={false} only for the rare standalone instance with no
 * sibling text.
 */
const TONE_CLASS: Record<StatusTone, string> = {
  info: 'bg-[var(--color-bg-info-bg-info-subtle)] text-[var(--color-text-text-info-on-tonal)]',
  success: 'bg-[var(--color-bg-success-bg-success-subtle)] text-[var(--color-icon-icon-success)]',
  warning: 'bg-[var(--color-bg-warning-bg-warning-subtle)] text-[var(--color-icon-icon-warning)]',
  danger: 'bg-[var(--color-bg-danger-bg-danger-subtle)] text-[var(--color-icon-icon-danger)]',
  neutral: 'bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-icon-icon-subtle)]',
  primary: 'bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-icon-icon-primary)]',
};

// On a sunken / neutral-subtle surface the tonal square disappears (primary-subtle on
// neutral-subtle ≈ 1.0:1, issue #171): a surface-coloured square with the tone in the icon,
// like Tabs chips on a sunken track. icon-* tokens are 3:1+ on the surface in light and dark.
const SUNKEN_CLASS: Record<StatusTone, string> = {
  info: 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-info)]',
  success: 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-success)]',
  warning: 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-warning)]',
  danger: 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-danger)]',
  neutral: 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-subtle)]',
  primary: 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-primary)]',
};

const DEFAULT_ICON: Record<StatusTone, ReactNode> = {
  info: <InfoCircle />,
  success: <CheckCircle />,
  warning: <WarningTriangle />,
  danger: <WarningCircle />,
  neutral: <Bell />,
  primary: <Star />,
};

export interface ToneIconProps extends Omit<React.ComponentProps<'span'>, 'children'> {
  tone: StatusTone;
  shape?: 'circle' | 'square';
  size?: 'sm' | 'md' | 'lg';
  /** Overrides the tone's default icon. */
  icon?: ReactNode;
  /** `sunken`: for a sunken / neutral-subtle background — surface-coloured square, the tone in the icon. */
  surface?: 'default' | 'sunken';
}

const SHAPE_CLASS = { circle: 'rounded-full', square: 'rounded-[var(--size-border-radius-border-radius-md)]' };
const SIZE_CLASS = { sm: 'size-6 [&_svg]:size-3', md: 'size-8 [&_svg]:size-4', lg: 'size-10 [&_svg]:size-5' };

export function ToneIcon({ className, tone, shape = 'circle', size = 'md', icon, surface = 'default', ...props }: ToneIconProps) {
  return (
    <span data-slot="tone-icon" aria-hidden="true" className={cn('inline-flex shrink-0 items-center justify-center [&_svg]:shrink-0', surface === 'sunken' ? SUNKEN_CLASS[tone] : TONE_CLASS[tone], SHAPE_CLASS[shape], SIZE_CLASS[size], className)} {...props}>
      {icon ?? DEFAULT_ICON[tone]}
    </span>
  );
}
