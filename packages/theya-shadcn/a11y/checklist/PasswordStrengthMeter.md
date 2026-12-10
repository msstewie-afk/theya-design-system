# PasswordStrengthMeter: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Custom rules (`text-input-passwordstrengthmeter--custom-rules`)

### As rendered

- **Password strength**, progress bar
- "Password strength: Good" — plain text (no role)
- (no name), list
- **At least 10 characters , not met**, list item
- **No spaces , met**, list item
- **Not the word 'password' , met**, list item

## Empty (`text-input-passwordstrengthmeter--empty`)

### As rendered

- **Password strength**, progress bar
- (no name), list
- **8+ characters , not met**, list item
- **Uppercase letter , not met**, list item
- **Lowercase letter , not met**, list item
- **Number , not met**, list item
- **Symbol , not met**, list item

## Good (`text-input-passwordstrengthmeter--good`)

### As rendered

- **Password strength**, progress bar
- "Password strength: Good" — plain text (no role)
- (no name), list
- **8+ characters , met**, list item
- **Uppercase letter , not met**, list item
- **Lowercase letter , met**, list item
- **Number , met**, list item
- **Symbol , not met**, list item

## Playground (`text-input-passwordstrengthmeter--playground`)

### As rendered

- **Password strength**, progress bar
- "Password strength: Weak" — plain text (no role)
- (no name), list
- **8+ characters , not met**, list item
- **Uppercase letter , not met**, list item
- **Lowercase letter , met**, list item
- **Number , not met**, list item
- **Symbol , not met**, list item

## Strong (`text-input-passwordstrengthmeter--strong`)

### As rendered

- **Password strength**, progress bar
- "Password strength: Strong" — plain text (no role)
- (no name), list
- **8+ characters , met**, list item
- **Uppercase letter , met**, list item
- **Lowercase letter , met**, list item
- **Number , met**, list item
- **Symbol , met**, list item

## Weak (`text-input-passwordstrengthmeter--weak`)

### As rendered

- **Password strength**, progress bar
- "Password strength: Weak" — plain text (no role)
- (no name), list
- **8+ characters , not met**, list item
- **Uppercase letter , not met**, list item
- **Lowercase letter , met**, list item
- **Number , not met**, list item
- **Symbol , not met**, list item

## With a password field (`text-input-passwordstrengthmeter--with-password-field`)

### As rendered

- "New password" — plain text (no role)
- **New password**, edit text
- **Show password**, button
- **Password strength**, progress bar
- "Password strength: Strong" — plain text (no role)
- (no name), list
- **8+ characters , met**, list item
- **Uppercase letter , met**, list item
- **Lowercase letter , met**, list item
- **Number , met**, list item
- **Symbol , met**, list item
