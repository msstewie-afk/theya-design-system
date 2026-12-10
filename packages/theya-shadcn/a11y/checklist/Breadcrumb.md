# Breadcrumb: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-breadcrumb--default`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Studios**, link
- **Golden hour**, link
- **Client picks**, link, dimmed

## Icon-only first crumb (`navigation-breadcrumb--icon-only-first`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Home**, link
- **Golden hour**, link
- **Client picks**, link, dimmed

## Many levels (`navigation-breadcrumb--many-levels`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link
- **Settings**, link
- **Licenses**, link, dimmed

## Narrow Wrap (`navigation-breadcrumb--narrow-wrap`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link
- **Settings**, link
- **Client portal**, link
- **golden-hour.aether.photo**, link, dimmed

## Single crumb (`navigation-breadcrumb--single-crumb`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link, dimmed

## Slash divider (`navigation-breadcrumb--slash-divider`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link, dimmed

## With ellipsis (`navigation-breadcrumb--with-ellipsis`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Studios**, link
- **Show 3 more levels**, button
- **Client picks**, link, dimmed

### Focus button "Show 3 more levels", press Enter

- **Show 3 more levels**, menu
- **Clients**, menu item
- **Helios Studio**, menu item
- **Galleries**, menu item

## With icons (`navigation-breadcrumb--with-icons`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link
- **Client picks**, link, dimmed
