# File: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Link (`files-file--as-link`)

### As rendered

- **quarterly-report.pdf**, link
- "242 KB" — plain text (no role)

## Card Grid (`files-file--card-grid`)

### As rendered

- **cover.png**, button
- "cover.png 782 KB, Modified today" — plain text (no role)
- **Remove cover.png**, button
- **report.pdf**, button
- "report.pdf 236 KB, Modified 2 days ago" — plain text (no role)
- **Remove report.pdf**, button
- **notes.md**, button
- "notes.md 4 KB, Modified 1 week ago" — plain text (no role)
- **Remove notes.md**, button
- **presets.zip**, button
- "presets.zip 1.2 MB, Modified 1 month ago" — plain text (no role)
- **Remove presets.zip**, button
- **main.ts**, button
- "main.ts 9 KB, Modified 3 days ago" — plain text (no role)
- **Remove main.ts**, button
- **Add file**, button

## Default (`files-file--default`)

### As rendered

- **Add file**, button

## Drop target (`files-file--drop-target`)

### As rendered

- **Add file**, button
- **Add image PNG or JPG, up to 25 MB**, button
- **report.pdf**, button
- "report.pdf 242 KB, Modified today" — plain text (no role)
- **Remove report.pdf**, button
- **archive.zip**, button
- "archive.zip 1.2 MB, Modified 1 month ago" — plain text (no role)
- **Remove archive.zip**, button

## Drop target in a form (`files-file--drop-target-in-form`)

### As rendered

- **Add image PNG or JPG**, button
- **Upload**, button
- "Form carried: nothing" — plain text (no role)

## Empty (`files-file--empty`)

### As rendered

- **Add file**, button

## Format tag (`files-file--format-tag`)

### As rendered

- **cover.png**, button
- "cover.png 801 KB, Modified today" — plain text (no role)
- **Remove cover.png**, button
- "cover.png 801 KB, PNG image, Modified today" — plain text (no role)
- **titelbild.png**, button
- "titelbild.png 801 KB, PNG-Bild, Heute geändert" — plain text (no role)
- **Remove titelbild.png**, button
- "cover.png" — plain text (no role)

## Read-only (`files-file--read-only`)

### As rendered

- "quarterly-report.pdf 242 KB, Modified 2 days ago" — plain text (no role)

## Replace Hint (`files-file--replace-hint`)

### As rendered

- **quarterly-report.pdf**, button
- "quarterly-report.pdf 242 KB" — plain text (no role)
- **Remove quarterly-report.pdf**, button

## Row variant (`files-file--row-variant`)

### As rendered

- **report.pdf**, button
- "report.pdf 236 KB, Modified 2 days ago" — plain text (no role)
- **Remove report.pdf**, button
- **archive.zip**, button
- "archive.zip 1.1 MB, Modified 1 month ago" — plain text (no role)
- **Remove archive.zip**, button

## Variants (`files-file--variants`)

### As rendered

- **report.pdf**, button
- "report.pdf 242 KB" — plain text (no role)
- **Remove report.pdf**, button

## With error (`files-file--with-error`)

### As rendered

- **wedding-raws.zip**, button
- "wedding-raws.zip Exceeds the 2 GB upload limit" — plain text (no role)
- **Remove wedding-raws.zip**, button
- **notes.pages**, button
- "notes.pages File type is not supported" — plain text (no role)
- **Remove notes.pages**, button
- **cover.png**, button
- "cover.png Upload failed" — plain text (no role)
- **Remove cover.png**, button
- **data.csv**, button
- "data.csv 9 KB, Modified today" — plain text (no role)
- **Remove data.csv**, button
