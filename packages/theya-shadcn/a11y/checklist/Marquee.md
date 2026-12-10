# Marquee: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`motion-marquee--default`)

### As rendered

- "Northwind Kestrel Quartz Lumen Babel Meridian Harbor Fieldnote" — plain text (no role)

## Test: interactions (`motion-marquee--test-interactions`)

### As rendered

- "Northwind Kestrel Quartz Lumen Babel Meridian Harbor Fieldnote" — plain text (no role)

## Testimonials (`motion-marquee--testimonials`)

### As rendered

- "“Moved 40 galleries in an afternoon.” “The archive saved our wedding season.” “Support replied in four minutes.” “Proofing is one click now.” “Moved 40 galleries in an afternoon.” “The archive saved our wedding season.” “Support replied in four minutes.” “Proofing is one click now.”" — plain text (no role)
