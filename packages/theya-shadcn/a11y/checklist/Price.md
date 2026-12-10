# Price: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`data-price--default`)

### As rendered

- "€19.99 per month" — plain text (no role)

## Discounted (`data-price--discounted`)

### As rendered

- "€15.99 per month, was €19.99, 20% off" — plain text (no role)

## From And Free (`data-price--from-and-free`)

### As rendered

- "From $9 per month Free" — plain text (no role)

## In List (`data-price--in-list`)

### As rendered

- (no name), list
- **Starter Free**, list item
- **Team $12 per user**, list item
- **Business $29 per user**, list item

## Locales (`data-price--locales`)

### As rendered

- "en-US $1,299.50 de-DE 1.299,50 € bg-BG 1299,50 лв. ja-JP ￥12,990" — plain text (no role)

## Sizes (`data-price--sizes`)

### As rendered

- "€19.99 per month €19.99 per month €19.99 per month €19.99 per month" — plain text (no role)

## Superscript (`data-price--superscript`)

### As rendered

- "€19.99 per month €19.99 per month" — plain text (no role)
