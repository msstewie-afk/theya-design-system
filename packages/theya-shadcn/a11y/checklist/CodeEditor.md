# CodeEditor: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`code-codeeditor--controlled`)

### As rendered

- **Script**, edit text
- "18 characters" — plain text (no role)

## File Name Bar (`code-codeeditor--file-name-bar`)

### As rendered

- "config.json json" — plain text (no role)
- **Clear**, button
- **Copy code**, button
- **Config editor**, edit text

## Inverse (`code-codeeditor--inverse`)

### As rendered

- "config.json json" — plain text (no role)
- **Copy code**, button
- **Config editor (inverse)**, edit text

## Languages (`code-codeeditor--languages`)

### As rendered

- "styles.css css" — plain text (no role)
- **CSS example**, edit text
- "export.sh bash" — plain text (no role)
- **Bash example**, edit text

## No Highlighting (`code-codeeditor--no-highlighting`)

### As rendered

- **Notes**, edit text

## Read Only (`code-codeeditor--read-only`)

### As rendered

- "block.html html" — plain text (no role)
- **Copy code**, button
- **Generated config (read only)**, edit text
