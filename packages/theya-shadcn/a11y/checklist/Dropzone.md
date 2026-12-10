# Dropzone: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Accept filter (`files-dropzone--accept-filter`)

### As rendered

- **Upload photos Choose files**, button
- "Upload photos Choose files" — plain text (no role)
- "Drag files here" — plain text (no role)
- "or" — plain text (no role)
- "JPG or TIFF only" — plain text (no role)

## Disabled (`files-dropzone--disabled`)

### As rendered

- **Upload file Choose files**, button, dimmed
- "Upload file Choose files" — plain text (no role)
- "Drag files here" — plain text (no role)
- "or" — plain text (no role)
- "JPG, PNG, GIF, WEBP up to 125 MB" — plain text (no role)

## Empty (`files-dropzone--empty`)

### As rendered

- **Upload file Choose files**, button
- "Upload file Choose files" — plain text (no role)
- "Drag files here" — plain text (no role)
- "or" — plain text (no role)
- "JPG, PNG, GIF, WEBP up to 125 MB" — plain text (no role)

## Loading (`files-dropzone--loading`)

### As rendered

- **Upload resume Choose files**, button, dimmed
- "Upload resume Choose files" — plain text (no role)
- "Uploading…" — plain text (no role)

## Playground (`files-dropzone--playground`)

### As rendered

- **Upload photos Choose files**, button
- "Upload photos Choose files" — plain text (no role)
- "Drag files here" — plain text (no role)
- "or" — plain text (no role)
- "JPG, TIFF, RAW up to 125 MB" — plain text (no role)
- **Staged files**, list
- (no name), list item
- "GOLDEN_0907.tif 46 MB" — plain text (no role)
- **Remove GOLDEN_0907.tif**, button
- "DAWN_0412.jpg 1 B" — plain text (no role)
- **Remove DAWN_0412.jpg**, button

## Success (`files-dropzone--success`)

### As rendered

- **Upload resume Choose files**, button
- "Upload resume Choose files" — plain text (no role)
- "Alex Smith-Product Designer.pdf" — plain text (no role)
- "Uploaded on 05/25/26" — plain text (no role)

## Upload flow (`files-dropzone--upload-flow`)

### As rendered

- **Upload photos Choose files**, button
- "Upload photos Choose files" — plain text (no role)
- "DAWN_0412.jpg" — plain text (no role)
- "Uploaded on just now" — plain text (no role)
- "JPG or TIFF up to 125 MB" — plain text (no role)
- **DAWN_0412.jpg**, polite announcement

## With error (`files-dropzone--with-error`)

### As rendered

- **Upload file Choose files**, button
- "Upload file Choose files" — plain text (no role)
- "File is uploaded with error" — plain text (no role)
- "or" — plain text (no role)
- **JPG, PNG, GIF, WEBP only, up to 125 MB**, announced at once
