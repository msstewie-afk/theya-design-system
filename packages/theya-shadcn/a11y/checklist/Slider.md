# Slider: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Disabled (`selection-slider--disabled`)

### As rendered

- **Volume**, slider, dimmed

## Invalid (`selection-slider--invalid`)

### As rendered

- **Reserved memory (GB)**, group
- "Reserved memory (GB)" — plain text (no role)
- **Reserved memory**, slider, invalid
- "Exceeds your plan's 8 GB limit." — plain text (no role)

## One Thumb (`selection-slider--one-thumb`)

### As rendered

- "Worker concurrency 1" — plain text (no role)
- **Worker concurrency**, slider

## Playground (`selection-slider--playground`)

### As rendered

- **Volume**, slider

## Two Thumbs (`selection-slider--two-thumbs`)

### As rendered

- **Monthly budget (USD)**, group
- "Monthly budget (USD)" — plain text (no role)
- **Monthly budget minimum**, slider
- **Monthly budget maximum**, slider
- "$80 – $80" — plain text (no role)

## Unit Readout (`selection-slider--unit-readout`)

### As rendered

- "Edge cache tier" — plain text (no role)
- **Edge cache tier**, slider
- "Medium" — plain text (no role)

## Upright (`selection-slider--upright`)

### As rendered

- **Log retention days**, slider
- "60d" — plain text (no role)
