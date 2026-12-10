# MaskedInput: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`text-input-maskedinput--default`)

### As rendered

- "Phone number" — plain text (no role)
- **Phone number**, edit text
- "+1 (415) 555-2671" — plain text (no role)
- **Clear Phone number**, button

## Invalid (`text-input-maskedinput--invalid`)

### As rendered

- **Phone number**, edit text, invalid
- "+1 (415) 555" — plain text (no role)
- "Enter all 10 digits." — plain text (no role)

## Live Formatting (`text-input-maskedinput--live-formatting`)

### As rendered

- "Phone number" — plain text (no role)
- **Phone number**, edit text

## Mask Presets (`text-input-maskedinput--mask-presets`)

### As rendered

- "Card number" — plain text (no role)
- **Card number**, edit text
- "4242 4242 4242 4242" — plain text (no role)
- **Clear input**, button
- "Expiry" — plain text (no role)
- **Expiry**, edit text
- "12/29" — plain text (no role)
- "IPv4 address" — plain text (no role)
- **IPv4 address**, edit text
- "192.168.000.001" — plain text (no role)
