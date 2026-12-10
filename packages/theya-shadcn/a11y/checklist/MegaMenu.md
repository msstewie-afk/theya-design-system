# MegaMenu: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-navigation-megamenu--default`)

### As rendered

- (no name), banner
- "Aether" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Products (current section)**, button
- **Solutions**, button
- **Resources**, button
- **Pricing**, link
- **Contact sales**, link

## Narrow (`patterns-navigation-megamenu--narrow`)

### As rendered

- **Menu**, dialog
- **Menu**, heading, level 2
- **Main**, navigation
- **Products (current section)**, heading, level 3
- **Products (current section)**, button
- **Solutions**, heading, level 3
- **Solutions**, button, expanded
- **All solutions**, link
- **By need**, heading, level 4
- **By need**, list
- (no name), list item
- **Wedding photographers**, link
- **Portrait studios**, link
- **Agencies**, link
- **Works with**, heading, level 4
- **Works with**, list
- **Lightroom**, link
- **Capture One**, link
- **Photoshop**, link
- **Resources**, heading, level 3
- **Resources**, button
- **Pricing**, link
- **Contact sales**, link
- **Close**, button

## Narrow Current Link (`patterns-navigation-megamenu--narrow-current-link`)

### As rendered

- **Menu**, dialog
- **Menu**, heading, level 2
- **Main**, navigation
- **Products**, heading, level 3
- **Products**, button
- **Solutions**, heading, level 3
- **Solutions**, button
- **Resources**, heading, level 3
- **Resources**, button
- **Pricing**, link
- **Contact sales**, link
- **Close**, button

## Test: interactions (`patterns-navigation-megamenu--test-interactions`)

### As rendered

- (no name), banner
- "Aether" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Products (current section)**, button
- **Solutions**, button
- **Resources**, button
- **Pricing**, link
- **Contact sales**, link
