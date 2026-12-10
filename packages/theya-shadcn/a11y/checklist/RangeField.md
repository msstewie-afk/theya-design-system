# RangeField: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`selection-rangefield--controlled`)

### As rendered

- **Response time, ms**, group
- "Response time, ms Any" — plain text (no role)
- **Response time, ms minimum**, slider
- **Response time, ms maximum**, slider
- "From" — plain text (no role)
- **Decrease**, button, dimmed
- **From**, stepper
- **Increase**, button
- "To" — plain text (no role)
- **Decrease**, button
- **To**, stepper
- **Increase**, button, dimmed
- **Reset**, button

## Default (`selection-rangefield--default`)

### As rendered

- **Storage, GB**, group
- "Storage, GB Any" — plain text (no role)
- **Storage, GB minimum**, slider
- **Storage, GB maximum**, slider
- "From" — plain text (no role)
- **Decrease**, button, dimmed
- **From**, stepper
- **Increase**, button
- "To" — plain text (no role)
- **Decrease**, button
- **To**, stepper
- **Increase**, button, dimmed

## Disabled (`selection-rangefield--disabled`)

### As rendered

- **Storage, GB**, group
- "Storage, GB 50 – 300" — plain text (no role)
- **Storage, GB minimum**, slider, dimmed
- **Storage, GB maximum**, slider, dimmed
- "From" — plain text (no role)
- **Decrease**, button, dimmed
- **From**, stepper, dimmed
- **Increase**, button, dimmed
- "To" — plain text (no role)
- **To**, stepper, dimmed

## Min Distance (`selection-rangefield--min-distance`)

### As rendered

- **Storage, GB**, group
- "Storage, GB 150 – 200" — plain text (no role)
- **Storage, GB minimum**, slider
- **Storage, GB maximum**, slider
- "From" — plain text (no role)
- **Decrease**, button
- **From**, stepper
- **Increase**, button, dimmed
- "To" — plain text (no role)
- **Decrease**, button, dimmed
- **To**, stepper
- **Increase**, button

## Price Filter (`selection-rangefield--price-filter`)

### As rendered

- **Price per month**, group
- "Price per month €3 – €3" — plain text (no role)
- **Price per month minimum**, slider
- **Price per month maximum**, slider
- "From" — plain text (no role)
- **Decrease**, button
- **From**, stepper
- **Increase**, button, dimmed
- "To" — plain text (no role)
- **Decrease**, button, dimmed
- **To**, stepper
- **Increase**, button
- "Filter applied 5 times · last: €3–€3" — plain text (no role)

## Small (`selection-rangefield--small`)

### As rendered

- **Price per month**, group
- "Price per month Any" — plain text (no role)
- **Price per month minimum**, slider
- **Price per month maximum**, slider
- "From" — plain text (no role)
- **Decrease**, button, dimmed
- **From**, stepper
- **Increase**, button
- "To" — plain text (no role)
- **Decrease**, button
- **To**, stepper
- **Increase**, button, dimmed
