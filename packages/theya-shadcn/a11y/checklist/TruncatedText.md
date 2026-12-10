# TruncatedText: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`labels-truncatedtext--default`)

### As rendered

- "selene-weddings.aether.photo/galleries/moonrise-over-othrys" — plain text (no role)

## Fits (`labels-truncatedtext--fits`)

### As rendered

- "Golden hour" — plain text (no role)

## Inside a link (`labels-truncatedtext--inside-a-link`)

### As rendered

- **selene-weddings.aether.photo/galleries/moonrise-over-othrys**, link

## Test: interactions (`labels-truncatedtext--test-interactions`)

### As rendered

- "selene-weddings.aether.photo/galleries/moonrise-over-othrys" — plain text (no role)

## Two lines (`labels-truncatedtext--two-lines`)

### As rendered

- "Redirect old gallery links to the new client portal, then email clients the new address with a short note from the studio" — plain text (no role)
