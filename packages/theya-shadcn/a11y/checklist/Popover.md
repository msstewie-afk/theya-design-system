# Popover: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`overlays-popover--controlled`)

### As rendered

- **Open panel**, button
- "State: false" — plain text (no role)
- **Close panel**, polite announcement

### Focus button "Open panel", press Enter

- **Close panel**, button, expanded
- "State: true" — plain text (no role)
- **Close panel**, dialog
- "This panel's open state is owned by the parent component." — plain text (no role)
- **Done**, button

## Default (`overlays-popover--default`)

### As rendered

- **Filters**, button

### Focus button "Filters", press Enter

- **Filters**, button, expanded
- **Filters**, dialog
- "Filter galleries" — plain text (no role)
- **Status**, group
- "Status" — plain text (no role)
- **Published**, checkbox, checked
- "Published" — plain text (no role)
- **Draft**, checkbox
- "Draft" — plain text (no role)
- **Archived**, checkbox
- "Archived" — plain text (no role)

## Opens From Icon (`overlays-popover--opens-from-icon`)

### As rendered

- **More options**, button

### Focus button "More options", press Enter

- **More options**, button, expanded
- **More options**, dialog
- **View details**, button
- **Edit license**, button
- **Unpublish gallery**, button

## Playground (`overlays-popover--playground`)

### As rendered

- **Open popover**, button

### Focus button "Open popover", press Enter

- **Open popover**, button, expanded
- **Open popover**, dialog
- "Dimensions" — plain text (no role)
- "Set the dimensions for the layer." — plain text (no role)
- "Width" — plain text (no role)
- **Width**, edit text
- "Height" — plain text (no role)
- **Height**, edit text

## Shown On Load (`overlays-popover--shown-on-load`)

### As rendered

- **Filters**, button, expanded
- **Filters**, dialog
- "Filter galleries by status and studio." — plain text (no role)

## Small Form (`overlays-popover--small-form`)

### As rendered

- **Edit limits**, button

### Focus button "Edit limits", press Enter

- **Edit limits**, button, expanded
- **Edit limits**, dialog
- "Download limits" — plain text (no role)
- "Applies to Golden hour on selene-weddings.aether.photo." — plain text (no role)
- "Downloads per client" — plain text (no role)
- **Decrease**, button
- **Downloads per client**, stepper
- **Increase**, button
- "Link expiry (days)" — plain text (no role)
- **Link expiry (days)**, stepper
- **Cancel**, button
- **Save limits**, button

## Test: interactions (`overlays-popover--test-interactions`)

### As rendered

- **Filters**, button

### Focus button "Filters", press Enter

- **Filters**, button, expanded
- **Filters**, dialog
- "Filter galleries" — plain text (no role)
- **Status**, group
- "Status" — plain text (no role)
- **Published**, checkbox, checked
- "Published" — plain text (no role)
- **Draft**, checkbox
- "Draft" — plain text (no role)
- **Archived**, checkbox
- "Archived" — plain text (no role)
