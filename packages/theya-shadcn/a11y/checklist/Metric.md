# Metric: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`data-metric--default`)

### As rendered

- **shared galleries, Galleries open to clients on their portals**, group
- "8 shared galleries Galleries open to clients on their portals" — plain text (no role)
- **View shared galleries**, button

## Stack (`data-metric--stack`)

### As rendered

- **shared galleries**, group
- **/150 selects**, group
- **licenses awaiting signature**, group

## Tight suffix (`data-metric--tight-suffix`)

### As rendered

- **/150 selects**, group
