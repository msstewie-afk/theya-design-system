# UploadPanel: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`files-uploadpanel--default`)

### As rendered

- **Uploads**, region
- "Uploading 3 files" — plain text (no role)
- "45% · 7 seconds left" — plain text (no role)
- **Pause all**, button
- **Cancel all**, button
- **Show files**, button
- **Uploading 3 files**, progress bar

## Expanded (`files-uploadpanel--expanded`)

### As rendered

- **Uploads**, region
- "Uploading 4 files" — plain text (no role)
- "53% · 7 seconds left · 1 failed" — plain text (no role)
- **Pause all**, button
- **Cancel all**, button
- **Hide files**, button, expanded
- (no name), list
- (no name), list item
- "Nature.mp4 66% · 4 seconds left" — plain text (no role)
- **Pause Nature.mp4**, button
- **Cancel Nature.mp4**, button
- **Nature.mp4**, progress bar
- "Intro movie.mp4 Paused · 30%" — plain text (no role)
- **Resume Intro movie.mp4**, button
- **Cancel Intro movie.mp4**, button
- **Intro movie.mp4**, progress bar
- "Intro asset video.mp4 Connection lost" — plain text (no role)
- **Retry Intro asset video.mp4**, button
- **Cancel Intro asset video.mp4**, button
- **Poster.png 2.3 MB · Completed**, list item

## Finished (`files-uploadpanel--finished`)

### As rendered

- **Uploads**, region
- "Uploaded 3 files" — plain text (no role)
- **Show files**, button
- **Close**, button

## Live (`files-uploadpanel--live`)

### As rendered

- **Upload 3 files**, button
