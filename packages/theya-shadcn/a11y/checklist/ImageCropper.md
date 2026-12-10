# ImageCropper: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Avatar (`files-imagecropper--avatar`)

### As rendered

- **Crop profile photo**, group
- **Zoom out**, button, dimmed
- **Zoom**, slider
- **Zoom in**, button
- **Rotate 90 degrees**, button

## Bare (`files-imagecropper--bare`)

### As rendered

- **Crop image**, group

## Cover (`files-imagecropper--cover`)

### As rendered

- **Crop cover image**, group
- **Zoom out**, button, dimmed
- **Zoom**, slider
- **Zoom in**, button
- **Rotate 90 degrees**, button

## Export flow (`files-imagecropper--export-flow`)

### As rendered

- **Crop profile photo**, group
- **Zoom out**, button
- **Zoom**, slider
- **Zoom in**, button
- **Rotate 90 degrees**, button
- **Save photo**, button
- "682×682 at 159,34 · 110% · 90°" — plain text (no role)
- **Cropped profile photo**, image

## Product (`files-imagecropper--product`)

### As rendered

- **Crop product photo**, group
- **Zoom out**, button, dimmed
- **Zoom**, slider
- **Zoom in**, button
- **Rotate 90 degrees**, button
