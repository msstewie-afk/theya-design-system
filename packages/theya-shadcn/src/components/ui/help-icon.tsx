'use client';

import { cloneElement, isValidElement } from 'react';
import type { ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { HelpCircle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';

// A muted "?" that darkens on hover and while its hint is open.
const helpIconVariants = cva(
  [
    'relative inline-flex shrink-0 rounded-full text-[var(--color-icon-icon-subtle)] outline-none',
    'transition-colors duration-standard ease-enter motion-reduce:transition-none',
    'hover:text-[var(--color-icon-icon)] data-[state=delayed-open]:text-[var(--color-icon-icon)] data-[state=instant-open]:text-[var(--color-icon-icon)]',
    'focus-visible:outline-none focus-visible:focus-ring',
    '[&_svg]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      size: {
        // One line of text tall, so it sits inside a label without growing it.
        // The invisible ::after ring widens the pointer target past the glyph.
        sm: "size-[1lh] items-start justify-center pt-px align-middle after:absolute after:-inset-1 after:content-['']",
        // A standalone 30 px round target.
        md: 'size-[1.875rem] items-center justify-center',
      },
    },
    defaultVariants: { size: 'sm' },
  },
);

type ContentProps = React.ComponentProps<typeof TooltipContent>;

export interface HelpIconProps extends React.ComponentProps<'button'>, VariantProps<typeof helpIconVariants> {
  /** The hint: one short line of optional background. */
  children?: ReactNode;
  /** Accessible name of the button. Defaults to the hint when it is plain text, otherwise to a localized "More information". */
  label?: string;
  /** Glyph inside the button; always hidden from assistive tech. */
  icon?: ReactNode;
  /** Classes for the hint bubble. */
  contentClassName?: string;
  side?: ContentProps['side'];
  align?: ContentProps['align'];
  sideOffset?: ContentProps['sideOffset'];
}

/**
 * A "?" button that shows a short hint on hover and keyboard focus.
 * Touch has no hover, so the hint never carries required information.
 */
export function HelpIcon({
  children,
  className,
  contentClassName,
  label,
  icon = <HelpCircle />,
  size,
  side = 'top',
  align,
  sideOffset,
  ...props
}: HelpIconProps) {
  const { t } = useTheyaI18n();
  const name = label ?? (typeof children === 'string' ? children : t.helpIcon.label);
  const glyph = isValidElement<{ 'aria-hidden'?: boolean }>(icon) ? (
    cloneElement(icon, { 'aria-hidden': true })
  ) : (
    <span aria-hidden="true">{icon}</span>
  );

  return (
    <Tooltip>
      <TooltipTrigger data-slot="help-icon" asChild>
        <button type="button" aria-label={name} className={cn(helpIconVariants({ size }), className)} {...props}>
          {glyph}
        </button>
      </TooltipTrigger>
      <TooltipContent side={side} align={align} sideOffset={sideOffset} className={contentClassName}>
        {children}
      </TooltipContent>
    </Tooltip>
  );
}

export { helpIconVariants };
