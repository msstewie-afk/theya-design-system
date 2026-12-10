# OptionCard: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`selection-optioncard--controlled`)

### As rendered

- **License type**, radio group
- **Personal**, radio button, checked
- **Commercial**, radio button
- "Selected: personal" — plain text (no role)

## Default (`selection-optioncard--default`)

### As rendered

- **License type**, radio group
- **Personal**, radio button, checked
- **Commercial**, radio button

## Disabled (`selection-optioncard--disabled`)

### As rendered

- **License type**, radio group
- **Personal**, radio button, checked
- **Commercial**, radio button, dimmed

## Multiple choice (`selection-optioncard--multiple-choice`)

### As rendered

- "Anything we should take into account?" — plain text (no role)
- **Anything we should take into account?**, group
- **Diabetes or prediabetes**, checkbox
- **Kidney disease (CKD)**, checkbox
- **Lactose intolerance**, checkbox
- **More protein**, checkbox
- **Less protein**, checkbox
- **None of these**, checkbox

## Studio picker (`selection-optioncard--studio-picker`)

### As rendered

- **Shoot studio**, radio group
- **Helios Studio**, radio button, checked
- **Eos Portraits**, radio button
- **Studio L4**, radio button, dimmed

## Test: alignment (`selection-optioncard--test-alignment`)

### As rendered

- **Conditions**, group
- **More protein**, checkbox
- **A long title that wraps onto a second line in a phone column**, checkbox
- **Plan**, radio group
- **Personal**, radio button, checked
- **Commercial**, radio button

## Test: interactions (`selection-optioncard--test-interactions`)

### As rendered

- **License type**, radio group
- **Personal**, radio button
- **Commercial**, radio button, checked

## Test: multiple (`selection-optioncard--test-multiple`)

### As rendered

- "Anything we should take into account?" — plain text (no role)
- **Anything we should take into account?**, group
- **Diabetes or prediabetes**, checkbox
- **Kidney disease (CKD)**, checkbox
- **Lactose intolerance**, checkbox
- **More protein**, checkbox
- **Less protein**, checkbox
- **None of these**, checkbox

## With group label (`selection-optioncard--with-group-label`)

### As rendered

- **License coverage**, group
- "License coverage" — plain text (no role)
- **License coverage**, radio group
- **Single photo**, radio button, checked
- **Whole album**, radio button
