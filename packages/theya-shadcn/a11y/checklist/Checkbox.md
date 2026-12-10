# Checkbox: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## No label (`selection-checkbox--bare`)

### As rendered

- **Accept terms and conditions**, checkbox

## Controlled: parent/child indeterminate (`selection-checkbox--controlled-indeterminate`)

### As rendered

- **Select all**, checkbox
- "Select all" — plain text (no role)
- **Apples**, checkbox
- "Apples" — plain text (no role)
- **Bananas**, checkbox
- "Bananas" — plain text (no role)
- **Cherries**, checkbox
- "Cherries" — plain text (no role)

## Disabled (`selection-checkbox--disabled`)

### As rendered

- **Disabled unchecked**, checkbox, dimmed
- "Disabled unchecked" — plain text (no role)
- **Disabled checked**, checkbox, checked, dimmed
- "Disabled checked" — plain text (no role)
- **Disabled indeterminate**, checkbox, mixed, dimmed
- "Disabled indeterminate" — plain text (no role)

## Error (`selection-checkbox--error-state`)

### As rendered

- **Unchecked**, checkbox, invalid
- "Unchecked Required." — plain text (no role)
- **Checked**, checkbox, checked, invalid
- "Checked Required." — plain text (no role)
- **Indeterminate**, checkbox, mixed, invalid
- "Indeterminate Select all or none." — plain text (no role)
- **You must accept the terms**, checkbox, invalid
- "You must accept the terms This field is required to continue." — plain text (no role)

## Playground (`selection-checkbox--playground`)

### As rendered

- **Accept terms and conditions**, checkbox
- "Accept terms and conditions" — plain text (no role)

## Sizes (`selection-checkbox--sizes`)

### As rendered

- **Small (16px)**, checkbox, checked
- "Small (16px)" — plain text (no role)
- **Medium (20px, default)**, checkbox, checked
- "Medium (20px, default)" — plain text (no role)

## States (`selection-checkbox--states`)

### As rendered

- **Unchecked**, checkbox
- "Unchecked" — plain text (no role)
- **Checked**, checkbox, checked
- "Checked" — plain text (no role)
- **Indeterminate**, checkbox, mixed
- "Indeterminate" — plain text (no role)

## With Description (`selection-checkbox--with-description`)

### As rendered

- **Email notifications**, checkbox
- "Email notifications Get notified when someone comments on your post." — plain text (no role)
