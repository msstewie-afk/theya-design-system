# ExpandingPanels: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`motion-expandingpanels--default`)

### As rendered

- **Reading list**, heading, level 3
- **Reading list**, button, expanded
- **Reading list**, region
- "Long reads you saved for the weekend, newest first." — plain text (no role)
- **Open the folder**, link
- **Design inspiration**, heading, level 3
- **Design inspiration**, button
- **Research**, heading, level 3
- **Research**, button
- **Recipes**, heading, level 3
- **Recipes**, button

## Test: interactions (`motion-expandingpanels--test-interactions`)

### As rendered

- **Reading list**, heading, level 3
- **Reading list**, button
- **Design inspiration**, heading, level 3
- **Design inspiration**, button
- **Research**, heading, level 3
- **Research**, button, expanded
- **Research**, region
- **Recipes**, heading, level 3
- **Recipes**, button
