# NumberField: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Disabled (`text-input-numberfield--disabled`)

### As rendered

- "Quantity" — plain text (no role)
- **Decrease Quantity**, button, dimmed
- **Quantity**, stepper, dimmed
- **Increase Quantity**, button, dimmed

## Invalid (`text-input-numberfield--invalid`)

### As rendered

- "Quantity" — plain text (no role)
- **Decrease Quantity**, button
- **Quantity**, stepper, invalid
- **Increase Quantity**, button
- **Order at least 1.**, announced at once

## Playground (`text-input-numberfield--playground`)

### As rendered

- "Quantity" — plain text (no role)
- **Decrease Quantity**, button
- **Quantity**, stepper
- **Increase Quantity**, button

## Typing commits on blur/Enter (`text-input-numberfield--typing-commits-on-blur`)

### As rendered

- "Replicas (5-50)" — plain text (no role)
- **Decrease Replicas (5-50)**, button
- **Replicas (5-50)**, stepper
- **Increase Replicas (5-50)**, button

## Widths (`text-input-numberfield--widths`)

### As rendered

- "Width sm" — plain text (no role)
- **Decrease Width sm**, button
- **Width sm**, stepper
- **Increase Width sm**, button
- "Width md" — plain text (no role)
- **Decrease Width md**, button
- **Width md**, stepper
- **Increase Width md**, button
- "Width lg" — plain text (no role)
- **Decrease Width lg**, button
- **Width lg**, stepper
- **Increase Width lg**, button
- "Width sm, height sm" — plain text (no role)
- **Decrease Width sm, height sm**, button
- **Width sm, height sm**, stepper
- **Increase Width sm, height sm**, button
- "Squeezed row In a squeezed row" — plain text (no role)
- **Decrease In a squeezed row**, button
- **In a squeezed row**, stepper
- **Increase In a squeezed row**, button

## With Label (`text-input-numberfield--with-label`)

### As rendered

- "Replicas" — plain text (no role)
- **Decrease Replicas**, button
- **Replicas**, stepper
- **Increase Replicas**, button
- "Between 1 and 10." — plain text (no role)

## With min/max (`text-input-numberfield--with-min-max`)

### As rendered

- "Quantity (0-10)" — plain text (no role)
- **Decrease Quantity (0-10)**, button
- **Quantity (0-10)**, stepper
- **Increase Quantity (0-10)**, button
