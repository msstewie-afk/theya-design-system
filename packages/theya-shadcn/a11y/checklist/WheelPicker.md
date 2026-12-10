# WheelPicker: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`selection-wheelpicker--controlled`)

### As rendered

- **Archive interval**, list box
- **15 minutes**, option
- **30 minutes**, option
- **1 hour**, option
- **2 hours**, option, selected
- **6 hours**, option
- **12 hours**, option
- **Daily**, option
- "Every 2 hours" — plain text (no role)

## Default (`selection-wheelpicker--default`)

### As rendered

- **Archive interval**, list box
- **15 minutes**, option
- **30 minutes**, option
- **1 hour**, option, selected
- **2 hours**, option
- **6 hours**, option
- **12 hours**, option
- **Daily**, option

## Five rows (`selection-wheelpicker--five-rows`)

### As rendered

- **Archive interval**, list box
- **15 minutes**, option
- **30 minutes**, option
- **1 hour**, option, selected
- **2 hours**, option
- **6 hours**, option
- **12 hours**, option
- **Daily**, option

## Test: interactions (`selection-wheelpicker--test-interactions`)

### As rendered

- **Archive interval**, list box
- **15 minutes**, option, selected
- **30 minutes**, option
- **1 hour**, option
- **2 hours**, option
- **6 hours**, option
- **12 hours**, option
- **Daily**, option

## With Label (`selection-wheelpicker--with-label`)

### As rendered

- "Archive interval" — plain text (no role)
- **Archive interval**, list box
- **15 minutes**, option
- **30 minutes**, option
- **1 hour**, option, selected
- **2 hours**, option
- **6 hours**, option
- **12 hours**, option
- **Daily**, option
