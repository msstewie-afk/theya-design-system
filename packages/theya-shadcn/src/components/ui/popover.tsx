'use client';

import { createContext, forwardRef, useContext, useId, useRef } from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from '../../lib/utils';
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from './drawer';
import { useMediaQuery } from './use-media-query';

/**
 * Floating panel anchored to a trigger, on @radix-ui/react-popover.
 * Radix's PopoverAnchor works standalone out of the box — the Base UI
 * reference needed a custom context to bridge anchor->content because
 * Base UI's Positioner takes an explicit anchor prop instead.
 */
/*
 * Radix renders the content as role="dialog" with no accessible name, so
 * every popover was announced as just "dialog" (axe aria-dialog-name).
 * By default the content is now labelled by its trigger ("Filters",
 * "Open panel"). Popovers opened from a bare PopoverAnchor (Combobox,
 * FilterField, PromptArea) have no trigger, so no reference is added
 * there — pass aria-label / aria-labelledby on the content instead.
 */
// triggerId is the id the trigger actually renders with: a trigger given its
// own id (DatePicker's, for its label) keeps it, and the content points there
// (it pointed at the generated id, which didn't exist: a11y-states, 2026-11-12).
const PopoverLabelContext = createContext<{ triggerId: React.MutableRefObject<string>; hasTrigger: React.MutableRefObject<boolean> } | null>(null);

/** True while a `sheet` Popover renders as a bottom Drawer (phone). */
const SheetContext = createContext(false);

export interface PopoverProps extends React.ComponentProps<typeof PopoverPrimitive.Root> {
  /**
   * Below 640px, open as a bottom sheet (Drawer) instead of a floating
   * panel. For panels with a list, a calendar or a form that don't fit
   * under a trigger on a phone. Not for popovers anchored to a text field
   * the user is typing in — the sheet would cover the field.
   */
  sheet?: boolean;
}

function Popover({ sheet = false, ...props }: PopoverProps) {
  const generatedId = useId();
  const triggerId = useRef(generatedId);
  const hasTrigger = useRef(false);
  const isPhone = useMediaQuery('(max-width: 639.98px)');
  if (sheet && isPhone) {
    return (
      <PopoverLabelContext.Provider value={{ triggerId, hasTrigger }}>
        <SheetContext.Provider value={true}>
          <Drawer open={props.open} defaultOpen={props.defaultOpen} onOpenChange={props.onOpenChange} modal>
            {props.children}
          </Drawer>
        </SheetContext.Provider>
      </PopoverLabelContext.Provider>
    );
  }
  return (
    <PopoverLabelContext.Provider value={{ triggerId, hasTrigger }}>
      {/* Reset: a floating popover nested inside a sheet (PromptArea's
          command menu inside MessagePopup on a phone) must not inherit the
          parent's sheet mode, or it renders a second, always-open sheet. */}
      <SheetContext.Provider value={false}>
        <PopoverPrimitive.Root {...props} />
      </SheetContext.Provider>
    </PopoverLabelContext.Provider>
  );
}

function PopoverTrigger({ id, ref, ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  const ctx = useContext(PopoverLabelContext);
  const sheet = useContext(SheetContext);
  const generated = useId();
  const triggerId = id ?? generated;
  const node = useRef<HTMLButtonElement | null>(null);
  if (ctx) {
    ctx.hasTrigger.current = true;
    // The rendered node's id once we have it (see setNode); the content
    // renders in the same pass as this trigger, before the ref updates.
    ctx.triggerId.current = node.current?.id || triggerId;
  }
  // With asChild, a child's own id prop wins over ours — even id={undefined},
  // which leaves the button with no id at all. Read the id the node really
  // has (giving it ours if it has none), so the content's aria-labelledby
  // always points at the trigger.
  const setNode = (el: HTMLButtonElement | null) => {
    node.current = el;
    if (el && ctx) {
      if (!el.id) el.id = triggerId;
      ctx.triggerId.current = el.id;
    }
    if (typeof ref === 'function') ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = el;
  };
  if (sheet) return <DrawerTrigger id={triggerId} ref={setNode} {...props} />;
  return <PopoverPrimitive.Trigger {...(props.asChild ? {} : { 'data-slot': 'popover-trigger' })} id={triggerId} ref={setNode} {...props} />;
}

// forwardRef: both were Radix forwardRef components before the sheet mode;
// keep refs reaching the DOM node for callers that pass one.
const PopoverAnchor = forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Anchor>>(function PopoverAnchor(
  { asChild, children, ...props },
  ref,
) {
  const sheet = useContext(SheetContext);
  // A sheet has nothing to anchor to: render the anchored element as is.
  if (sheet) return asChild ? <>{children}</> : <div data-slot="popover-anchor" ref={ref} {...props}>{children}</div>;
  return (
    <PopoverPrimitive.Anchor {...(asChild ? {} : { 'data-slot': 'popover-anchor' })} ref={ref} asChild={asChild} {...props}>
      {children}
    </PopoverPrimitive.Anchor>
  );
});

const PopoverClose = forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Close>>(function PopoverClose(props, ref) {
  const sheet = useContext(SheetContext);
  return sheet ? <DrawerClose ref={ref} {...props} /> : <PopoverPrimitive.Close {...(props.asChild ? {} : { 'data-slot': 'popover-close' })} ref={ref} {...props} />;
});

export interface PopoverContentProps extends React.ComponentProps<typeof PopoverPrimitive.Content> {
  /** Sheet mode: visible title at the top of the sheet. Falls back to `aria-label` (screen readers only). */
  sheetTitle?: React.ReactNode;
  /** Sheet mode: classes for the scrolling body that holds the content (default padding px-6 pt-2 pb-5). */
  sheetClassName?: string;
}

function PopoverContent({
  className,
  // Edge-aligned with the trigger; a centred panel wider than its button
  // reads as floating loose, worst on a phone.
  align = 'start',
  sideOffset = 6,
  // The phone page gutter: a panel shifted by a collision keeps 16px to the edge.
  collisionPadding = 16,
  sheetTitle,
  sheetClassName,
  ...props
}: PopoverContentProps) {
  const ctx = useContext(PopoverLabelContext);
  const sheet = useContext(SheetContext);
  if (sheet) {
    // Popper-only props have no meaning in a sheet; the rest (focus and
    // dismiss handlers, aria) carry over to the Drawer content.
    const { side: _side, alignOffset: _alignOffset, avoidCollisions: _avoid, sticky: _sticky, hideWhenDetached: _hide, arrowPadding: _arrow, updatePositionStrategy: _ups, children, 'aria-label': ariaLabel, ...rest } = props;
    // Same accessible name as the floating panel: an explicit aria-label,
    // else the trigger's name ("Status, 2 selected"), not the sheet title.
    const sheetLabelledBy = ariaLabel == null && rest['aria-labelledby'] == null && ctx?.hasTrigger.current ? ctx.triggerId.current : undefined;
    return (
      <DrawerContent
        aria-describedby={undefined}
        aria-label={ariaLabel}
        aria-labelledby={sheetLabelledBy}
        {...(rest as React.ComponentProps<typeof DrawerContent>)}
      >
        {sheetTitle != null ? (
          <DrawerHeader className="pe-14">
            <DrawerTitle>{sheetTitle}</DrawerTitle>
          </DrawerHeader>
        ) : (
          <DrawerTitle className="sr-only">{ariaLabel}</DrawerTitle>
        )}
        <DrawerBody className={cn(sheetTitle == null && 'pt-10', sheetClassName)}>{children}</DrawerBody>
      </DrawerContent>
    );
  }
  const named = props['aria-label'] != null || props['aria-labelledby'] != null;
  const labelledBy = !named && ctx?.hasTrigger.current ? ctx.triggerId.current : undefined;
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content data-slot="popover-content"
        data-bloom=""
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        aria-labelledby={labelledBy}
        className={cn(
          // A wider popover (w-[320px] and up) stays inside a phone screen.
          'z-popover w-72 max-w-[calc(100vw-2rem)] outline-none',
          'rounded-[var(--size-border-radius-border-radius-xl)] border border-solid',
          'border-[var(--overlay-border,var(--color-border-border))] bg-[var(--color-bg-surface-bg-surface-overlay)]',
          'p-[var(--size-margin-margin-lg)] shadow-overlay text-[var(--color-text-text)]',
          // Opening is the shared Bloom (data-bloom, motion.css); closing stays a quick fade.
          'data-[state=closed]:animate-out motion-reduce:animate-none!',
          'data-[state=closed]:fade-out-0',
          'data-[state=closed]:zoom-out-95',
          'origin-[var(--radix-popover-content-transform-origin)]',
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverTrigger, PopoverAnchor, PopoverClose, PopoverContent, SheetContext as PopoverSheetContext };
