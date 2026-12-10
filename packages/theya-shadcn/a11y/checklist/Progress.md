# Progress: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`status-feedback-progress--default`)

### As rendered

- **Upload progress**, progress bar

## Fill Levels (`status-feedback-progress--fill-levels`)

### As rendered

- "Restore 0%" — plain text (no role)
- **Restore 0%**, progress bar
- "Restore 25%" — plain text (no role)
- **Restore 25%**, progress bar
- "Restore 62%" — plain text (no role)
- **Restore 62%**, progress bar
- "Restore 100%" — plain text (no role)
- **Restore 100%**, progress bar

## Indeterminate (`status-feedback-progress--indeterminate`)

### As rendered

- "Exporting Moonrise over Othrys…" — plain text (no role)
- **Exporting Moonrise over Othrys…**, progress bar

## Named Bar (`status-feedback-progress--named-bar`)

### As rendered

- "Uploading Golden hour 8.2 / 12.4 GB" — plain text (no role)
- **Uploading Golden hour**, progress bar

## Out Of Range Input (`status-feedback-progress--out-of-range-input`)

### As rendered

- "value={-20} → 0%" — plain text (no role)
- **Clamped low**, progress bar
- "value={140} → 100%" — plain text (no role)
- **Clamped high**, progress bar

## Segments (`status-feedback-progress--segments`)

### As rendered

- "Import: stage 1 of 5" — plain text (no role)
- **Next stage**, button

## Storage Used (`status-feedback-progress--storage-used`)

### As rendered

- "Storage used 288 / 384 GB" — plain text (no role)
- **Storage used**, progress bar

## Updating (`status-feedback-progress--updating`)

### As rendered

- "Exporting 0%" — plain text (no role)
- **Exporting**, progress bar
- **Start export**, button
