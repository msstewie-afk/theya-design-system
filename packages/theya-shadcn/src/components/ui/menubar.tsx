'use client';

import * as MenubarPrimitive from '@radix-ui/react-menubar';
import { Check, NavArrowRight, Circle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { decorativeChildren } from '../../lib/decorative-icon';

/**
 * A persistent application menu bar (File / Edit / View…) on
 * @radix-ui/react-menubar. One tab stop lands on the bar; arrow keys
 * move between top-level menus (roving tabindex), matching a native menu
 * bar. Styled the same as DropdownMenu so items/submenus/checkbox/radio
 * read the same way.
 */
export interface MenubarProps extends React.ComponentProps<typeof MenubarPrimitive.Root> {
  /** Border + shadow, like a floating toolbar. Set false for a bare bar that blends into a surrounding app toolbar (no card chrome). Default true. */
  bordered?: boolean;
}

export const Menubar = ({ className, bordered = true, ...props }: MenubarProps) => (
  <MenubarPrimitive.Root data-slot="menubar"
    className={cn(
      'flex items-center gap-0.5 rounded-[var(--size-border-radius-border-radius-xl)] p-1',
      bordered && 'border border-solid border-[var(--color-border-border)] bg-[var(--color-bg-surface-bg-surface)] shadow-elevation-sm',
      className,
    )}
    {...props}
  />
);

// Explicit type: the inferred one points into @radix-ui/react-context and
// can't be written in a declaration file (breaks the API report).
export const MenubarMenu: typeof MenubarPrimitive.Menu = MenubarPrimitive.Menu;
export const MenubarGroup = MenubarPrimitive.Group;
export const MenubarRadioGroup = MenubarPrimitive.RadioGroup;
export const MenubarPortal = MenubarPrimitive.Portal;
export const MenubarSub = MenubarPrimitive.Sub;

export function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger data-slot="menubar-trigger"
      className={cn(
        'flex items-center rounded-[var(--size-border-radius-border-radius-md)]',
        'px-3 py-1.5 font-body text-body-m font-medium text-[var(--color-text-text)] outline-none cursor-pointer',
        'transition-colors duration-standard ease-enter motion-reduce:transition-none',
        'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        'data-[state=open]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        // Keyboard focus needs a visible change beyond the hover fill (WCAG 2.4.7)
        'focus-visible:focus-ring',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export function MenubarContent({
  className,
  align = 'start',
  alignOffset = -4,
  sideOffset = 6,
  collisionPadding = 16,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content data-slot="menubar-content"
        data-bloom=""
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          'z-popover min-w-[12rem] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid',
          'border-[var(--overlay-border,var(--color-border-border))] bg-[var(--color-bg-surface-bg-surface-overlay)] p-1 shadow-overlay',
          'text-[var(--color-text-text)]',
          // Opening is the shared Bloom (data-bloom, motion.css); closing stays a quick fade.
          'data-[state=closed]:animate-out motion-reduce:animate-none!',
          'data-[state=closed]:fade-out-0',
          'data-[state=closed]:zoom-out-95',
          className,
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export interface MenubarItemProps extends React.ComponentProps<typeof MenubarPrimitive.Item> {
  inset?: boolean;
  tone?: 'neutral' | 'danger';
}

export function MenubarItem({ className, inset, tone = 'neutral', children, ...props }: MenubarItemProps) {
  return (
    <MenubarPrimitive.Item data-slot="menubar-item"
      className={cn(
        'relative flex cursor-default select-none items-center gap-2',
        'rounded-[var(--size-border-radius-border-radius-md)]',
        'px-3 py-[var(--size-density-density-item-py)] font-body text-body-m outline-none',
        'data-[highlighted]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        tone === 'danger' && 'text-[var(--color-text-text-danger)] data-[highlighted]:bg-[var(--color-bg-danger-bg-danger-subtle)]',
        inset && 'ps-8',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
        className,
      )}
      {...props}
    >
      {decorativeChildren(children, props.asChild)}
    </MenubarPrimitive.Item>
  );
}

export function MenubarCheckboxItem({ className, children, checked, ...props }: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem data-slot="menubar-checkbox-item"
      checked={checked}
      className={cn(
        'relative flex cursor-default select-none items-center gap-2',
        'rounded-[var(--size-border-radius-border-radius-md)] py-[var(--size-density-density-item-py)] ps-8 pe-3',
        'font-body text-body-m outline-none',
        'data-[highlighted]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="absolute start-2.5 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <Check width={14} height={14} aria-hidden="true" className="text-[var(--color-icon-icon-primary)]" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {decorativeChildren(children, props.asChild)}
    </MenubarPrimitive.CheckboxItem>
  );
}

export function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem data-slot="menubar-radio-item"
      className={cn(
        'relative flex cursor-default select-none items-center gap-2',
        'rounded-[var(--size-border-radius-border-radius-md)] py-[var(--size-density-density-item-py)] ps-8 pe-3',
        'font-body text-body-m outline-none',
        'data-[highlighted]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="absolute start-2.5 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <Circle width={8} height={8} aria-hidden="true" className="fill-[var(--color-icon-icon-primary)] text-[var(--color-icon-icon-primary)]" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {decorativeChildren(children, props.asChild)}
    </MenubarPrimitive.RadioItem>
  );
}

export function MenubarLabel({ className, inset, ...props }: React.ComponentProps<typeof MenubarPrimitive.Label> & { inset?: boolean }) {
  return (
    <MenubarPrimitive.Label data-slot="menubar-label"
      className={cn('px-3 pb-1 pt-1.5 font-body text-body-xs font-medium text-[var(--color-text-text-subtler)]', inset && 'ps-8', className)}
      {...props}
    />
  );
}

export function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return <MenubarPrimitive.Separator data-slot="menubar-separator" className={cn('-mx-1 my-1 h-px bg-[var(--color-border-border-subtler)]', className)} {...props} />;
}

export function MenubarShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="menubar-shortcut" className={cn('ms-auto font-mono text-body-xs leading-none text-[var(--color-text-text-subtler)]', className)} {...props} />;
}

export function MenubarSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & { inset?: boolean }) {
  return (
    <MenubarPrimitive.SubTrigger data-slot="menubar-sub-trigger"
      className={cn(
        'flex cursor-default select-none items-center rounded-[var(--size-border-radius-border-radius-md)]',
        'px-3 py-[var(--size-density-density-item-py)] font-body text-body-m outline-none',
        'data-[highlighted]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        'data-[state=open]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        inset && 'ps-8',
        className,
      )}
      {...props}
    >
      {decorativeChildren(children, props.asChild)}
      <NavArrowRight width={14} height={14} aria-hidden="true" className="ms-auto text-[var(--color-icon-icon-subtle)] rtl:-scale-x-100" />
    </MenubarPrimitive.SubTrigger>
  );
}

export function MenubarSubContent({ className, collisionPadding = 16, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.SubContent data-slot="menubar-sub-content"
        collisionPadding={collisionPadding}
        data-bloom=""
        className={cn(
          'z-popover min-w-[10rem] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid',
          'border-[var(--overlay-border,var(--color-border-border))] bg-[var(--color-bg-surface-bg-surface-overlay)] p-1 shadow-overlay',
          'text-[var(--color-text-text)]',
          // Opening is the shared Bloom (data-bloom, motion.css); closing stays a quick fade.
          'data-[state=closed]:animate-out motion-reduce:animate-none!',
          'data-[state=closed]:fade-out-0',
          'data-[state=closed]:zoom-out-95',
          className,
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}
