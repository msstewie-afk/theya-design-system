# PageBreadcrumbs: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Deep (`patterns-navigation-pagebreadcrumbs--deep`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Home**, link
- **Show 3 more levels**, button
- **Golden hour**, link
- **Client portal**, link
- **Download settings**, link, dimmed

### Focus button "Show 3 more levels", press Enter

- **Show 3 more levels**, menu
- **Studios**, menu item
- **Selene Weddings**, menu item
- **Galleries**, menu item

## Default (`patterns-navigation-pagebreadcrumbs--default`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Home**, link
- **Galleries**, link
- **Selene Weddings**, link
- **Golden hour**, link, dimmed

## From Search (`patterns-navigation-pagebreadcrumbs--from-search`)

### As rendered

- **Back to results for “golden”**, link
- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Home**, link
- **Galleries**, link
- **Selene Weddings**, link
- **Golden hour**, link, dimmed
