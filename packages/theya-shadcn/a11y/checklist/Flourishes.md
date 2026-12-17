# Flourishes: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Backdrop (`patterns-landing-flourishes--backdrop`)

### As rendered

- **App of the year**, region
- **App of the year**, heading, level 2
- "Voted by 40,000 readers, 2026." — plain text (no role)

## Doodles (`patterns-landing-flourishes--doodles`)

### As rendered

- "Read it later" — plain text (no role)

## Edges (`patterns-landing-flourishes--edges`)

### As rendered

- "jagged" — plain text (no role)
- "zigzag" — plain text (no role)
- "wave" — plain text (no role)
- "scallop" — plain text (no role)

## In a page (`patterns-landing-flourishes--in-a-page`)

### As rendered

- "Free for your first 500 links No card needed Import in one click" — plain text (no role)
- **Links that hit like lightning**, region
- **Links that hit like lightning**, heading, level 1
- "Save anything in one click and find it again by a word you remember." — plain text (no role)
- **Start saving**, button
- **App of the year**, region
- **App of the year**, heading, level 2
- "Voted by 40,000 readers, 2026." — plain text (no role)
- **Ready when you are**, region
- **Ready when you are**, heading, level 2
- **Get the app**, button

## Ticker (`patterns-landing-flourishes--ticker`)

### As rendered

- "Free for your first 500 links No card needed Import in one click New: folders that sort themselves Out now on every device Students half price Ends Friday" — plain text (no role)
