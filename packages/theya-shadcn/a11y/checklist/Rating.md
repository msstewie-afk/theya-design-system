# Rating: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Clearable (`selection-rating--clearable`)

### As rendered

- **Clearable rating**, radio group
- **1 of 5**, radio button
- **2 of 5**, radio button
- **3 of 5**, radio button
- **4 of 5**, radio button
- **5 of 5**, radio button

## Controlled (`selection-rating--controlled`)

### As rendered

- **Оцените поддержку**, radio group
- **1 из 5**, radio button
- **2 из 5**, radio button
- **3 из 5**, radio button
- **4 из 5**, radio button
- **5 из 5**, radio button
- "Без оценки" — plain text (no role)

## Default (`selection-rating--default`)

### As rendered

- **Rate this host**, radio group
- **1 of 5**, radio button
- **2 of 5**, radio button
- **3 of 5**, radio button, checked
- **4 of 5**, radio button
- **5 of 5**, radio button

## Disabled (`selection-rating--disabled`)

### As rendered

- **Disabled rating**, radio group
- **1 of 5**, radio button, dimmed
- **2 of 5**, radio button, dimmed
- **3 of 5**, radio button, dimmed
- **4 of 5**, radio button, checked, dimmed
- **5 of 5**, radio button, dimmed

## Read-only (`selection-rating--read-only`)

### As rendered

- (nothing announced)

## Sizes (`selection-rating--sizes`)

### As rendered

- **Small rating**, radio group
- **1 of 5**, radio button
- **2 of 5**, radio button
- **3 of 5**, radio button
- **4 of 5**, radio button, checked
- **5 of 5**, radio button
- **Medium rating**, radio group

## Test: interactions (`selection-rating--test-interactions`)

### As rendered

- **Rate this host**, radio group
- **1 of 5**, radio button
- **2 of 5**, radio button
- **3 of 5**, radio button
- **4 of 5**, radio button, checked
- **5 of 5**, radio button

## With Label (`selection-rating--with-label`)

### As rendered

- "Rate this host" — plain text (no role)
- **Rate this host**, radio group
- **1 of 5**, radio button
- **2 of 5**, radio button
- **3 of 5**, radio button
- **4 of 5**, radio button
- **5 of 5**, radio button
