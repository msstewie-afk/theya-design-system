# HelpIcon: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Beside Switch (`labels-helpicon--beside-switch`)

### As rendered

- "Watermark previews" — plain text (no role)
- **Adds your logo to every preview; full-size downloads stay clean.**, button
- **Watermark previews Adds your logo to every preview; full-size downloads stay clean.**, switch, checked

## Column Heading (`labels-helpicon--column-heading`)

### As rendered

- (no name), table
- (no name), rowgroup
- **Gallery Studio The studio that owns the gallery. Changing it moves its files. Downloads Full-size downloads in the current billing period.**, row
- **Gallery**, column header
- **Studio The studio that owns the gallery. Changing it moves its files.**, column header
- "Studio" — plain text (no role)
- **The studio that owns the gallery. Changing it moves its files.**, button
- **Downloads Full-size downloads in the current billing period.**, column header
- "Downloads" — plain text (no role)
- **Full-size downloads in the current billing period.**, button
- **Golden hour Helios Studio 1,284**, row
- **Golden hour**, cell
- **Helios Studio**, cell
- **1,284**, cell
- **Blue hour Selene Weddings 312**, row
- **Blue hour**, cell
- **Selene Weddings**, cell
- **312**, cell

## Default (`labels-helpicon--default`)

### As rendered

- **Renewal runs 30 days before expiry.**, button

## Lengthy Explanation (`labels-helpicon--lengthy-explanation`)

### As rendered

- "Archive retention" — plain text (no role)
- **Archive copies are kept for 14 days on the Pro plan and 30 days on Business; the retention change applies to copies made from the next run onward.**, button

## Next To Label (`labels-helpicon--next-to-label`)

### As rendered

- "Portal address" — plain text (no role)
- **Clients open their galleries at this address.**, button
- **Portal address Clients open their galleries at this address.**, edit text

## Own Glyph (`labels-helpicon--own-glyph`)

### As rendered

- "Includes 10,000 downloads a month" — plain text (no role)
- **About this quota**, button

## Test: interactions (`labels-helpicon--test-interactions`)

### As rendered

- **Renewal runs 30 days before expiry.**, button
