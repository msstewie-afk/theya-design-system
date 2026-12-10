# Password: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Playground (`text-input-password--playground`)

### As rendered

- "Password" — plain text (no role)
- **Password**, edit text
- "hunter2" — plain text (no role)
- **Show password**, button

## States (`text-input-password--states`)

### As rendered

- "Default" — plain text (no role)
- **Default**, edit text
- **Show password**, button
- "Error" — plain text (no role)
- **Error**, edit text, invalid
- "Password is too short. Disabled" — plain text (no role)
- **Disabled**, edit text, dimmed
- **Show password**, button, dimmed

## Strength meter (`text-input-password--strength-meter`)

### As rendered

- "Password" — plain text (no role)
- **Password**, edit text
- "abcDE12!" — plain text (no role)
- **Show password**, button
- **Password strength**, progress bar
- "Password strength: Strong" — plain text (no role)
- (no name), list
- **8+ characters , met**, list item
- **Uppercase letter , met**, list item
- **Lowercase letter , met**, list item
- **Number , met**, list item
- **Symbol , met**, list item

## With Description (`text-input-password--with-description`)

### As rendered

- "New password" — plain text (no role)
- **New password**, edit text
- **Show password**, button
- "Must be at least 8 characters." — plain text (no role)

## With error message (`text-input-password--with-error`)

### As rendered

- "Password" — plain text (no role)
- **Password**, edit text, invalid
- **Show password**, button
- "Password is too short." — plain text (no role)

## With success message (`text-input-password--with-success`)

### As rendered

- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- "Strong password!" — plain text (no role)
