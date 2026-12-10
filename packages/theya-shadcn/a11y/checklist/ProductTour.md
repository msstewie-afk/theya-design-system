# ProductTour: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-producttour--default`)

### As rendered

- "Galleries Search galleries, clients and the archive" — plain text (no role)
- **Notifications**, button
- **New gallery**, button
- "Golden hour Updated 2 days ago Blue hour Updated 2 days ago First light Updated 2 days ago" — plain text (no role)
- **Start tour**, button

## On a step (`overlays-producttour--on-step`)

### As rendered

- "Galleries Search galleries, clients and the archive" — plain text (no role)
- **Notifications**, button
- **New gallery**, button
- "Golden hour Updated 2 days ago Blue hour Updated 2 days ago First light Updated 2 days ago" — plain text (no role)
- **Start tour**, button
- **Create a gallery**, dialog
- "3 of 5" — plain text (no role)
- **Create a gallery**, heading, level 2
- "Start from a template or an empty gallery." — plain text (no role)
- **Close tour**, button
- **Skip tour**, button
- **Back**, button
- **Next**, button

## Short (`overlays-producttour--short`)

### As rendered

- "Galleries Search galleries, clients and the archive" — plain text (no role)
- **Notifications**, button
- **New gallery**, button
- "Golden hour Updated 2 days ago Blue hour Updated 2 days ago First light Updated 2 days ago" — plain text (no role)
- **Start tour**, button

## Test: interactions (`overlays-producttour--test-interactions`)

### As rendered

- "Galleries Search galleries, clients and the archive" — plain text (no role)
- **Notifications**, button
- **New gallery**, button
- "Golden hour Updated 2 days ago Blue hour Updated 2 days ago First light Updated 2 days ago" — plain text (no role)
- **Start tour**, button
- "Completed" — plain text (no role)
