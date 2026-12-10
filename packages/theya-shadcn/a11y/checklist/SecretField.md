# SecretField: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Not revealable (`text-input-secretfield--not-revealable`)

### As rendered

- "API key hidden, ends in U9vW" — plain text (no role)
- **Copy API key**, button
- (no name), list
- (no name), list item
- **Close toast**, button
- "Couldn't copy Copying isn't available here — try a secure (https) connection." — plain text (no role)

## Playground (`text-input-secretfield--playground`)

### As rendered

- "API key hidden, ends in U9vW" — plain text (no role)
- **Show API key**, button
- **Copy API key**, button

## Revealed by default (`text-input-secretfield--revealed-by-default`)

### As rendered

- "sk_demo_51H8x9jK2L3mN4pQ7rS8tU9vW" — plain text (no role)
- **Show API key**, button, pressed
- **Copy API key**, button

## States (`text-input-secretfield--states`)

### As rendered

- "Masked (default)" — plain text (no role)
- "sk_demo_51H8x9jK2L3mN4pQ7rS8tU9vW" — plain text (no role)
- **Show API key**, button, pressed
- **Copy API key**, button
- "Revealed" — plain text (no role)
- "Copy-only" — plain text (no role)
- "Webhook secret hidden, ends in mWvE" — plain text (no role)
- **Copy Webhook secret**, button
