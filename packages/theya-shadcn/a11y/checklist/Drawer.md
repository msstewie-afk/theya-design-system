# Drawer: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-drawer--default`)

### As rendered

- **Rename gallery**, button

### Focus button "Rename gallery", press Enter

- **Rename gallery**, dialog
- **Rename gallery**, heading, level 2
- "Clients see the new name in their portal." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Clear input**, button
- **Cancel**, button
- **Save changes**, button
- **Close**, button

## Fixed width (`overlays-drawer--fixed-width`)

### As rendered

- **Rename gallery**, button

### Focus button "Rename gallery", press Enter

- **Rename gallery**, dialog
- **Rename gallery**, heading, level 2
- "Clients see the new name in their portal." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Clear input**, button
- **Cancel**, button
- **Save changes**, button
- **Close**, button

## Open (`overlays-drawer--open`)

### As rendered

- **Rename gallery**, dialog
- **Rename gallery**, heading, level 2
- "Clients see the new name in their portal." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Clear input**, button
- **Cancel**, button
- **Save changes**, button
- **Close**, button

## Side (left) (`overlays-drawer--side-left`)

### As rendered

- **Add gallery**, button

### Focus button "Add gallery", press Enter

- **Add gallery**, dialog
- **Add gallery**, heading, level 2
- "Create a gallery and choose who manages its exports." — plain text (no role)
- **Gallery**, heading, level 3
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Ownership**, heading, level 3
- "Owner" — plain text (no role)
- **Owner**, edit text
- **Clear input**, button
- "Client link" — plain text (no role)
- **Client link**, edit text
- **Copy**, button
- **Cancel**, button
- **Add gallery**, button
- **Close**, button

## Side (right) (`overlays-drawer--side-right`)

### As rendered

- **Add gallery**, button

### Focus button "Add gallery", press Enter

- **Add gallery**, dialog
- **Add gallery**, heading, level 2
- "Create a gallery and choose who manages its exports." — plain text (no role)
- **Gallery**, heading, level 3
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Ownership**, heading, level 3
- "Owner" — plain text (no role)
- **Owner**, edit text
- **Clear input**, button
- "Client link" — plain text (no role)
- **Client link**, edit text
- **Copy**, button
- **Cancel**, button
- **Add gallery**, button
- **Close**, button

## Test: interactions (`overlays-drawer--test-interactions`)

### As rendered

- **Rename gallery**, button

### Focus button "Rename gallery", press Enter

- **Rename gallery**, dialog
- **Rename gallery**, heading, level 2
- "Clients see the new name in their portal." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Clear input**, button
- **Cancel**, button
- **Save changes**, button
- **Close**, button

## Test: layout (`overlays-drawer--test-layout`)

### As rendered

- **Rename gallery**, dialog
- **Rename gallery**, heading, level 2
- "Clients see the new name in their portal." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Clear input**, button
- **Cancel**, button
- **Save changes**, button
- **Close**, button
