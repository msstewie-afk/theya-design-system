# KebabIcon: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## As Button Trigger (`actions-kebabicon--as-button-trigger`)

### As rendered

- **Kebab (vertical, custom)**, button
- "vertical" — plain text (no role)
- **Kebab (horizontal, custom)**, button
- "horizontal" — plain text (no role)

## Default (`actions-kebabicon--default`)

### As rendered

- (nothing announced)

## Horizontal (`actions-kebabicon--horizontal`)

### As rendered

- (nothing announced)

## Sizes (`actions-kebabicon--sizes`)

### As rendered

- "sm md lg sm md lg" — plain text (no role)
