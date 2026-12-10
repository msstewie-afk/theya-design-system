# AnimatedIcon: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Busy (`motion-animatedicon--busy`)

### As rendered

- **Refreshing…**, button, dimmed

## Gallery (`motion-animatedicon--gallery`)

### As rendered

- "Check" — plain text (no role)
- **Copy**, button
- "Bell Settings Refresh Trash" — plain text (no role)
- **Eye**, button
- "ArrowRight Download Upload" — plain text (no role)
- **Plus**, button
- **Heart**, button
- **Menu**, button
- **Star**, button

## States (`motion-animatedicon--states`)

### As rendered

- **Copy**, button
- **Menu**, button
- **Hide password**, button
- **Add**, button
- **Like**, button
- **Favourite**, button

## Test: states (`motion-animatedicon--test-states`)

### As rendered

- **Copied**, button
- **Menu**, button, expanded
- **Hide password**, button
- **Add**, button
- **Like**, button
- **Favourite**, button
- **Copied**, polite announcement
