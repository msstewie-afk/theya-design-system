# TextArea: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Labelled by a heading (`text-input-textarea--bare`)

### As rendered

- **Bio**, heading, level 3
- **Bio**, edit text

## Left label (horizontal) (`text-input-textarea--left-label`)

### As rendered

- "Field label" — plain text (no role)
- **Field label**, edit text

## Playground (`text-input-textarea--playground`)

### As rendered

- "Bio" — plain text (no role)
- **Bio**, edit text
- "Line one Line two" — plain text (no role)

## Read-only (`text-input-textarea--read-only`)

### As rendered

- "Feedback" — plain text (no role)
- **Feedback**, edit text

## Required (`text-input-textarea--required`)

### As rendered

- "Bio" — plain text (no role)
- **Bio**, edit text

## States (from TextField) (`text-input-textarea--states`)

### As rendered

- "Default" — plain text (no role)
- **Default**, edit text
- "Active focus" — plain text (no role)
- **Active focus**, edit text
- "Disabled" — plain text (no role)
- **Disabled**, edit text, dimmed
- "Error" — plain text (no role)
- **Error**, edit text, invalid
- "This field can't be empty. Read-only" — plain text (no role)
- **Read-only**, edit text

## Test: resize (`text-input-textarea--test-resize`)

### As rendered

- "Notes" — plain text (no role)
- **Notes**, edit text
- "Fixed" — plain text (no role)
- **Fixed**, edit text

## Widths (`text-input-textarea--widths`)

### As rendered

- "sm — 60px" — plain text (no role)
- **sm — 60px**, edit text
- "md — 240px" — plain text (no role)
- **md — 240px**, edit text
- "lg — 348px" — plain text (no role)
- **lg — 348px**, edit text
- "xl — 500px" — plain text (no role)
- **xl — 500px**, edit text

## With Description (`text-input-textarea--with-description`)

### As rendered

- "Feedback" — plain text (no role)
- **Feedback**, edit text
- "Max 500 characters." — plain text (no role)

## With error message (`text-input-textarea--with-error`)

### As rendered

- "Feedback" — plain text (no role)
- **Feedback**, edit text, invalid
- "This field can’t be empty." — plain text (no role)
