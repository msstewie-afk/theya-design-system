# Resizable: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`layout-resizable--default`)

### As rendered

- "Galleries" — plain text (no role)
- "Golden hour" — plain text (no role)
- "Blue hour" — plain text (no role)
- **Resize galleries list**, separator
- "Overview" — plain text (no role)
- "Helios Studio · 1,284 photos" — plain text (no role)

## Disabled (`layout-resizable--disabled`)

### As rendered

- "Sidebar" — plain text (no role)
- "Layout is locked." — plain text (no role)
- **Resize sidebar**, separator
- "Main" — plain text (no role)
- "Resizing is disabled for this group." — plain text (no role)

## Side By Side (`layout-resizable--side-by-side`)

### As rendered

- "Navigation" — plain text (no role)
- "Browse the albums of Selene Weddings." — plain text (no role)
- **Resize navigation**, separator
- "Preview" — plain text (no role)
- "GOLDEN_0907.tif" — plain text (no role)

## Stacked (`layout-resizable--stacked`)

### As rendered

- "Export" — plain text (no role)
- "Export #482 finished 6 minutes ago." — plain text (no role)
- **Resize logs**, separator
- "export #482 · Selene Weddings" — plain text (no role)
- "generating previews…" — plain text (no role)

## Test: interactions (`layout-resizable--test-interactions`)

### As rendered

- "Galleries" — plain text (no role)
- "Golden hour" — plain text (no role)
- "Blue hour" — plain text (no role)
- **Resize galleries list**, separator
- "Overview" — plain text (no role)
- "Helios Studio · 1,284 photos" — plain text (no role)

## Three Areas (`layout-resizable--three-areas`)

### As rendered

- "Navigation" — plain text (no role)
- **Resize navigation**, separator
- "Content" — plain text (no role)
- **Resize inspector**, separator
- "Inspector" — plain text (no role)
