# CheckboxGroup: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`selection-checkboxgroup--controlled`)

### As rendered

- **Notify me by**, group
- "Notify me by" — plain text (no role)
- **Email**, checkbox
- "Email" — plain text (no role)
- **SMS**, checkbox, checked
- "SMS" — plain text (no role)
- **Push notifications**, checkbox, checked
- "Push notifications" — plain text (no role)
- "value: [push, sms]" — plain text (no role)

## Default (`selection-checkboxgroup--default`)

### As rendered

- **Notify me by**, group
- "Notify me by" — plain text (no role)
- **Email**, checkbox, checked
- "Email" — plain text (no role)
- **SMS**, checkbox
- "SMS" — plain text (no role)
- **Push notifications**, checkbox
- "Push notifications" — plain text (no role)

## Disabled (`selection-checkboxgroup--disabled`)

### As rendered

- **Notify me by**, group
- "Notify me by" — plain text (no role)
- **Email**, checkbox, checked, dimmed
- "Email" — plain text (no role)
- **SMS**, checkbox, dimmed
- "SMS" — plain text (no role)
- **Push notifications**, checkbox, dimmed
- "Push notifications" — plain text (no role)

## Error (`selection-checkboxgroup--error-state`)

### As rendered

- **Notify me by**, group
- "Notify me by" — plain text (no role)
- **Email**, checkbox, invalid
- "Email" — plain text (no role)
- **SMS**, checkbox, invalid
- "SMS" — plain text (no role)
- **Push notifications**, checkbox, invalid
- "Push notifications" — plain text (no role)
- **Choose at least one way to be notified.**, announced at once

## Test: interactions (`selection-checkboxgroup--test-interactions`)

### As rendered

- **Notify me by**, group
- "Notify me by" — plain text (no role)
- **Email**, checkbox
- "Email" — plain text (no role)
- **SMS**, checkbox, checked
- "SMS" — plain text (no role)
- **Push notifications**, checkbox
- "Push notifications" — plain text (no role)
