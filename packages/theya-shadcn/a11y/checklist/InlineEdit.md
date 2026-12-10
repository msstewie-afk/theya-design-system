# InlineEdit: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Async Save (`text-input-inlineedit--async-save`)

### As rendered

- (nothing announced)

## Default (`text-input-inlineedit--default`)

### As rendered

- (nothing announced)

## Empty (`text-input-inlineedit--empty`)

### As rendered

- (nothing announced)

## In Settings (`text-input-inlineedit--in-settings`)

### As rendered

- "Gallery name" — plain text (no role)
- "Client portal" — plain text (no role)
- "Owner" — plain text (no role)

## Multiline (`text-input-inlineedit--multiline`)

### As rendered

- (nothing announced)

## Page Title (`text-input-inlineedit--page-title`)

### As rendered

- (nothing announced)

## Read Only And Disabled (`text-input-inlineedit--read-only-and-disabled`)

### As rendered

- "Golden hour Golden hour" — plain text (no role)

## Save Fails (`text-input-inlineedit--save-fails`)

### As rendered

- **Gallery name**, edit text, invalid
- "Gallery names must be unique — Moonrise already exists." — plain text (no role)
- **Save Gallery name**, button
- **Cancel**, button

## Sizes (`text-input-inlineedit--sizes`)

### As rendered

- (nothing announced)

## Test: interactions (`text-input-inlineedit--test-interactions`)

### As rendered

- (nothing announced)

## Validation (`text-input-inlineedit--validation`)

### As rendered

- (nothing announced)
