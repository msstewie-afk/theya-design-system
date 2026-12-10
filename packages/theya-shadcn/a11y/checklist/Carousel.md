# Carousel: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`layout-carousel--default`)

### As rendered

- **Featured templates**, region
- **1 of 4**, group
- **Previous slide**, button, dimmed
- **Next slide**, button

## Peek (`layout-carousel--peek`)

### As rendered

- **Features**, region
- **1 of 4**, group
- **Slides**, group
- **Go to slide 1**, button
- **Go to slide 2**, button
- **Go to slide 3**, button
- **Go to slide 4**, button

## Several Per View (`layout-carousel--several-per-view`)

### As rendered

- **Studios**, region
- "Studio" — plain text (no role)
- "Helios Studio" — plain text (no role)
- "Selene Weddings" — plain text (no role)
- "Eos Portraits" — plain text (no role)
- **Previous slide**, button, dimmed
- **Next slide**, button

## Slide Number (`layout-carousel--slide-number`)

### As rendered

- **Release notes**, region
- **1 of 3**, group
- **Previous slide**, button, dimmed
- **Next slide**, button
- "Slide 1 of 3" — plain text (no role)

## Test Interactions (`layout-carousel--test-interactions`)

### As rendered

- **Featured templates**, region
- **3 of 4**, group
- **Previous slide**, button
- **Next slide**, button

## Up And Down (`layout-carousel--up-and-down`)

### As rendered

- **Recent albums**, region
- **Golden hour**, group
- **Blue hour**, group
- **Previous slide**, button, dimmed
- **Next slide**, button

## With Indicators (`layout-carousel--with-indicators`)

### As rendered

- **Featured templates**, region
- **1 of 4**, group
- **Previous slide**, button, dimmed
- **Next slide**, button
- **Slides**, group
- **Go to slide 1**, button
- **Go to slide 2**, button
- **Go to slide 3**, button
- **Go to slide 4**, button

## Wraparound (`layout-carousel--wraparound`)

### As rendered

- **Plans**, region
- **1 of 3**, group
- **Previous slide**, button
- **Next slide**, button
