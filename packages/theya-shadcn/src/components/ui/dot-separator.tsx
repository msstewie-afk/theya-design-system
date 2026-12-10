import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

/**
 * A middle dot between short facts on one line: "Helios Studio · Created
 * Mar 2026 · v2.4.0". Purely decorative, so screen readers hear the facts
 * one after another — each fact has to make sense on its own.
 */
export function DotSeparator({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span data-slot="dot-separator" {...props} aria-hidden="true" className={cn('mx-2 shrink-0 select-none text-[var(--color-text-text-subtler)]', className)}>
      ·
    </span>
  );
}
