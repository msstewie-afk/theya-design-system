# SwatchPicker: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`selection-swatchpicker--default`)

### As rendered

- "Color: Navy" — plain text (no role)
- **Midnight**, radio button
- **Navy**, radio button, checked
- **Sage**, radio button
- **Sand**, radio button
- **Off-white**, radio button
- **Rust, out of stock**, radio button

## Disabled (`selection-swatchpicker--disabled`)

### As rendered

- "Color: Navy" — plain text (no role)
- **Midnight**, radio button, dimmed
- **Navy**, radio button, checked, dimmed
- **Sage**, radio button, dimmed
- **Sand**, radio button, dimmed
- **Off-white**, radio button, dimmed
- **Rust, out of stock**, radio button, dimmed

## Label color (`selection-swatchpicker--label-color`)

### As rendered

- **Label color**, radio group
- **Gray**, radio button
- **Red**, radio button
- **Orange**, radio button
- **Yellow**, radio button
- **Green**, radio button
- **Teal**, radio button
- **Blue**, radio button, checked
- **Purple**, radio button
- **Pink**, radio button

## Materials (`selection-swatchpicker--materials`)

### As rendered

- "Finish: Natural oak" — plain text (no role)
- **Natural oak**, radio button, checked
- **Walnut**, radio button
- **Grey linen**, radio button
- **Black / white**, radio button

## Multiple (`selection-swatchpicker--multiple`)

### As rendered

- "Color: Sage, Sand" — plain text (no role)
- **Midnight**, button
- **Navy**, button
- **Sage**, button, pressed
- **Sand**, button, pressed
- **Off-white**, button
- **Rust, out of stock**, button

## Sizes (`selection-swatchpicker--sizes`)

### As rendered

- "Small: Navy" — plain text (no role)
- **Midnight**, radio button
- **Navy**, radio button, checked
- **Sage**, radio button
- **Sand**, radio button
- **Off-white**, radio button
- **Rust, out of stock**, radio button
- "Medium: Navy" — plain text (no role)
- "Large: Navy" — plain text (no role)

## Test: interactions (`selection-swatchpicker--test-interactions`)

### As rendered

- "Color: Rust" — plain text (no role)
- **Midnight**, radio button
- **Navy**, radio button
- **Sage**, radio button
- **Sand**, radio button
- **Off-white**, radio button
- **Rust, out of stock**, radio button, checked

## With max (`selection-swatchpicker--with-max`)

### As rendered

- **Available colors**, radio group
- **Gray**, radio button, checked
- **Red**, radio button
- **Orange**, radio button
- **Yellow**, radio button
- **Green**, radio button
- "+4 more" — plain text (no role)
