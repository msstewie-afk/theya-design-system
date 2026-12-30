'use client';

import { forwardRef, isValidElement, useEffect, useRef } from 'react';
import type { ButtonHTMLAttributes, MouseEvent, ReactElement, ReactNode } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { Check } from 'iconoir-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';
import { decorativeIcon } from '../../lib/decorative-icon';
import { useOpticalIcons } from '../../lib/optical-icon';
import { Spinner } from './spinner';
import { announce } from '../../lib/announce';

/** Text a screen reader would read: textContent without aria-hidden subtrees. */
function spokenText(root: Node): string {
  let out = '';
  root.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) out += node.textContent ?? '';
    else if (node instanceof HTMLElement && node.getAttribute('aria-hidden') !== 'true') out += spokenText(node);
  });
  return out.trim();
}
import { BadgeIndicator, type BadgeIndicatorTone } from './badge-indicator';

/**
 * Rebuilt on shadcn's pattern (Radix Slot + cva + Tailwind) instead of
 * CSS modules. The prop API is unchanged from the old Theya Button —
 * appearance/tone/size/fullWidth/iconOnly/leftIcon/rightIcon all mean
 * exactly what they meant before. Every color/spacing value below is
 * copied 1:1 from the old Button.module.css (same CSS custom properties,
 * just referenced as Tailwind arbitrary values instead of a .module.css
 * class), so this should render pixel-identical to the old component.
 *
 * New: `asChild` (shadcn convention) — renders the button's styles onto
 * its child element via Radix Slot instead of a `<button>`, e.g. to make a
 * Next.js <Link> look like a Button.
 *
 * Requires: npm i class-variance-authority @radix-ui/react-slot
 */

// Dark theme state layer (Maria, 2026-11-03; review page Design System/Dark
// states). Light darkens on hover and press for every appearance; in dark,
// tonal / outlined / ghost used to lighten on both, so a press never looked
// pressed. Now, in dark: hover is lighter than rest (+8% white), press is
// darker than rest (+16% black). Filled is the exception: a solid fill keeps
// darkening, as in light (white text on a lighter fill fails 4.5:1). Tonal
// layers it over its own rest color (--btn-rest); outlined and ghost keep their tinted hover fill
// and darken it on press (--btn-hover), so the tone stays visible.
// bg-transparent: the color goes into the image layers instead, so tonal's
// translucent fill still sits on whatever surface is underneath (FAB keeps
// its opaque surface with bg-surface!). Not inside data-surface=primary,
// which has its own on-primary states.
// Written out in full: Tailwind only generates classes it finds as literals.
const DARK_STATES = {
  fill: [
    'theme-dark:not-in-[[data-surface=primary]]:hover:not-disabled:not-aria-disabled:bg-transparent',
    // raw-ok: state-layer opacity picked by Maria on a review page, 2026-11-03 (8% / 16%); no color token at these steps
    'theme-dark:not-in-[[data-surface=primary]]:hover:not-disabled:not-aria-disabled:[background-image:linear-gradient(rgb(255_255_255/8%),rgb(255_255_255/8%)),linear-gradient(var(--btn-rest),var(--btn-rest))]',
    'theme-dark:not-in-[[data-surface=primary]]:active:not-disabled:not-aria-disabled:bg-transparent',
    // raw-ok: state-layer opacity picked by Maria on a review page, 2026-11-03 (8% / 16%); no color token at these steps
    'theme-dark:not-in-[[data-surface=primary]]:active:not-disabled:not-aria-disabled:[background-image:linear-gradient(rgb(0_0_0/16%),rgb(0_0_0/16%)),linear-gradient(var(--btn-rest),var(--btn-rest))]',
  ],
  line: [
    'theme-dark:not-in-[[data-surface=primary]]:active:not-disabled:not-aria-disabled:bg-transparent',
    // raw-ok: state-layer opacity picked by Maria on a review page, 2026-11-03 (8% / 16%); no color token at these steps
    'theme-dark:not-in-[[data-surface=primary]]:active:not-disabled:not-aria-disabled:[background-image:linear-gradient(rgb(0_0_0/16%),rgb(0_0_0/16%)),linear-gradient(var(--btn-hover),var(--btn-hover))]',
  ],
};

export const buttonVariants = cva(
  // base — structure shared by every button
  [
    // select-none removed (2026-09-27) — same fix as Label: it blocked
    // selecting/copying a button's own visible text (Мария), with no real
    // upside once double-click-drag text smear is handled by whitespace-nowrap.
    // relative: anchors the loading spinner overlay (see Button render).
    'relative inline-flex items-center justify-center whitespace-nowrap cursor-pointer',
    // Rounder than inputs on purpose (Мария, 2026-09-27): TextField/Select
    // stay at lg (6px), Button steps up to xl (8px) — a deliberate visual
    // difference between "you type into this" and "you press this", even
    // though a button-anchored dropdown can't always match both.
    // Radius comes from --btn-radius so a size can step it down without a
    // class conflict: sm/md (28/32px) use lg (6px), lg+ keep xl (8px) —
    // 8px on a 28px button read as disproportionately round (Мария,
    // 2026-10-02). A menu under an sm/md button may be one step rounder
    // than the button; accepted, since those sizes live in compact spots
    // (cards) with few dropdowns. A product profile can override every size
    // at once through --theme-radius-button (e.g. pill buttons), set on
    // <html> by profiles.css; it wins over the per-size --btn-radius.
    'rounded-[var(--theme-radius-button,var(--btn-radius,var(--size-border-radius-border-radius-xl)))]',
    'disabled:cursor-not-allowed disabled:opacity-50',
    // Soft-disable (softDisabled prop): same look as native disabled, but
    // driven by aria-disabled so the button stays focusable/hoverable (can
    // carry a tooltip explaining why). Every hover/active rule below is also
    // gated with not-aria-disabled so a soft-disabled button doesn't react.
    'aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    // Focus ring: Theya's own token (--color-focus-focus-ring, blue-a400,
    // rgba(55,149,255,0.4)), single soft ring, no override.
    // ACCEPTED DEVIATION (Мария, 2026-09-27): composites to 1.53:1 on white,
    // 1.87:1 on dark bg-surface, 1.95:1 on dark bg-surface-overlay — under
    // WCAG 1.4.11's 3:1 for a focus indicator. Kept on purpose for the soft
    // visual style; applies system-wide (~35 components where the ring is the
    // only focus change). Documented in the project's WCAG audit doc
    // (claude/wcag-aa-audit-2026-09-27.md, "Accepted deviations"). Do not
    // "fix" locally in one component — change the token if this is revisited.
    'focus-visible:outline-none',
    'focus-visible:focus-ring',
    // State shadows (nm-01): none in the default theme; a theme such as
    // Neumorphism sets --shadow-control*. They stack with the focus ring.
    'shadow-control hover:not-disabled:not-aria-disabled:shadow-control-hover active:not-disabled:not-aria-disabled:shadow-control-pressed',
    // Color/border/shadow transitions use a plain ease-enter — no overshoot.
    // Transform (the press scale) uses Material's "standard" easing
    // (cubic-bezier(0.4,0,0.2,1)) on both press and release.
    // raw-ok: the 220ms press spring is the one documented off-scale duration (globals.css, Motion).
    '[transition:background-color_var(--transition-duration-standard)_var(--ease-enter),border-color_var(--transition-duration-standard)_var(--ease-enter),box-shadow_var(--transition-duration-standard)_var(--ease-enter),transform_220ms_var(--ease-spring)]',
    'active:not-disabled:not-aria-disabled:[transition:background-color_var(--transition-duration-standard)_var(--ease-enter),border-color_var(--transition-duration-standard)_var(--ease-enter),box-shadow_var(--transition-duration-standard)_var(--ease-enter),transform_var(--transition-duration-standard)_var(--ease-press)]',
    // motion-safe: scale only applies if the user hasn't asked for
    // reduced motion (WCAG 2.3.3) — color/border/shadow transitions stay
    // either way since they're not the kind of motion that triggers
    // vestibular issues.
    // Not on a trigger whose popup is open (aria-expanded): Radix opens menus on
    // pointerdown, the popup anchors to the scaled-down button and then shifts as
    // it springs back (Maria, 2026-11-03).
    'motion-safe:active:not-disabled:not-aria-disabled:not-aria-expanded:scale-[0.96]',
  ],
  {
    variants: {
      // On a primary surface (an ancestor with data-surface="primary", e.g.
      // Card appearance="filled") every tone collapses to one on-primary
      // treatment per appearance — brand colors can't sit on the brand fill.
      // Same ancestor-variant pattern as Checkbox. Filled/tonal are light
      // pills with dark-blue text (text-on-primary-fill, 7.3:1+); outlined/
      // ghost keep white text and darken on hover/press (black 10/20%), since
      // any white overlay drops white text under 4.5:1 on primary.
      // `!`: the tone rules' own theme-dark: overrides have the same
      // specificity and would otherwise win in dark.
      // Outlined/ghost icons use icon-on-primary (white 80%), a step softer
      // than the white label — same icon-vs-text rule as on light surfaces
      // (3.9:1 at rest, above the 3:1 non-text minimum).
      appearance: {
        // Filled keeps darkening on hover and press in dark too (Maria, 2026-11-03):
        // lightening a solid fill under white text drops secondary / info below 4.5:1.
        filled: [
          '[[data-surface=primary]_&]:bg-[var(--color-bg-primary-on-primary)]! [[data-surface=primary]_&]:text-[var(--color-text-text-on-primary-fill)]!',
          '[[data-surface=primary]_&]:hover:not-disabled:not-aria-disabled:bg-[var(--white-a900)]!',
          '[[data-surface=primary]_&]:active:not-disabled:not-aria-disabled:bg-[var(--white-a800)]!',
          '[[data-surface=primary]_&]:[&_svg]:text-current!',
          '[[data-surface=primary]_&]:focus-visible:focus-ring-on-primary!',
        ],
        tonal: [
          ...DARK_STATES.fill,
          '[[data-surface=primary]_&]:bg-[var(--white-a800)]! [[data-surface=primary]_&]:text-[var(--color-text-text-on-primary-fill)]!',
          '[[data-surface=primary]_&]:hover:not-disabled:not-aria-disabled:bg-[var(--white-a900)]!',
          '[[data-surface=primary]_&]:active:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-on-primary)]!',
          '[[data-surface=primary]_&]:[&_svg]:text-current!',
          '[[data-surface=primary]_&]:focus-visible:focus-ring-on-primary!',
        ],
        outlined: [
          ...DARK_STATES.line,
          'bg-transparent border border-solid text-[var(--color-text-text-subtle)]',
          // Figma quirk carried over as-is: pressed radius bumps up a step from
          // the resting state (was 6->8px; base moved to xl/8px on 2026-09-27,
          // so this now bumps 8->10px to keep the same "grows when pressed" feel).
          'active:not-disabled:not-aria-disabled:rounded-[var(--theme-radius-button,var(--btn-radius-pressed,var(--size-border-radius-border-radius-2xl)))]',
          '[[data-surface=primary]_&]:border-[var(--color-border-border-on-primary)]! [[data-surface=primary]_&]:text-[var(--color-text-text-on-primary)]!',
          '[[data-surface=primary]_&]:hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-on-primary-hover)]!',
          '[[data-surface=primary]_&]:active:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-on-primary-pressed)]!',
          '[[data-surface=primary]_&]:[&_svg]:text-[var(--color-icon-icon-on-primary)]!',
          '[[data-surface=primary]_&]:focus-visible:focus-ring-on-primary!',
        ],
        ghost: [
          ...DARK_STATES.line,
          'bg-transparent border-none text-[var(--color-text-text-subtle)]',
          '[[data-surface=primary]_&]:text-[var(--color-text-text-on-primary)]!',
          '[[data-surface=primary]_&]:hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-on-primary-hover)]!',
          '[[data-surface=primary]_&]:active:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-on-primary-pressed)]!',
          '[[data-surface=primary]_&]:[&_svg]:text-[var(--color-icon-icon-on-primary)]!',
          '[[data-surface=primary]_&]:focus-visible:focus-ring-on-primary!',
        ],
      },
      // Status tones focus in their own color, like Card tone, Switch and
      // Checkbox; the rest keep the default blue ring.
      tone: {
        primary: '',
        secondary: '',
        success: 'focus-visible:focus-ring-success',
        warning: 'focus-visible:focus-ring-warning',
        danger: 'focus-visible:focus-ring-error',
        info: '',
        neutral: '',
      },
      // Pill buttons (a theme with radius.button "max") get more side
      // padding: the round ends eat into the label's room. The theme sets
      // --theme-button-pill-pad (a fraction of the control height, Dusk/
      // Lagoon/Ochre/Lime 0.125: +4px at 32px, +5px at 40px).
      // Icon–label gap follows the rendered height, not the size name
      // (issue #165): 4px up to 36px, 8px from 40px — clamp(4, h − 32, 8).
      // Default density is unchanged (sm–lg 4, xl–2xl 8); in comfortable a
      // 40/44px button gets 8 like any other button of that height.
      size: {
        sm: [
          'h-[var(--size-size-control-size-control-md)]', // 28px
          '[--btn-radius:var(--size-border-radius-border-radius-lg)] [--btn-radius-pressed:var(--size-border-radius-border-radius-xl)]',
          'px-[calc(var(--size-padding-padding-xs)_+_var(--theme-button-pill-pad,0)_*_var(--size-size-control-size-control-md))] gap-[clamp(var(--size-size4),calc(var(--size-size-control-size-control-md)_-_2rem),var(--size-size8))]',
          '[font-family:var(--typography-button-s-font)] [font-weight:var(--typography-button-s-weight)]',
          '[font-size:var(--typography-button-s-size)]',
          '[line-height:var(--typography-button-s-line-height)]',
          '[letter-spacing:var(--typography-button-s-letter-spacing)]',
          '[&_svg]:size-[var(--size-icon-icon-xs)]', // 12px icons
        ],
        md: [
          'h-[var(--size-size-control-size-control-lg)]', // 32px
          '[--btn-radius:var(--size-border-radius-border-radius-lg)] [--btn-radius-pressed:var(--size-border-radius-border-radius-xl)]',
          'px-[calc(var(--size-padding-padding-md)_+_var(--theme-button-pill-pad,0)_*_var(--size-size-control-size-control-lg))] gap-[clamp(var(--size-size4),calc(var(--size-size-control-size-control-lg)_-_2rem),var(--size-size8))]',
          '[font-family:var(--typography-button-m-font)] [font-weight:var(--typography-button-m-weight)]',
          '[font-size:var(--typography-button-m-size)]',
          '[line-height:var(--typography-button-m-line-height)]',
          '[letter-spacing:var(--typography-button-m-letter-spacing)]',
          '[&_svg]:size-[var(--size-icon-icon-sm)]', // 16px icons
        ],
        lg: [
          'h-[var(--size-size-control-size-control-xl)]', // 36px — now a real control-size token (was raw --size-size36)
          'px-[calc(var(--size-padding-padding-md)_+_var(--theme-button-pill-pad,0)_*_var(--size-size-control-size-control-xl))] gap-[clamp(var(--size-size4),calc(var(--size-size-control-size-control-xl)_-_2rem),var(--size-size8))]',
          '[font-family:var(--typography-button-m-font)] [font-weight:var(--typography-button-m-weight)]',
          '[font-size:var(--typography-button-m-size)]',
          '[line-height:var(--typography-button-m-line-height)]',
          '[letter-spacing:var(--typography-button-m-letter-spacing)]',
          '[&_svg]:size-[var(--size-icon-icon-sm)]', // 16px icons
        ],
        xl: [
          'h-[var(--size-size-control-size-control-2xl)]', // 40px — matches TextField/Select/Filter's default row height
          'px-[calc(var(--size-padding-padding-lg)_+_var(--theme-button-pill-pad,0)_*_var(--size-size-control-size-control-2xl))] gap-[clamp(var(--size-size4),calc(var(--size-size-control-size-control-2xl)_-_2rem),var(--size-size8))]',
          '[font-family:var(--typography-button-m-font)] [font-weight:var(--typography-button-m-weight)]',
          '[font-size:var(--typography-button-m-size)]',
          '[line-height:var(--typography-button-m-line-height)]',
          '[letter-spacing:var(--typography-button-m-letter-spacing)]',
          '[&_svg]:size-[var(--size-icon-icon-sm)]', // 16px icons
        ],
        '2xl': [
          'h-[var(--size-size-control-size-control-4xl)]', // 48px — now a real control-size token (was hardcoded 44px)
          'px-[calc(var(--theme-button-2xl-pad,var(--size-padding-padding-lg))_+_var(--theme-button-pill-pad,0)_*_var(--size-size-control-size-control-4xl))] gap-[clamp(var(--size-size4),calc(var(--size-size-control-size-control-4xl)_-_2rem),var(--size-size8))]',
          '[font-family:var(--typography-button-l-font)] [font-weight:var(--typography-button-l-weight)]',
          '[font-size:var(--typography-button-l-size)]',
          '[line-height:var(--typography-button-l-line-height)]',
          '[letter-spacing:var(--typography-button-l-letter-spacing)]',
          // A theme's large call to action (Ash: caps, 28px sides, FUME T5 #332); type comes
          // from the button-l tokens the profile can set.
          '[text-transform:var(--theme-button-2xl-transform,none)]',
          '[&_svg]:size-[var(--size-icon-icon-md)]', // 24px icons — scaled up to match the bigger control
        ],
      },
      fullWidth: {
        true: 'w-full',
      },
      iconOnly: {
        true: 'px-0! aspect-square',
      },
    },
    compoundVariants: [
      // ---------- ICON-ONLY × size ----------
      // sm icon-only buttons default to a bigger 16px icon than a labeled sm
      // button's 12px (--size-icon-icon-xs) — a bare icon at 12px inside a
      // 28px square target reads too small on its own with no text to anchor
      // it. Overrides the base `size: 'sm'` icon-size class below.
      {
        size: 'sm',
        iconOnly: true,
        class: '[&_svg]:size-[var(--size-icon-icon-sm)]', // 16px
      },

      // ---------- FILLED × tone ----------
      {
        appearance: 'filled',
        tone: 'primary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          // --button-primary-*: a theme's own main-button fill and ink, apart from the
          // brand primary that checkboxes and chips keep (Ash dark: muted, #346).
          // Icons and the spinner draw in currentColor, so they follow the ink.
          '[--btn-rest:var(--button-primary-bg,var(--color-bg-primary-bg-primary))] [--btn-hover:var(--button-primary-bg-hover,var(--color-bg-primary-bg-primary-hover))]',
          'bg-[var(--button-primary-bg,var(--color-bg-primary-bg-primary))] text-[var(--button-primary-ink,var(--color-text-text-on-primary))]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--button-primary-bg-hover,var(--color-bg-primary-bg-primary-hover))]',
          'active:not-disabled:not-aria-disabled:bg-[var(--button-primary-bg-pressed,var(--color-bg-primary-bg-primary-pressed))]',
        ],
      },
      {
        appearance: 'filled',
        tone: 'info',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-info-bg-info)] [--btn-hover:var(--color-bg-info-bg-info-hover)]',
          'bg-[var(--color-bg-info-bg-info)] text-[var(--color-text-text-on-info)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-pressed)]',
        ],
      },
      {
        // Was hardcoded to #448018/#336112/#1f3b0b — a hand-picked darkening
        // of the raw bg-success token to clear WCAG AA (old raw value was
        // 4.37:1 with white text, under the 4.5:1 minimum), bypassing the
        // token entirely so the primitive recalibration (2026-09-26) had no
        // effect on this button. Now that green's primitive ramp is fixed,
        // the real token clears AA on its own (light theme 4.87:1, dark
        // theme 11.8:1) — wired to it directly, no override needed.
        appearance: 'filled',
        tone: 'success',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-success-bg-success)] [--btn-hover:var(--color-bg-success-bg-success-hover)]',
          'bg-[var(--color-bg-success-bg-success)] text-[var(--color-text-text-on-success)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-pressed)]',
        ],
      },
      {
        // CORRECTED 2026-09-26 (Мария, audit pass): the claim below that
        // text-on-dark "clears 5.85:1+ at every state" was only checked for
        // dark theme — in LIGHT theme, warning's bg is a bright, near-white
        // yellow (#ffd52e) and white text on it measures ~1.42:1, practically
        // unreadable (confirmed live). Mария's rule: solid/filled warning text
        // must read the same as tonal warning's text — same ink color, not a
        // separate on-dark treatment.
        //
        // Can't just swap to the theme-flipping `text-text-warning` token
        // everywhere though: its DARK-theme value (#ff9f2e, bright orange) is
        // too close in hue to warning's own dark-theme bg (orange-500,
        // #A54A11) — only 2.86:1, a real regression from the white text's
        // working 5.85:1 there. So this is intentionally theme-split, unlike
        // every other filled/tonal compound variant in this file: light theme
        // gets the real ink token (matches Tonal exactly, fixes the 1.42:1
        // fail); dark theme keeps text-on-dark (the only thing that clears AA
        // against that particular dark-orange bg).
        appearance: 'filled',
        tone: 'warning',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-warning-bg-warning)] [--btn-hover:var(--color-bg-warning-bg-warning-hover)]',
          // text-on-warning: dark ink in light theme, white in dark (#188).
          'bg-[var(--color-bg-warning-bg-warning)] text-[var(--color-text-text-on-warning)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-pressed)]',
        ],
      },
      {
        appearance: 'filled',
        tone: 'danger',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-danger-bg-danger)] [--btn-hover:var(--color-bg-danger-bg-danger-hover)]',
          'bg-[var(--color-bg-danger-bg-danger)] text-[var(--color-text-text-on-danger)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-pressed)]',
        ],
      },
      {
        // "Neutral" tone — dark neutral gray, hand-tuned to 3%
        // saturation (down from bg-neutral's original ~7.7%) for a
        // flatter, more neutral gray. Hover/pressed derived with the
        // same lightness-drop ratio as Primary's own default→hover→
        // pressed steps (-7.25% / -16.08%). Now tokens: bg-neutral-strong
        // on the graphite primitives (2026-10-02).
        appearance: 'filled',
        tone: 'neutral',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-neutral-bg-neutral-strong)] [--btn-hover:var(--color-bg-neutral-bg-neutral-strong-hover)]',
          'bg-[var(--color-bg-neutral-bg-neutral-strong)] text-[var(--color-text-text-on-neutral)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-strong-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-strong-pressed)]',
        ],
      },
      {
        // Secondary — bg-secondary-strong ramp (slate-400 → 450 → 500,
        // 4.69:1 with white text). Replaced the hand-derived #6a6c96 /
        // #5b5c80 / #484966 (2026-10-02); within a few % lightness.
        appearance: 'filled',
        tone: 'secondary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-secondary-bg-secondary-strong)] [--btn-hover:var(--color-bg-secondary-bg-secondary-strong-hover)]',
          // White on the strong fill; text-on-secondary is the ink for the light
          // secondary fill (dark since #193). A theme with a light strong fill
          // sets --button-secondary-ink (lime).
          'bg-[var(--color-bg-secondary-bg-secondary-strong)] text-[var(--button-secondary-ink,var(--color-text-text-on-dark))]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-strong-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-strong-pressed)]',
        ],
      },

      // ---------- TONAL × tone ----------
      // Same idea as Filled, but always uses the "-subtle" background
      // tier instead of the solid one — softer fill, same interaction
      // pattern. (This is what Secondary Filled used to look like,
      // generalized to every tone.)
      {
        appearance: 'tonal',
        tone: 'primary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-primary-bg-primary-subtle)] [--btn-hover:var(--color-bg-primary-bg-primary-subtle-hover)]',
          // Dark: text-link-on-tonal (#bddcff) fell to 3.86/3.31:1 on the
          // hover/pressed tints over bg-surface; white clears 4.68:1+ in
          // every state on both surface and surface-overlay (2026-09-27).
          'bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-text-text-link-on-tonal)] theme-dark:text-[var(--color-text-text-on-dark)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-bg-primary-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-bg-primary-subtle-pressed)]',
        ],
      },
      {
        appearance: 'tonal',
        tone: 'info',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-info-bg-info-subtle)] [--btn-hover:var(--color-bg-info-bg-info-subtle-hover)]',
          'bg-[var(--color-bg-info-bg-info-subtle)] text-[var(--color-text-text-info-on-tonal)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-subtle-pressed)]',
        ],
      },
      {
        // Tonal x success/warning/danger text (2026-09-27, WCAG AA pass):
        // dark theme's -subtle bgs are light alpha tints, so each hover/
        // pressed step gets LIGHTER and the mid-tone status text (-200 step)
        // lost contrast: success 3.59/3.09/2.67, warning 3.74/3.02/2.45,
        // danger 3.14/2.82/2.51 (rest/hover/pressed on bg-surface). Dark now
        // uses the palest step that clears 4.5:1 in all three states on both
        // bg-surface and bg-surface-overlay - the same "on-container" idea as
        // M3 (tone-90 text on a tone-30 container). Light success also failed
        // on hover/pressed (green-600: 4.39/3.87), bumped to green-700.
        appearance: 'tonal',
        tone: 'success',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-success-bg-success-subtle)] [--btn-hover:var(--color-bg-success-bg-success-subtle-hover)]',
          'bg-[var(--color-bg-success-bg-success-subtle)] text-[var(--color-text-text-success-on-tonal)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-subtle-pressed)]',
        ],
      },
      {
        appearance: 'tonal',
        tone: 'warning',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-warning-bg-warning-subtle)] [--btn-hover:var(--color-bg-warning-bg-warning-subtle-hover)]',
          'bg-[var(--color-bg-warning-bg-warning-subtle)] text-[var(--color-text-text-warning-on-tonal)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-subtle-pressed)]',
        ],
      },
      {
        appearance: 'tonal',
        tone: 'danger',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-danger-bg-danger-subtle)] [--btn-hover:var(--color-bg-danger-bg-danger-subtle-hover)]',
          'bg-[var(--color-bg-danger-bg-danger-subtle)] text-[var(--color-text-text-danger-on-tonal)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-subtle-pressed)]',
        ],
      },
      {
        // Secondary Tonal — this is the old default Secondary look,
        // unchanged, just renamed conceptually to Tonal.
        appearance: 'tonal',
        tone: 'secondary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-secondary-bg-secondary-subtle)] [--btn-hover:var(--color-bg-secondary-bg-secondary-subtle-hover)]',
          'bg-[var(--color-bg-secondary-bg-secondary-subtle)] text-[var(--color-text-text)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-subtle-pressed)]',
        ],
      },
      {
        // Default Tonal — subtle version of the Neutral gray.
        appearance: 'tonal',
        tone: 'neutral',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-rest:var(--color-bg-neutral-bg-neutral-subtle)] [--btn-hover:var(--color-bg-neutral-bg-neutral-subtle-hover)]',
          'bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-text-text)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtle-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtle-pressed)]',
        ],
      },

      // ---------- OUTLINED × tone ----------
      {
        appearance: 'outlined',
        tone: 'primary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-primary-bg-primary-subtler-hover)]',
          'border-[var(--color-border-border-primary)]',
          '[&_svg]:text-[var(--color-icon-icon-primary)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-bg-primary-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-primary-bg-primary-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-bg-primary-subtler-pressed)]',
        ],
      },
      {
        appearance: 'outlined',
        tone: 'info',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-info-bg-info-subtler-hover)]',
          'border-[var(--color-border-border-info)]',
          '[&_svg]:text-[var(--color-icon-icon-info)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-info-bg-info-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-subtler-pressed)]',
        ],
      },
      {
        appearance: 'outlined',
        tone: 'success',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-success-bg-success-subtler-hover)]',
          'border-[var(--color-border-border-success)]',
          '[&_svg]:text-[var(--color-icon-icon-success)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-success-bg-success-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-subtler-pressed)]',
        ],
      },
      {
        appearance: 'outlined',
        tone: 'warning',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-warning-bg-warning-subtler-hover)]',
          'border-[var(--color-border-border-warning)]',
          '[&_svg]:text-[var(--color-icon-icon-warning)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-warning-bg-warning-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-subtler-pressed)]',
        ],
      },
      {
        appearance: 'outlined',
        tone: 'danger',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-danger-bg-danger-subtler-hover)]',
          'border-[var(--color-border-border-danger)]',
          '[&_svg]:text-[var(--color-icon-icon-danger)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-danger-bg-danger-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-subtler-pressed)]',
        ],
      },
      {
        // Border was --color-border-border (#bec0e9, 1.76:1 vs
        // white — fails WCAG 1.4.11's 3:1 minimum for UI components,
        // the border was nearly invisible). Swapped to Secondary's own
        // base color (#6a6c96, 5.0:1) — happens to already clear the
        // bar with no extra color work needed.
        //
        // Hover/press: fixed from the "-subtle" tier (Tonal's solid-fill
        // strength) to "-subtler" — every other Outlined tone uses the
        // lighter "-subtler" wash for its hover/press fill; Secondary had
        // been copy-pasted from Tonal's own compound variant above and
        // read noticeably darker than every sibling button as a result.
        appearance: 'outlined',
        tone: 'secondary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-secondary-bg-secondary-subtler-hover)]',
          // border-secondary = slate-400 in both themes: 4.69:1 on white,
          // 3.01:1 on dark bg-surface (1.4.11 needs 3:1).
          'border-[var(--color-border-border-secondary)]',
          '[&_svg]:text-[var(--color-icon-icon)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-secondary-bg-secondary-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-subtler-pressed)]',
        ],
      },

      // ---------- GHOST × tone ----------
      {
        appearance: 'ghost',
        tone: 'primary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-primary-bg-primary-subtler-hover)]',
          // Dark: text-link (#63acff) dropped to 4.41/3.75:1 on hover/pressed
          // tints over bg-surface; text-link-on-tonal (#bddcff) holds 6.28:1+.
          'text-[var(--color-text-text-link)] theme-dark:text-[var(--color-text-text-link-on-tonal)] [&_svg]:text-[var(--color-icon-icon-primary)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-bg-primary-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-primary-bg-primary-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-primary-bg-primary-subtler-pressed)]',
        ],
      },
      {
        appearance: 'ghost',
        tone: 'info',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-info-bg-info-subtler-hover)]',
          // icon-info is cyan-500 since 2026-10-02 (a step lighter than the
          // cyan-600 label): 3.27:1 on the pressed bg (cyan-050), above 3:1.
          'text-[var(--color-text-text-info)] [&_svg]:text-[var(--color-icon-icon-info)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-info-bg-info-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-info-bg-info-subtler-pressed)]',
        ],
      },
      {
        appearance: 'ghost',
        tone: 'success',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-success-bg-success-subtler-hover)]',
          // text-success-on-tonal (green-700 / green-010): plain text-success
          // was 4.39:1 (light) / 4.17:1 (dark) on the pressed fill.
          'text-[var(--color-text-text-success-on-tonal)] [&_svg]:text-[var(--color-icon-icon-success)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-success-bg-success-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-success-bg-success-subtler-pressed)]',
        ],
      },
      {
        appearance: 'ghost',
        tone: 'warning',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-warning-bg-warning-subtler-hover)]',
          'text-[var(--color-text-text-warning)] [&_svg]:text-[var(--color-icon-icon-warning)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-warning-bg-warning-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-warning-bg-warning-subtler-pressed)]',
        ],
      },
      {
        appearance: 'ghost',
        tone: 'danger',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-danger-bg-danger-subtler-hover)]',
          'text-[var(--color-text-text-danger)] [&_svg]:text-[var(--color-icon-icon-danger)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-danger-bg-danger-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-danger-bg-danger-subtler-pressed)]',
        ],
      },
      {
        // Same fix as Outlined Secondary above: "-subtle" → "-subtler".
        appearance: 'ghost',
        tone: 'secondary',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-secondary-bg-secondary-subtler-hover)]',
          '[&_svg]:text-[var(--color-icon-icon)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-secondary-bg-secondary-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-secondary-bg-secondary-subtler-pressed)]',
        ],
      },

      // ---------- OUTLINED/GHOST × default ----------
      // Was missing entirely: with no compound variant for tone="neutral"
      // on these two types, the button fell through to the bare type-level
      // base classes only (a border with no color, an icon with no color,
      // and no hover/press fill at all) — the "no color anywhere" bug.
      // Border uses border-neutral (graphite-500 light, gray-300 dark —
      // see the variant below). The ICON, though, was ALSO pinned to that same fixed hex —
      // wrong, since the button's own label text right next to it already
      // uses the theme-reactive `text-text-subtle` (from the base `ghost`/
      // `outlined` type classes) and looks correct in both themes; the icon
      // just didn't match it. In dark theme this read as a washed-out/too
      // -light icon next to normal-weight quiet text (Мария, on CodeBlock's
      // copy-button icon: "слишком светлый цвет у иконки-кнопки ghost
      // справа"). Fixed by pointing the icon at the same token as the text
      // instead of the fixed hex — CopyButton (used by CodeBlock/CodeEditor/
      // SecretField, all `tone="neutral"` by default) picks this up too.
      {
        appearance: 'outlined',
        tone: 'neutral',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-neutral-bg-neutral-subtler-hover)]',
          // border-neutral: graphite-500 light; gray-300 dark (graphite-500
          // is 2.43:1 on dark bg-surface, 1.4.11 needs 3:1; gray-300 4.87:1). Hover/press moved from the "-subtle" tier to
          // "-subtler" like every other Outlined/Ghost tone: in dark, the
          // -subtle tier washed text-subtle down to 3.51/2.61:1 (2026-09-27).
          'border-[var(--color-border-border-neutral)]',
          '[&_svg]:text-[var(--color-icon-icon-subtle)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-neutral-bg-neutral-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtler-pressed)]',
        ],
      },
      {
        appearance: 'ghost',
        tone: 'neutral',
        class: [
          // Dark state layer reads these (see DARK_STATES).
          '[--btn-hover:var(--color-bg-neutral-bg-neutral-subtler-hover)]',
          '[&_svg]:text-[var(--color-icon-icon-subtle)]',
          'hover:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtler-hover)]',
          'focus-visible:bg-[var(--color-bg-neutral-bg-neutral-subtler-hover)]',
          'active:not-disabled:not-aria-disabled:bg-[var(--color-bg-neutral-bg-neutral-subtler-pressed)]',
        ],
      },

    ],
    defaultVariants: {
      appearance: 'filled',
      tone: 'primary',
      size: 'xl',
    },
  },
);

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    VariantProps<typeof buttonVariants> {
  /** Renders as a square icon-only button (no label). Provide the icon via leftIcon (an icon passed as children works too). */
  iconOnly?: boolean;
  /** Icon rendered before the label (or the sole icon when iconOnly is set). */
  leftIcon?: ReactNode;
  /** Icon rendered after the label. */
  rightIcon?: ReactNode;
  /**
   * Optical alignment for leftIcon / rightIcon: each is pulled toward the
   * button's edge by the empty space around its drawing, so the padding
   * looks the same on both sides. For chevrons and arrows (NavArrowRight has
   * 9px of air on each side of a 24px box). Measured per icon after render;
   * no effect on iconOnly buttons, which stay centred.
   */
  opticalIcon?: boolean;
  /** Render onto the child element instead of a `<button>` (shadcn/Radix Slot convention). */
  asChild?: boolean;
  /**
   * Shows a spinner in place of leftIcon and blocks the button while the action runs. It
   * works like `softDisabled` (aria-disabled, clicks ignored) rather than native `disabled`,
   * so a focused button keeps focus during the wait. Not supported with asChild.
   */
  loading?: boolean;
  /**
   * The action just succeeded: a tick draws itself in place of leftIcon (Kinetics'
   * Status Pill, MIT). Pair it with a label that says so ("Exported") and, usually,
   * `tone="success"`; turn it off again after a moment. Not supported with asChild.
   */
  success?: boolean;
  /**
   * Soft-disable: looks disabled and ignores clicks/Enter/Space, but stays
   * in the tab order and keeps receiving hover/focus (uses aria-disabled
   * instead of the native `disabled` attribute). Use it when the user needs
   * to find the button and learn WHY it's unavailable — wrap it in a
   * Tooltip with the reason. `disabled` stays the hard version (removed
   * from the tab order, no events at all).
   */
  softDisabled?: boolean;
  /**
   * Count or status pinned to the top-right corner (a BadgeIndicator, sm,
   * circle). Pass a number/short text (`badge={5}`, `badge="9+"`), or an
   * object for a dot or another tone: `{ dot: true }`, `{ value: 3, tone: 'info' }`.
   * Default tone is danger. Not rendered with `asChild`.
   */
  badge?: ReactNode | ButtonBadge;
  /**
   * What the badge means, read after the button's name ("5 unread",
   * "new"). The badge itself is aria-hidden — without this, screen
   * reader users get no count at all. Dev warning when missing.
   */
  badgeLabel?: string;
  children?: ReactNode;
}

export interface ButtonBadge {
  value?: ReactNode;
  dot?: boolean;
  tone?: BadgeIndicatorTone;
  /** `square` takes its corners from the theme's radius (0 in a square theme). Default circle. */
  shape?: 'circle' | 'square';
}

function isButtonBadge(badge: unknown): badge is ButtonBadge {
  return typeof badge === 'object' && badge !== null && !isValidElement(badge) && ('value' in badge || 'dot' in badge || 'tone' in badge || 'shape' in badge);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      appearance = 'filled',
      tone = 'primary',
      size = 'xl',
      fullWidth = false,
      iconOnly = false,
      leftIcon,
      rightIcon,
      opticalIcon = false,
      asChild = false,
      loading = false,
      success = false,
      softDisabled = false,
      badge,
      badgeLabel,
      disabled,
      className,
      children,
      onClick,
      ...rest
    },
    ref,
  ) {
    // Label changes ("Save changes" -> "Saving…" -> "Saved") are spoken through the
    // shared announcer (WCAG 4.1.3). An aria-live span inside the button was not
    // enough: VoiceOver with Safari stays silent when the region sits in the
    // focused button itself (found in the manual pass, 2026-10-27). The first
    // render is never announced, and neither is a return to that resting label
    // ("Copied" -> "Copy" after the reset): it cut off the message before it.
    // Text inside aria-hidden (a width-reserving copy of another label) is skipped.
    const labelRef = useRef<HTMLSpanElement>(null);
    const lastLabel = useRef<string | null>(null);
    const restLabel = useRef<string | null>(null);
    useEffect(() => {
      const text = labelRef.current ? spokenText(labelRef.current) : '';
      if (restLabel.current === null && text) restLabel.current = text;
      if (lastLabel.current !== null && text && text !== lastLabel.current && text !== restLabel.current) announce(text);
      lastLabel.current = text;
    });
    const contentRef = useRef<HTMLSpanElement>(null);
    useOpticalIcons(
      contentRef,
      { enabled: opticalIcon && !iconOnly && !asChild, start: Boolean(leftIcon) || success, end: Boolean(rightIcon) },
      [size, success, leftIcon, rightIcon],
    );
    // Loading blocks the button the soft way: native `disabled` would drop
    // focus to the page while the action runs (WCAG 2.4.3).
    const blocked = softDisabled || loading;
    // Soft-disabled and loading buttons still receive the click event (they're
    // focusable and not natively disabled), so swallow it here. Enter/Space on
    // a <button> fire the same click event, so keyboard is covered too, and so
    // is a form's implicit submit, which clicks the submit button.
    const handleClick = blocked
      ? (event: MouseEvent<HTMLButtonElement>) => {
          event.preventDefault();
          event.stopPropagation();
        }
      : onClick;
    // Data attributes for parent-side styling hooks (e.g. CardAction
    // compensating its padding per button size). Mirrors the cva axes.
    const dataAttributes = {
      'data-slot': 'button',
      'data-appearance': appearance ?? undefined,
      'data-tone': tone ?? undefined,
      'data-size': size ?? undefined,
      'data-icon-only': iconOnly ? '' : undefined,
    };
    const sharedClassName = cn(
      buttonVariants({
        appearance,
        tone,
        size,
        fullWidth,
        iconOnly,
      }),
      className,
    );

    if (process.env.NODE_ENV !== 'production' && iconOnly) {
      const hasAccessibleName =
        (rest as Record<string, unknown>)['aria-label'] ||
        (rest as Record<string, unknown>)['aria-labelledby'];
      if (!hasAccessibleName) {
        console.warn(
          '[Button] iconOnly buttons need an accessible name — pass aria-label ' +
            '(or aria-labelledby). Without it, screen reader users get no label ' +
            'at all for this button.',
        );
      }
    }

    // A plain object that is neither a ButtonBadge nor an element (e.g. {}) has
    // nothing to show and would crash React as a child — treat it as no badge.
    const emptyObject = typeof badge === 'object' && badge !== null && !isValidElement(badge) && !Array.isArray(badge) && !isButtonBadge(badge);
    const hasBadge = badge !== undefined && badge !== null && badge !== false && badge !== '' && !emptyObject;
    const badgeProps: ButtonBadge = isButtonBadge(badge) ? badge : { value: badge as ReactNode };
    if (process.env.NODE_ENV !== 'production' && hasBadge && !badgeLabel) {
      console.warn(
        '[Button] badge without badgeLabel — the badge is aria-hidden, so screen ' +
          'reader users get no count. Pass badgeLabel (e.g. "5 unread").',
      );
    }
    // An aria-label replaces the button's content as its accessible name, so
    // the sr-only badge text below would be ignored — fold it into the label.
    const ariaLabel = (rest as Record<string, unknown>)['aria-label'] as string | undefined;
    const badgeAriaLabel = hasBadge && badgeLabel && ariaLabel ? `${ariaLabel}, ${badgeLabel}` : undefined;

    // Radix Slot requires exactly one React element child to clone props
    // onto — it can't merge leftIcon/children/rightIcon as three separate
    // nodes the way a plain <button> can. With asChild, the consumer's
    // child *is* the whole content (e.g. <Button asChild><Link>...icon
    // included...</Link></Button>), so we pass children straight through
    // and skip the icon wrapping entirely. (loading is also skipped here
    // for the same reason — nowhere to insert a spinner into a single
    // opaque child.)
    if (asChild) {
      return (
        <Slot
          ref={ref}
          {...dataAttributes}
          className={sharedClassName}
          aria-disabled={softDisabled || undefined}
          onClick={handleClick}
          {...rest}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        type="button"
        {...dataAttributes}
        data-loading={loading ? '' : undefined}
        data-success={success ? '' : undefined}
        disabled={disabled}
        aria-disabled={disabled || blocked || undefined}
        aria-busy={loading || undefined}
        className={sharedClassName}
        onClick={handleClick}
        {...rest}
        aria-label={badgeAriaLabel ?? ariaLabel}
      >
        {/* Loading keeps the button's width: the normal content (icons +
            label) stays in the layout at opacity 0 and the spinner is laid
            over it, centered. Previously the spinner was inserted as an
            extra flex child (or replaced leftIcon, and rightIcon was
            dropped), so a button without leftIcon grew from 75.6px to
            97.6px on loading. opacity-0 rather than invisible on purpose:
            visibility:hidden would drop the label from the accessibility
            tree and leave the busy button with no accessible name. */}
        <span
          ref={contentRef}
          className={cn(
            'inline-flex items-center justify-center gap-[inherit]',
            loading && 'opacity-0',
          )}
        >
          {success ? (
            <Check
              aria-hidden="true"
              className="[&_path]:[stroke-dasharray:20] [&_path]:[stroke-dashoffset:20] [&_path]:animate-[theya-draw_var(--motion-duration-slow)_var(--ease-glide)_forwards] motion-reduce:[&_path]:animate-none motion-reduce:[&_path]:[stroke-dashoffset:0]"
            />
          ) : (
            // iconOnly with the icon passed as children instead of leftIcon:
            // render it rather than an empty button (found in the pilot app).
            decorativeIcon(leftIcon ?? (iconOnly ? children : undefined))
          )}
          {/* The label; its changes are announced by the effect above. */}
          {!iconOnly && (
            // inline-flex: an icon passed inside children (<Trash /> Delete)
            // stays on the label's line; svg is display:block in preflight.
            <span ref={labelRef} className="inline-flex items-center gap-[inherit]">
              {children}
              {/* Same text node run as the label (no whitespace between the
                  spans), so the name reads "Drafts, 3 drafts" — a separate
                  sibling after the content span was joined with a space
                  ("Drafts , 3 drafts"). */}
              {hasBadge && badgeLabel && !ariaLabel && <span className="sr-only">{`, ${badgeLabel}`}</span>}
            </span>
          )}
          {!iconOnly && decorativeIcon(rightIcon)}
        </span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner />
          </span>
        )}
        {hasBadge && (
          <BadgeIndicator
            data-slot="button-badge"
            aria-hidden="true"
            value={badgeProps.value}
            dot={badgeProps.dot}
            tone={badgeProps.tone ?? 'danger'}
            shape={badgeProps.shape}
            size="sm"
            className="pointer-events-none absolute end-0 top-0 z-[1] translate-x-1/2 rtl:-translate-x-1/2 -translate-y-1/2"
            // Surface-colored ring separates the badge from the button's own
            // fill/border, same as AvatarBadge's separator.
            style={{ boxShadow: '0 0 0 2px var(--color-bg-surface-bg-surface)' }}
          />
        )}
      </button>
    );
  },
);
