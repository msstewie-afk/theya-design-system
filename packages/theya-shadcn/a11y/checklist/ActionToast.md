# ActionToast: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Custom Label And Icon (`status-feedback-actiontoast--custom-label-and-icon`)

### As rendered

- **Remove client**, button

## Default (`status-feedback-actiontoast--default`)

### As rendered

- **Delete gallery**, button

## Longer Grace Window (`status-feedback-actiontoast--longer-grace-window`)

### As rendered

- **Empty archive**, button

## Playground (`status-feedback-actiontoast--playground`)

### As rendered

- **Delete gallery**, button
- **Remove client**, button
- **Move to trash**, button

## Test Interactions (`status-feedback-actiontoast--test-interactions`)

### As rendered

- **Delete gallery**, button

## Title Only (`status-feedback-actiontoast--title-only`)

### As rendered

- **Delete archive copy**, button

## Without Icon (`status-feedback-actiontoast--without-icon`)

### As rendered

- **Move to trash**, button
