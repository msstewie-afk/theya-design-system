# Filter: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`search-filter-filter--default`)

### As rendered

- **Status**, button

### Focus button "Status", press Enter

- **Status**, button, expanded
- **Status**, dialog
- **Status**, group
- **Active**, checkbox
- "Active 24" — plain text (no role)
- **Suspended**, checkbox
- "Suspended 3" — plain text (no role)
- **Pending**, checkbox
- "Pending 7" — plain text (no role)

## Facet row (`search-filter-filter--facet-row`)

### As rendered

- **Status**, button
- **Type, 1 selected**, button

### Focus button "Status", press Enter

- **Status**, button, expanded
- **Type, 1 selected**, button
- **Status**, dialog
- **Status**, group
- **Active**, checkbox
- "Active 24" — plain text (no role)
- **Suspended**, checkbox
- "Suspended 3" — plain text (no role)
- **Pending**, checkbox
- "Pending 7" — plain text (no role)

### Focus button "Type, 1 selected", press Enter

- **Status**, button
- **Type, 1 selected**, button, expanded
- **Type, 1 selected**, dialog
- **Type**, group
- **Shared**, checkbox
- "Shared" — plain text (no role)
- **VPS**, checkbox, checked
- "VPS" — plain text (no role)
- **Dedicated**, checkbox
- "Dedicated" — plain text (no role)
- **Clear 1 selected**, button

## Preselected (`search-filter-filter--preselected`)

### As rendered

- **Status, 2 selected**, button

### Focus button "Status, 2 selected", press Enter

- **Status, 2 selected**, button, expanded
- **Status, 2 selected**, dialog
- **Status**, group
- **Active**, checkbox, checked
- "Active 24" — plain text (no role)
- **Suspended**, checkbox, checked
- "Suspended 3" — plain text (no role)
- **Pending**, checkbox
- "Pending 7" — plain text (no role)
- **Clear 2 selected**, button

## Search In Menu (`search-filter-filter--search-in-menu`)

### As rendered

- **Owner**, button

### Focus button "Owner", press Enter

- **Owner**, button, expanded
- **Owner**, dialog
- **Search Owner**, edit text
- **Owner**, group
- **Jane Doe**, checkbox
- "Jane Doe" — plain text (no role)
- **John Smith**, checkbox
- "John Smith" — plain text (no role)
- **Alex Chen**, checkbox
- "Alex Chen" — plain text (no role)
- **Maria Garcia**, checkbox
- "Maria Garcia" — plain text (no role)

## Test: interactions (`search-filter-filter--test-interactions`)

### As rendered

- **Status**, button

### Focus button "Status", press Enter

- **Status**, button, expanded
- **Status**, dialog
- **Status**, group
- **Active**, checkbox
- "Active 24" — plain text (no role)
- **Suspended**, checkbox
- "Suspended 3" — plain text (no role)
- **Pending**, checkbox
- "Pending 7" — plain text (no role)
