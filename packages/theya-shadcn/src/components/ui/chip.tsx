'use client';

import { forwardRef, useId, useState, cloneElement, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { Xmark, Check } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import type { StatusTone } from './status-dot';

/**
 * A compact pill for one value that can be selected and/or removed —
 * a status, a selected option, a suggestion. Unlike a static label
 * pill, Chip is interactive by default: toggles on click or Enter/Space.
 * The outer element is always a plain `<span>` (or Slot via asChild) —
 * the actual pressable control is a real `<button>`, stretched over the
 * whole pill (absolute inset-0), so a trailing ChipRemove (also a real
 * button) sits as its sibling instead of nesting inside another
 * interactive element (axe: nested-interactive; previously this used
 * role="button" on the outer span for the same button-in-button
 * reason, which avoided invalid HTML but still tripped nested-interactive).
 *
 * When interactive AND carrying a ChipRemove, give the Chip an
 * explicit aria-label matching its visible text — otherwise the name
 * would recurse into ChipRemove's own "Remove X" label, producing
 * "X Remove X" without it.
 */
export type ChipTone = StatusTone;
export type ChipAppearance = 'tonal' | 'filled' | 'outlined';
export type ChipSize = 'sm' | 'md' | 'lg' | 'xl';

// `appearance="outlined"` at rest (FUME T5 #332, Мария 30.12.2026): no fill, the
// plain border, the primary border on hover — the same hover as other controls.
// Selected, it takes the tone's solid fill (SOLID_TONE_CLASS), like a selected tonal chip.
// Shared with ToggleGroup's chipAppearance="outlined".
export const OUTLINED_CHIP_CLASS =
  'border-[var(--color-border-border)] bg-transparent text-[var(--color-text-text)]';
export const OUTLINED_CHIP_HOVER = 'hover:border-[var(--color-border-border-primary)]';

// Base (unselected) look for `appearance="tonal"` — the tinted "tonal"
// background, matching Button's own `appearance="tonal"` per-tone colors
// (`neutral` here maps to Button's `tone="neutral"`, `danger` to
// `tone="danger"`). Hover states come from HOVER_CLASS below, same
// source (Button's tonal compound variants).
// All six borderless at rest (Мария's call — neutral used to carry a
// visible border here while every other tone didn't; the `bordered` prop
// below is the deliberate opt-in for a bordered tonal chip, uniformly
// across all tones, rather than one tone silently defaulting to it).
const TONE_CLASS: Record<ChipTone, string> = {
  neutral: 'border-transparent bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-text-text-subtle)]',
  primary: 'border-transparent bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-text-text-link-on-tonal)]',
  success: 'border-transparent bg-[var(--color-bg-success-bg-success-subtle)] text-[var(--color-text-text-success-on-tonal)]',
  warning: 'border-transparent bg-[var(--color-bg-warning-bg-warning-subtle)] text-[var(--color-text-text-warning-on-tonal)]',
  danger: 'border-transparent bg-[var(--color-bg-danger-bg-danger-subtle)] text-[var(--color-text-text-danger-on-tonal)]',
  info: 'border-transparent bg-[var(--color-bg-info-bg-info-subtle)] text-[var(--color-text-text-info-on-tonal)]',
};

// Border color per tone for the `bordered` prop — a real per-tone border
// token (not the tinted bg), matching Button/Card's own tone-border
// vocabulary (--color-border-border-{primary,success,warning,danger,info}).
// Applied on top of TONE_CLASS/SOLID_TONE_CLASS's `border-transparent`,
// last in the class list so it wins the border-color slot.
const BORDER_TONE_CLASS: Record<ChipTone, string> = {
  neutral: 'border-[var(--color-border-border)]',
  primary: 'border-[var(--color-border-border-primary)]',
  success: 'border-[var(--color-border-border-success)]',
  warning: 'border-[var(--color-border-border-warning)]',
  danger: 'border-[var(--color-border-border-danger)]',
  info: 'border-[var(--color-border-border-info)]',
};

// "Solid look" — full-saturation tone background + on-dark text, matching
// Button's `appearance="filled"` per-tone colors 1:1 (including its
// accessibility-adjusted Success hex and the dark-text-on-light Warning
// pairing). Used for `appearance="filled"` at rest, AND for a *selected*
// `appearance="tonal"` (tonal) chip — Мария's call: a selected tonal chip
// should read as solid, not stay in its tinted state.
export const SOLID_TONE_CLASS: Record<ChipTone, string> = {
  neutral: 'border-transparent bg-[var(--color-bg-neutral-bg-neutral-strong)] text-[var(--color-text-text-on-neutral)]',
  primary: 'border-transparent bg-[var(--color-bg-primary-bg-primary)] text-[var(--color-text-text-on-primary)]',
  // Was a hand-picked hex (#448018) matching Button's OLD workaround for a
  // raw-token contrast failure (4.37:1 with white text, under WCAG AA's
  // 4.5:1) — Button has since been rewired to the real token now that the
  // green primitive ramp was recalibrated (light 4.87:1, dark 11.8:1,
  // 2026-09-26), but Chip was never updated to match and kept the stale
  // hardcoded hex, which is also a different, duller green than the rest of
  // the palette (Мария: "без токенов, и это наверное наследие Solid, другой
  // зеленый тон"). Fixed to the real token, mirroring Button 1:1.
  success: 'border-transparent bg-[var(--color-bg-success-bg-success)] text-[var(--color-text-text-on-success)]',
  // Warning fill is light in light theme but a punchy dark-orange primitive
  // in dark theme — text-on-dark clears contrast at every state and matches
  // every other solid tone here; mirrors Button's own fix (2026-09-26).
  // text-on-warning: dark ink in light theme, white in dark (#188).
  warning: 'border-transparent bg-[var(--color-bg-warning-bg-warning)] text-[var(--color-text-text-on-warning)]',
  danger: 'border-transparent bg-[var(--color-bg-danger-bg-danger)] text-[var(--color-text-text-on-danger)]',
  info: 'border-transparent bg-[var(--color-bg-info-bg-info)] text-[var(--color-text-text-on-info)]',
};

// Hover shades, one set per "look" (subtle/solid), lifted directly from
// Button's tonal/filled compound variants so Chip's hover states never
// drift from Button's — see button.tsx's own TONAL/FILLED sections.
const HOVER_CLASS: Record<'tonal' | 'filled', Record<ChipTone, string>> = {
  tonal: {
    neutral: 'hover:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]',
    primary: 'hover:bg-[var(--color-bg-primary-bg-primary-subtle-hover)]',
    success: 'hover:bg-[var(--color-bg-success-bg-success-subtle-hover)]',
    warning: 'hover:bg-[var(--color-bg-warning-bg-warning-subtle-hover)]',
    danger: 'hover:bg-[var(--color-bg-danger-bg-danger-subtle-hover)]',
    info: 'hover:bg-[var(--color-bg-info-bg-info-subtle-hover)]',
  },
  filled: {
    neutral: 'hover:bg-[var(--color-bg-neutral-bg-neutral-strong-hover)]',
    primary: 'hover:bg-[var(--color-bg-primary-bg-primary-hover)]',
    success: 'hover:bg-[var(--color-bg-success-bg-success-hover)]',
    warning: 'hover:bg-[var(--color-bg-warning-bg-warning-hover)]',
    danger: 'hover:bg-[var(--color-bg-danger-bg-danger-hover)]',
    info: 'hover:bg-[var(--color-bg-info-bg-info-hover)]',
  },
};

/**
 * Chip's frame for a size: height (follows data-density), radius, side
 * padding, type size and bare-icon size. Shared with ToggleGroup's
 * appearance="chip" items (issue #167) so they cannot drift from Chip.
 */
export function chipShapeClass(size: ChipSize, pill = false): string {
  return cn(
    // Icon drawing ≈ the label's cap height, its middle on the cap middle
    // (issue #166, measured in the "Icon sizes" story): lg 13px (a 14px
    // icon drew 1px over the 13px label's caps), sm/md 12px; the line box
    // puts the caps 0.5px (lg 1px) above the box middle, so the leading
    // icon is raised by that much with a negative top margin.
    size === 'xl'
      ? '[&_svg:not([class*="size-"])]:size-4'
      : size === 'lg'
      ? '[&_svg:not([class*="size-"])]:size-[0.8125rem] [&>svg:not([class*="size-"])]:-mt-0.5'
      : '[&_svg:not([class*="size-"])]:size-3 [&>svg:not([class*="size-"])]:-mt-px',
    size === 'sm'
      ? // 1px more than the shared radius-sm token (2px) — Мария's call
        // specifically for Chip's small size; not changing the shared
        // token since that would also shift every other radius-sm
        // consumer (Checkbox, etc.) library-wide.
        // Heights follow data-density like Button (issue #165), pegged to
        // control-lg (32 default / 36 comfortable / 28 compact): lg = it,
        // md = −6, sm = −8, floored at 26 / 24 so compact chips keep a
        // 24px target (WCAG 2.5.8).
        'h-[max(1.5rem,calc(var(--size-size-control-size-control-lg)_-_0.5rem))] rounded-[3px] pe-2'
      : size === 'lg'
        ? 'h-[var(--size-size-control-size-control-lg)] rounded-[var(--size-border-radius-border-radius-lg)] pe-2 text-body-s'
        : size === 'xl'
          ? // 44px (control-3xl, follows density), 16px sides, body M — a shop's choice of
            // scent, vessel or amount (FUME T5 #332, body M since T5.6). Weight and tracking
            // come from the theme (Ash: 400, 0) by re-pointing the tokens font-medium /
            // text-body-m read.
            cn(
              'h-[var(--size-size-control-size-control-3xl)] rounded-[var(--size-border-radius-border-radius-lg)] ps-4 pe-4 text-body-m',
              '[--font-weight-medium:var(--theme-chip-weight,var(--typography-weight-medium))]',
              '[--text-body-m--letter-spacing:var(--theme-chip-tracking,var(--typography-body-m-letter-spacing))]',
            )
        : 'h-[max(1.625rem,calc(var(--size-size-control-size-control-lg)_-_0.375rem))] rounded-[var(--size-border-radius-border-radius-md)] pe-2',
    pill && (size === 'xl' ? 'rounded-full' : 'rounded-full ps-2.5 pe-2.5')
  );
}

/** Marks a consumer-provided leading icon as decorative, same rule Button's own `decorativeIcon` uses. */
function decorativeIcon(node: ReactNode): ReactNode {
  if (!isValidElement(node)) return node;
  const props = node.props as Record<string, unknown>;
  if ('aria-hidden' in props || 'aria-label' in props) return node;
  return cloneElement(node as ReactElement<Record<string, unknown>>, { 'aria-hidden': 'true' });
}

export interface ChipProps extends Omit<React.ComponentProps<'span'>, 'onClick' | 'onKeyDown'> {
  tone?: ChipTone;
  /** `'tonal'` (default) — tinted background, matches Badge's default look. `'filled'` — full tone background + on-dark text. `'outlined'` — no fill and the plain border at rest, the tone's solid fill when selected (use `tone="primary"` for a choice). */
  appearance?: ChipAppearance;
  /** Adds a tone-colored border on top of `appearance`. Off by default — every tone (including neutral) is borderless at rest. */
  bordered?: boolean;
  size?: ChipSize;
  /** Fully rounded ends (a pill) instead of the size's corner radius, with a little more room at the sides so the text clears the curve. */
  pill?: boolean;
  /** Leading icon, before the label. Unstyled — sized automatically to the chip's size variant. Replaced by a checkmark when a `appearance="filled"` chip is selected (see `pressed`/`defaultPressed`). */
  icon?: ReactNode;
  interactive?: boolean;
  /** Interactive chips toggle (aria-pressed) by default. Pass false for a chip that performs an action instead, e.g. opens an editor — it is then a plain button with no pressed state. */
  toggleable?: boolean;
  asChild?: boolean;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
}

export function Chip({
  className,
  tone = 'neutral',
  appearance = 'tonal',
  bordered = false,
  size = 'md',
  pill = false,
  icon,
  interactive = true,
  toggleable = true,
  pressed,
  defaultPressed,
  onPressedChange,
  asChild = false,
  disabled,
  onClick,
  onKeyDown,
  children,
  ...props
}: ChipProps) {
  const { 'aria-label': ariaLabelProp, ...restProps } = props;
  const contentId = useId();
  const [internalPressed, setInternalPressed] = useState(defaultPressed ?? false);
  const isPressed = pressed !== undefined ? pressed : internalPressed;
  const isPressable = interactive && !asChild;
  const isSelected = isPressable && isPressed;

  // Only a chip the user has toggled pops — not one that starts out selected.
  const [toggled, setToggled] = useState(false);
  const activate = () => {
    if (disabled || !toggleable) return;
    setToggled(true);
    if (pressed === undefined) setInternalPressed((p) => !p);
    onPressedChange?.(!isPressed);
  };

  const Comp = asChild ? Slot : 'span';

  // A selected tonal (subtle) chip reads as solid; a solid chip is always
  // solid. Only the base appearance/selection state decide the look — the
  // colors themselves are static per render, no CSS-side data-attribute
  // branching needed.
  const look: 'tonal' | 'filled' | 'outlined' = appearance === 'filled' || isSelected ? 'filled' : appearance === 'outlined' ? 'outlined' : 'tonal';
  // Checkmark swap-in is narrower: only an actually solid-appearance chip
  // gets it when selected (Мария's call) — a tonal chip that merely *looks*
  // solid because it's selected keeps its own icon/no-icon as passed.
  const showSelectedCheck = appearance === 'filled' && isSelected;
  const displayIcon = showSelectedCheck ? <Check /> : icon;

  return (
    <Comp {...(asChild ? {} : { 'data-slot': 'chip' })}
      id={isPressable ? contentId : undefined}
      data-pressed={isSelected ? true : undefined}
      data-toggled={toggled ? '' : undefined}
      data-disabled={isPressable && disabled ? true : undefined}
      // A pressable chip's aria-label moves to the overlay button below. A
      // static <span> chip is read as its text: ARIA forbids a name on a
      // generic, and screen readers drop it (a11y-states, 2026-11-12), so
      // it is passed on only to an asChild element, which has a role.
      aria-label={isPressable || !asChild ? undefined : ariaLabelProp}
      onClick={isPressable ? undefined : onClick}
      onKeyDown={isPressable ? undefined : onKeyDown}
      className={cn(
        'relative inline-flex w-fit max-w-full shrink-0 items-center gap-1 border border-solid ps-2',
        'font-body text-body-xs font-medium whitespace-nowrap outline-none',
        // asChild (a link chip): the element itself takes focus, so it carries the ring;
        // the pressable chip draws it on its overlay button instead (#340, 2.4.7).
        asChild && 'focus-visible:focus-ring',
        'transition-[background-color,border-color,color] duration-standard ease-enter motion-reduce:transition-none',
        // A filter chip pops as the user switches it on (Kinetics' Choice Chips, MIT).
        'data-[toggled]:data-[pressed]:animate-[theya-pop-soft_var(--transition-duration-slow)_var(--ease-spring)] motion-reduce:animate-none',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0',
        // Guarded selector (matches Button's own pattern): only sizes a
        // *bare* icon (no existing `size-*` class, e.g. ChipRemove's inner
        // Button icon) — a leading icon passed unstyled falls through to this.
        chipShapeClass(size, pill),
        look === 'filled' ? SOLID_TONE_CLASS[tone] : look === 'outlined' ? OUTLINED_CHIP_CLASS : TONE_CLASS[tone],
        bordered && BORDER_TONE_CLASS[tone],
        isPressable &&
          cn('cursor-pointer', look === 'outlined' ? OUTLINED_CHIP_HOVER : HOVER_CLASS[look][tone], 'data-[disabled]:pointer-events-none data-[disabled]:opacity-50', 'shadow-control hover:shadow-control-hover data-[pressed]:shadow-control-pressed'),
        className,
      )}
      {...restProps}
    >
      {isPressable && (
        // The real pressable control — a stretched <button>, not
        // role="button" on Comp itself. Comp can carry a real nested
        // <button> (ChipRemove, given its own `relative z-10` below) as a
        // sibling of this overlay without nesting one interactive-role
        // element inside another (axe: nested-interactive). Name comes
        // from an explicit aria-label when given (required once a
        // ChipRemove sibling exists, see ChipRemove's own doc comment) —
        // otherwise from this chip's own visible content, same as the old
        // content-derived role="button" name.
        <button
          type="button"
          aria-pressed={toggleable ? isPressed : undefined}
          disabled={disabled || undefined}
          aria-label={ariaLabelProp}
          aria-labelledby={ariaLabelProp ? undefined : contentId}
          onClick={(event) => {
            onClick?.(event);
            if (!disabled) activate();
          }}
          onKeyDown={onKeyDown}
          // rounded-[inherit]: the focus ring follows the chip's corners (and a pill's ends).
          // -inset-px: cover the chip's 1px border too, so the target is the
          // chip's full 24px height (WCAG 2.5.8) next to a 24px ChipRemove.
          className="absolute -inset-px rounded-[inherit] outline-none focus-visible:focus-ring"
        />
      )}
      {displayIcon != null && decorativeIcon(displayIcon)}
      {/* asChild: Slot takes a single element, so the child goes through
          Slottable — it becomes the chip, and the icon is rendered inside
          it before its own content (it used to crash: Slot got the icon and
          the child as two children). */}
      {asChild ? <Slottable>{children}</Slottable> : children}
    </Comp>
  );
}

/**
 * The trailing "x" for a removable Chip: a 24px hit target (WCAG 2.5.8)
 * around a 14px icon. Always pass an accessible name
 * (aria-label="Remove {label}") — Chip's own label isn't available
 * here to derive one automatically. Its click stops propagation so
 * removing a chip never also toggles an interactive parent's pressed
 * state.
 */
// forwardRef: a wrapper over a native control must pass refs through (focus
// by ref, Radix asChild triggers); a plain function drops them under React 18.
export const ChipRemove = forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<'button'>>(function ChipRemove({ className, onClick, children, type: _nativeType, ...props }, ref) {
  return (
    <Button
      ref={ref}
      appearance="ghost"
      tone="neutral"
      size="sm"
      iconOnly
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      // The ✕ takes the chip's own ink (white on a filled chip, the tone's
      // on-tonal text otherwise), like the label and the leading icon. The
      // Button's default primary tone painted the icon blue on every chip.
      // 24px square target around a 14px icon, pulled 5px into the gap and
      // the end padding on each side, so the chip lays out as label, 4px gap,
      // 14px icon, padding — the same box as Figma's removable chip. (Was the
      // Button's 28px sm square with a 12px icon: 6px wider than the design.)
      className={cn(
        'relative z-10 h-[var(--size-size-control-size-control-sm)] shrink-0 text-current [&_svg]:size-3.5 [&_svg]:text-current',
        '-ms-[calc((var(--size-size-control-size-control-sm)-0.875rem)/2)] -me-[calc((var(--size-size-control-size-control-sm)-0.875rem)/2)]',
        className,
      )}
      leftIcon={children ?? <Xmark className="size-3.5" />}
      {...props}
    />
  );
});
