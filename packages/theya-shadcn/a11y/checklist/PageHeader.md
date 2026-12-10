# PageHeader: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Back Link (`layout-pageheader--back-link`)

### As rendered

- **Back to galleries**, button
- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, heading, level 1

## Button Under Description (`layout-pageheader--button-under-description`)

### As rendered

- **Golden hour**, heading, level 1
- "This gallery was paused for exceeding its download limit." — plain text (no role)
- **Open gallery**, button
- **Resume gallery**, button

## Default (`layout-pageheader--default`)

### As rendered

- **Galleries**, heading, level 1
- "Every gallery across your studios." — plain text (no role)

## Full (`layout-pageheader--full`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link, dimmed
- **New export**, button
- **More actions**, button
- **Golden hour**, heading, level 1
- "Active Wedding" — plain text (no role)
- "The wedding of Rhea and Theo, shot at Othrys Lodge." — plain text (no role)

## Fully Loaded (`layout-pageheader--fully-loaded`)

### As rendered

- **Back to galleries**, button
- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link, dimmed
- **Import**, button
- **Create gallery**, button
- **More actions**, button
- **Golden hour**, heading, level 1
- "Wedding Print-ready" — plain text (no role)
- **Add tag**, button
- "Every gallery across your studios, grouped by client. Delivered galleries are archived nightly and kept for 90 days; drafts and proofs stay hidden from clients." — plain text (no role)
- **Resume gallery**, button

### Focus button "More actions", press Enter

- **More actions**, menu
- **Export galleries**, menu item
- **Bulk edit**, menu item
- (no name), separator
- **Delete all**, menu item

## Header Buttons (`layout-pageheader--header-buttons`)

### As rendered

- **Galleries**, heading, level 1
- "Every gallery across your studios." — plain text (no role)
- **Import**, button
- **Create gallery**, button

## Overflow Menu (`layout-pageheader--overflow-menu`)

### As rendered

- **Galleries**, heading, level 1
- "Every gallery across your studios." — plain text (no role)
- **Import**, button
- **Create gallery**, button
- **More actions**, button

### Focus button "More actions", press Enter

- **More actions**, menu
- **Export galleries**, menu item
- **Bulk edit**, menu item
- (no name), separator
- **Delete all**, menu item

## Subsection Title (`layout-pageheader--subsection-title`)

### As rendered

- **API tokens**, heading, level 2
- "Personal access tokens for the CLI and CI." — plain text (no role)
- **New token**, button

## Tab Row (`layout-pageheader--tab-row`)

### As rendered

- **Golden hour**, heading, level 1
- (no name), tab list
- **Overview**, tab, selected
- **Exports**, tab
- **Settings**, tab
- **Overview**, tabpanel

## Tag Chips (`layout-pageheader--tag-chips`)

### As rendered

- **Golden hour**, heading, level 1
- "Wedding Print-ready" — plain text (no role)
- **Add tag**, button
- "Every gallery across your studios." — plain text (no role)

## Trail And Details (`layout-pageheader--trail-and-details`)

### As rendered

- **Breadcrumb**, navigation
- (no name), list
- (no name), list item
- **Galleries**, link
- **Golden hour**, link, dimmed
- **Open gallery**, button
- **Golden hour**, heading, level 1
- "Active Selene Weddings · 48 photos · Pro" — plain text (no role)

## With Icon (`layout-pageheader--with-icon`)

### As rendered

- **Golden hour**, heading, level 1
