# ToneIcon: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Color Tones (`labels-toneicon--color-tones`)

### As rendered

- (no name), list
- **Update available**, list item
- **Export succeeded**, list item
- **Storage almost full**, list item
- **Upload failed**, list item
- **New notification**, list item
- **Upgraded to Pro**, list item

## Default (`labels-toneicon--default`)

### As rendered

- "Export succeeded" — plain text (no role)

## Icon Forms (`labels-toneicon--icon-forms`)

### As rendered

- (nothing announced)

## Own Glyph (`labels-toneicon--own-glyph`)

### As rendered

- "Launch scheduled" — plain text (no role)

## Sizes (`labels-toneicon--sizes`)

### As rendered

- (nothing announced)
