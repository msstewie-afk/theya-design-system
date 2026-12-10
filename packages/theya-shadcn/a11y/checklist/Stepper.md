# Stepper: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## At start (`navigation-stepper--at-start`)

### As rendered

- **Progress**, list
- **step 1 of 3, current step: Account**, list item
- **step 2 of 3, upcoming: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review**, list item

## Both Directions (`navigation-stepper--both-directions`)

### As rendered

- "Horizontal" — plain text (no role)
- **Progress**, list
- **step 1 of 3, completed: Account**, list item
- **step 2 of 3, current step: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review**, list item
- "Vertical" — plain text (no role)
- **step 1 of 4, completed: Upload photos Originals from the shoot**, list item
- **step 2 of 4, completed: Pick a cover What the client sees first**, list item
- **step 3 of 4, current step: Set access Downloads and print license**, list item
- **step 4 of 4, upcoming: Review and share**, list item

## Complete (`navigation-stepper--complete`)

### As rendered

- **Progress**, list
- **step 1 of 3, completed: Account**, list item
- **step 2 of 3, completed: Plan Pick a tier**, list item
- **step 3 of 3, completed: Review**, list item

## Equal spacing (`navigation-stepper--equal-spacing`)

### As rendered

- **Progress**, list
- **step 1 of 5, current step: Step 1**, list item
- **step 2 of 5, upcoming: Step 2**, list item
- **step 3 of 5, upcoming: Step 3**, list item
- **step 4 of 5, upcoming: Step 4**, list item
- **step 5 of 5, upcoming: Step 5**, list item
- **step 1 of 5, completed: Step 1**, list item
- **step 2 of 5, completed: Step 2**, list item
- **step 3 of 5, current step: Step 3**, list item
- **step 3 of 5, completed: Step 3**, list item
- **step 4 of 5, completed: Step 4**, list item
- **step 5 of 5, current step: Step 5**, list item
- **step 5 of 5, completed: Step 5**, list item

## Go back to a step (`navigation-stepper--go-back-to-a-step`)

### As rendered

- **Progress**, list
- **step 1 of 3, current step: Account**, list item
- **step 2 of 3, upcoming: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review**, list item

## Horizontal (`navigation-stepper--horizontal`)

### As rendered

- **Progress**, list
- **step 1 of 3, completed: Account**, list item
- **step 2 of 3, current step: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review**, list item

## Labels centred below (`navigation-stepper--labels-centred-below`)

### As rendered

- **Progress**, list
- **step 1 of 3, completed: One**, list item
- **step 2 of 3, current step: Two**, list item
- **step 3 of 3, upcoming: Three**, list item

## Nothing done (`navigation-stepper--nothing-done`)

### As rendered

- **Progress**, list
- **step 1 of 3, upcoming: Account**, list item
- **step 2 of 3, upcoming: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review**, list item

## Upright (`navigation-stepper--upright`)

### As rendered

- **Progress**, list
- **step 1 of 3, completed: Account**, list item
- **step 2 of 3, current step: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review**, list item
