# Toaster: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Accented (`status-feedback-toaster--accented`)

### As rendered

- **Show accented toast**, button

## All kinds (Figma spec) (`status-feedback-toaster--all-kinds`)

### As rendered

- **Progress**, button
- **Error**, button
- **Success**, button
- **Warning**, button
- **Info**, button
- **Accented**, button

## Dark (`status-feedback-toaster--dark`)

### As rendered

- **Success**, button
- **Error**, button
- **Warning**, button
- **Undo**, button

## Done (`status-feedback-toaster--done`)

### As rendered

- **Issue license**, button

## Failed try again (`status-feedback-toaster--failed-try-again`)

### As rendered

- **Reissue (will fail)**, button

## Focus pauses the timer (`status-feedback-toaster--focus-pauses-timer`)

### As rendered

- **Archive gallery**, button

## Pending to result (`status-feedback-toaster--pending-to-result`)

### As rendered

- **Export gallery**, button

## Playground (`status-feedback-toaster--playground`)

### As rendered

- **Show toast**, button
- **Show success**, button
- **Show warning**, button
- **Show error**, button
- **Show info**, button
- **Show accented**, button

## Progress then confirm (`status-feedback-toaster--progress-then-confirm`)

### As rendered

- **Apply config (test mode)**, button

## Reversible (`status-feedback-toaster--reversible`)

### As rendered

- **Delete gallery**, button

## Sticky failure (`status-feedback-toaster--sticky-failure`)

### As rendered

- **Show persistent error**, button
- **Show transient error**, button
- **Show closeable warning**, button
- **Show closeable success**, button

## Upload Percent (`status-feedback-toaster--upload-percent`)

### As rendered

- **Export photos (progress)**, button
