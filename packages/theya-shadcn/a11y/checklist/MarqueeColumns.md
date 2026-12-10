# MarqueeColumns: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`motion-marqueecolumns--default`)

### As rendered

- **Things people ask**, group

## Scroll-driven (`motion-marqueecolumns--scroll-driven`)

### As rendered

- "Scroll down: the columns move with the page" — plain text (no role)
- **Things people ask**, group
- "End of the example" — plain text (no role)

## Test: interactions (`motion-marqueecolumns--test-interactions`)

### As rendered

- **Things people ask**, group
