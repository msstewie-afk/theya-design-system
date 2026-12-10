# Details: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-details--default`)

### As rendered

- (no name), banner
- **Golden hour**, heading, level 1
- "Published" — plain text (no role)
- "Helios Studio Shot Mar 2026 helios.aether.photo" — plain text (no role)
- **Share**, button
- **Export**, button
- **Photos**, group
- **Views**, group
- **Downloads**, group
- **Storage**, group
- "of 384 GB" — plain text (no role)
- (no name), tab list
- **Overview**, tab, selected
- **Photos**, tab
- **Settings**, tab
- **Overview**, tabpanel
- "Overview content goes here." — plain text (no role)

## Test: interactions (`patterns-app-details--test-interactions`)

### As rendered

- (no name), banner
- **Golden hour**, heading, level 1
- "Published" — plain text (no role)
- "Helios Studio Shot Mar 2026 helios.aether.photo" — plain text (no role)
- **Share**, button
- **Export**, button
- **Photos**, group
- **Views**, group
- **Downloads**, group
- **Storage**, group
- "of 384 GB" — plain text (no role)
- (no name), tab list
- **Overview**, tab
- **Photos**, tab, selected
- **Settings**, tab
- **Photos**, tabpanel
- "Photos content goes here." — plain text (no role)
