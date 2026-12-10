# ToggleGroup: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Ghost (`actions-togglegroup--ghost`)

### As rendered

- **Text style**, toolbar
- **Bold**, button
- **Italic**, button
- **Underline**, button

## Outline (`actions-togglegroup--outline`)

### As rendered

- **Text alignment**, radio group
- **Align left**, radio button
- **Align center**, radio button, checked
- **Align right**, radio button

## Text (`actions-togglegroup--text`)

### As rendered

- **Calendar view**, radio group
- **Day**, radio button, checked
- **Week**, radio button
- **Month**, radio button

## Tonal (`actions-togglegroup--tonal`)

### As rendered

- **Text style**, toolbar
- **Bold**, button
- **Italic**, button, pressed
- **Underline**, button
