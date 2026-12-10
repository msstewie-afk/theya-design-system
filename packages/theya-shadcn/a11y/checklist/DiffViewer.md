# DiffViewer: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`code-diffviewer--controlled`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Diff view**, radio group
- **Unified**, radio button
- **Split**, radio button, checked
- **Changes in presets/web-2048.yml**, region
- "1 preset: 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 name: web-2048 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 format: jpg 8 format: jpg 6 long_edge: 2048 9 long_edge: 2048 7 10" — plain text (no role)
- **Show 5 unchanged lines**, button
- "13 keep_copyright: true 16 keep_copyright: true 14 keep_location: false 17 keep_location: false 15 keep_camera: true 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 watermark: 21 watermark: 18 image: selene-mark.png 22 image: selene-mark.png 19 opacity: 0.4 23 opacity: 0.4 20 24 21 naming: \"{album}_{sequence}\" 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 folder: exports/web 27 folder: exports/web" — plain text (no role)

## Default (`code-diffviewer--default`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Changes in presets/web-2048.yml**, region
- "1 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 8 format: jpg 6 9 long_edge: 2048 7 10" — plain text (no role)
- **Show 5 unchanged lines**, button
- "13 16 keep_copyright: true 14 17 keep_location: false 15 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 21 watermark: 18 22 image: selene-mark.png 19 23 opacity: 0.4 20 24 21 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 27 folder: exports/web" — plain text (no role)

## Full file (`code-diffviewer--full-file`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Changes in presets/web-2048.yml**, region
- "1 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 8 format: jpg 6 9 long_edge: 2048 7 10 8 11 color: 9 12 profile: sRGB 10 13 embed_profile: true 11 14 12 15 metadata: 13 16 keep_copyright: true 14 17 keep_location: false 15 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 21 watermark: 18 22 image: selene-mark.png 19 23 opacity: 0.4 20 24 21 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 27 folder: exports/web" — plain text (no role)

## Long lines, capped height (`code-diffviewer--long-lines-and-height`)

### As rendered

- ".env +3 −2 (3 lines added, 2 removed)" — plain text (no role)
- **Changes in .env**, region
- "1 1 AETHER_PORTAL=https://selene-weddings.aether.photo 2 Removed: AETHER_WEBHOOK_URL=https://hooks.example.com/aether?events=gallery.published,gallery.downloaded&studio=selene-weddings&timeout=" — plain text (no role)
- "10" — plain text (no role)
- "3 Removed: PREVIEW_TTL=" — plain text (no role)
- "300" — plain text (no role)
- "2 Added: AETHER_WEBHOOK_URL=https://hooks.example.com/aether?events=gallery.published,gallery.downloaded" — plain text (no role)
- ",order.paid" — plain text (no role)
- "&studio=selene-weddings&timeout=" — plain text (no role)
- "5" — plain text (no role)
- "3 Added: PREVIEW_TTL=" — plain text (no role)
- "600" — plain text (no role)
- "4 Added: EXPORT_QUEUE=priority" — plain text (no role)

## No changes (`code-diffviewer--no-changes`)

### As rendered

- "presets/web-2048.yml yaml" — plain text (no role)
- **Changes in presets/web-2048.yml**, region
- "No changes" — plain text (no role)

## Plain Text (`code-diffviewer--plain-text`)

### As rendered

- "+3 −3 (3 lines added, 3 removed)" — plain text (no role)
- **Archive policy changes**, region
- "Removed: Originals are archived to Mnemosyne every night at" — plain text (no role)
- "02" — plain text (no role)
- ":00. Removed: Each archive snapshot is kept for" — plain text (no role)
- "7" — plain text (no role)
- "days. Removed: Restores can be" — plain text (no role)
- "requested" — plain text (no role)
- "through" — plain text (no role)
- "support" — plain text (no role)
- ". Added: Originals are archived to Mnemosyne every night at" — plain text (no role)
- "03" — plain text (no role)
- ":00" — plain text (no role)
- "studio time" — plain text (no role)
- ". Added: Each archive snapshot is kept for" — plain text (no role)
- "30" — plain text (no role)
- "days. Added: Restores can be" — plain text (no role)
- "started" — plain text (no role)
- "from" — plain text (no role)
- "the dashboard" — plain text (no role)
- "." — plain text (no role)

## Renamed (`code-diffviewer--renamed`)

### As rendered

- "presets/default.yml renamed to presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Changes in presets/web-2048.yml**, region
- "1 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 8 format: jpg 6 9 long_edge: 2048 7 10" — plain text (no role)
- **Show 5 unchanged lines**, button
- "13 16 keep_copyright: true 14 17 keep_location: false 15 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 21 watermark: 18 22 image: selene-mark.png 19 23 opacity: 0.4 20 24 21 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 27 folder: exports/web" — plain text (no role)

## Split (`code-diffviewer--split`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Changes in presets/web-2048.yml**, region
- "1 preset: 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 name: web-2048 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 format: jpg 8 format: jpg 6 long_edge: 2048 9 long_edge: 2048 7 10" — plain text (no role)
- **Show 5 unchanged lines**, button
- "13 keep_copyright: true 16 keep_copyright: true 14 keep_location: false 17 keep_location: false 15 keep_camera: true 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 watermark: 21 watermark: 18 image: selene-mark.png 22 image: selene-mark.png 19 opacity: 0.4 23 opacity: 0.4 20 24 21 naming: \"{album}_{sequence}\" 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 folder: exports/web 27 folder: exports/web" — plain text (no role)

## Test: interactions (`code-diffviewer--test-interactions`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Changes in presets/web-2048.yml**, region
- "1 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 8 format: jpg 6 9 long_edge: 2048 7 10 8 11 color: 9 12 profile: sRGB 10 13 embed_profile: true 11 14 12 15 metadata: 13 16 keep_copyright: true 14 17 keep_location: false 15 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 21 watermark: 18 22 image: selene-mark.png 19 23 opacity: 0.4 20 24 21 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 27 folder: exports/web" — plain text (no role)

## With actions (`code-diffviewer--with-actions`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Apply changes**, button
- **Changes in presets/web-2048.yml**, region
- "1 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 8 format: jpg 6 9 long_edge: 2048 7 10" — plain text (no role)
- **Show 5 unchanged lines**, button
- "13 16 keep_copyright: true 14 17 keep_location: false 15 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 21 watermark: 18 22 image: selene-mark.png 19 23 opacity: 0.4 20 24 21 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 27 folder: exports/web" — plain text (no role)

## With view toggle (`code-diffviewer--with-view-toggle`)

### As rendered

- "presets/web-2048.yml yaml +6 −2 (6 lines added, 2 removed)" — plain text (no role)
- **Diff view**, radio group
- **Unified**, radio button
- **Split**, radio button, checked
- **Changes in presets/web-2048.yml**, region
- "1 preset: 1 preset: 2 Removed: quality:" — plain text (no role)
- "82" — plain text (no role)
- "2 Added: quality:" — plain text (no role)
- "90" — plain text (no role)
- "3 name: web-2048 3 name: web-2048 4 4 5 Added: max_file_size: 4MB 6 Added: progressive: true 7 Added: 5 format: jpg 8 format: jpg 6 long_edge: 2048 9 long_edge: 2048 7 10" — plain text (no role)
- **Show 5 unchanged lines**, button
- "13 keep_copyright: true 16 keep_copyright: true 14 keep_location: false 17 keep_location: false 15 keep_camera: true 18 keep_camera: true 19 Added: keep_keywords: true 16 20 17 watermark: 21 watermark: 18 image: selene-mark.png 22 image: selene-mark.png 19 opacity: 0.4 23 opacity: 0.4 20 24 21 naming: \"{album}_{sequence}\" 25 naming: \"{album}_{sequence}\" 22 Removed: notify_client:" — plain text (no role)
- "false" — plain text (no role)
- "26 Added: notify_client:" — plain text (no role)
- "true" — plain text (no role)
- "23 folder: exports/web 27 folder: exports/web" — plain text (no role)
