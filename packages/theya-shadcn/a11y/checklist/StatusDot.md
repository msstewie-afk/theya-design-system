# StatusDot: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Beside row text (`status-feedback-statusdot--beside-row-text`)

### As rendered

- (no name), list
- **selene-weddings.aether.photo Online**, list item
- **helios.aether.photo Error**, list item
- **eos-portraits.aether.photo Paused**, list item

## Color Tones (`status-feedback-statusdot--color-tones`)

### As rendered

- (no name), list
- **Running**, list item
- **Degraded**, list item
- **Error**, list item
- **Exporting**, list item
- **Pending**, list item
- **Suspended**, list item

## Default (`status-feedback-statusdot--default`)

### As rendered

- "Running" — plain text (no role)

## Inside badge (`status-feedback-statusdot--inside-badge`)

### As rendered

- "Running Degraded Error Suspended" — plain text (no role)

## Inverse (`status-feedback-statusdot--inverse`)

### As rendered

- (no name), list
- **Running**, list item
- **Degraded**, list item
- **Error**, list item
- **Suspended**, list item
