'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { NavArrowDown } from 'iconoir-react';
import { cn } from '../../lib/utils';

/**
 * Vertically stacked, collapsible sections on @radix-ui/react-accordion.
 * The value is a string in single mode and a string[] in multiple mode.
 * A single-mode Radix accordion only lets the open item close again when
 * `collapsible` is set, so Theya defaults it to true: an open section can
 * always be closed by its own trigger.
 */
export interface AccordionSingleProps extends Omit<React.ComponentProps<typeof AccordionPrimitive.Root>, 'type'> {
  type: 'single';
  collapsible?: boolean;
}
export interface AccordionMultipleProps extends Omit<React.ComponentProps<typeof AccordionPrimitive.Root>, 'type'> {
  type: 'multiple';
}
export type AccordionProps = AccordionSingleProps | AccordionMultipleProps;

export function Accordion(props: AccordionProps) {
  // The runtime discriminant (props.type) already guarantees value/onValueChange
  // match the chosen mode; `any` here breaks out of a union TS can't narrow
  // through this destructure+spread on its own.
  if (props.type === 'single') {
    const { collapsible = true, ...rest } = props;
    return <AccordionPrimitive.Root data-slot="accordion" {...(rest as any)} type="single" collapsible={collapsible} />;
  }
  return <AccordionPrimitive.Root data-slot="accordion" {...(props as any)} type="multiple" />;
}

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item data-slot="accordion-item" className={cn('border-b border-solid border-[var(--color-border-border-subtler)] last:border-b-0', className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header data-slot="accordion-trigger" className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          'flex flex-1 items-start justify-between gap-4 rounded-[var(--size-border-radius-border-radius-md)] py-[var(--theme-accordion-py,1rem)] cursor-pointer',
          // body-m by default; a theme can set its own title (Ash: 12/16 caps, 2.4px tracking,
          // 52px row via --theme-accordion-py 17px, as the chevron is 18px; FUME T5 #332).
          // The hooks re-point the body-m tokens on this element only, so a caller's own
          // text-* class (landing FAQ: text-body-l) still replaces text-body-m and wins (#342).
          'text-start font-body text-body-m font-medium text-[var(--color-text-text)] outline-none',
          '[--text-body-m:var(--theme-accordion-size,var(--typography-body-m-size))]',
          '[--text-body-m--line-height:var(--theme-accordion-line-height,var(--typography-body-m-line-height))]',
          '[--text-body-m--letter-spacing:var(--theme-accordion-tracking,var(--typography-body-m-letter-spacing))]',
          '[text-transform:var(--theme-accordion-transform,none)]',
          'transition-all duration-standard ease-enter motion-reduce:transition-none hover:underline',
          'focus-visible:outline-none focus-visible:focus-ring',
          'disabled:pointer-events-none disabled:opacity-50',
          '[&[data-state=open]>svg]:rotate-180',
          className,
        )}
        {...props}
      >
        {children}
        {/* aria-hidden: unhidden, the chevron made the trigger a group (text +
            image) in Safari; VoiceOver stepped into it, VO + Space didn't press
            the button and "expanded" wasn't spoken (Maria, 2026-11-08). */}
        <NavArrowDown aria-hidden="true" className="pointer-events-none mt-0.5 size-4 shrink-0 text-[var(--color-icon-icon-subtle)] transition-transform duration-moderate ease-enter motion-reduce:transition-none" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, role, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  // No role="region" by default (Radix adds one, labelled by the trigger).
  // In Safari, VoiceOver stopped on the region and spoke its label - the
  // question again - and VO + Right never reached the answer (Maria,
  // 2026-11-09). APG makes the region optional and advises against it with
  // many panels. Pass role="region" to get it back (labelled by the trigger).
  const regionProps = role ? { role } : { role: undefined, 'aria-labelledby': undefined };
  return (
    <AccordionPrimitive.Content data-slot="accordion-content"
      {...regionProps}
      className={cn(
        'overflow-hidden font-body text-body-m text-[var(--color-text-text-subtler)]',
        'data-[state=closed]:animate-none data-[state=open]:animate-none',
        'transition-[height] duration-moderate ease-enter motion-reduce:transition-none',
        'data-[state=closed]:h-0 data-[state=open]:h-[var(--radix-accordion-content-height)]',
      )}
      {...props}
    >
      <div className={cn('pb-4 pt-0', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
