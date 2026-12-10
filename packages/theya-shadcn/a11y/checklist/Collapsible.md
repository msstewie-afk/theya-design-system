# Collapsible: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Advanced options toggle (`layout-collapsible--advanced-options-toggle`)

### As rendered

- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Show advanced settings**, button, expanded
- "Client portal address" — plain text (no role)
- **Client portal address**, edit text
- "Download limit" — plain text (no role)
- **Download limit**, edit text

## Default (`layout-collapsible--default`)

### As rendered

- **Advanced settings**, button

## Disabled (`layout-collapsible--disabled`)

### As rendered

- **Advanced settings**, button, dimmed

## Expanded On Load (`layout-collapsible--expanded-on-load`)

### As rendered

- **Advanced settings**, button, expanded
- "Advanced settings content goes here." — plain text (no role)

## Test: interactions (`layout-collapsible--test-interactions`)

### As rendered

- **Advanced settings**, button
