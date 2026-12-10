# InputGroup: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`text-input-inputgroup--default`)

### As rendered

- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "selene-weddings" — plain text (no role)

## Disabled (`text-input-inputgroup--disabled`)

### As rendered

- "API key" — plain text (no role)
- **API key**, edit text, dimmed

## Icon at start (`text-input-inputgroup--icon-at-start`)

### As rendered

- "Search galleries" — plain text (no role)
- **Search galleries**, search text field

## Invalid (`text-input-inputgroup--invalid`)

### As rendered

- "Studio" — plain text (no role)
- **Studio**, edit text, invalid
- "Unknown studio. Try Othrys Lodge or Studio L4." — plain text (no role)

## Test: interactions (`text-input-inputgroup--test-interactions`)

### As rendered

- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "eos-portraits" — plain text (no role)

## Text addons (`text-input-inputgroup--text-addons`)

### As rendered

- "Print price" — plain text (no role)
- **Print price**, edit text
- "45.00" — plain text (no role)
