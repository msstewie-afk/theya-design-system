# InputOTP: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`text-input-inputotp--default`)

### As rendered

- "One-time code" — plain text (no role)
- **One-time code**, edit text
- "Enter the 6-digit code from your authenticator app." — plain text (no role)

## Disabled (`text-input-inputotp--disabled`)

### As rendered

- "One-time code" — plain text (no role)
- **One-time code**, edit text, dimmed
- "Codes are paused while two-factor setup is incomplete." — plain text (no role)

## Divided groups (`text-input-inputotp--divided-groups`)

### As rendered

- "Recovery code" — plain text (no role)
- (no name), separator
- **Recovery code**, edit text
- "Use one of the backup codes from your account settings." — plain text (no role)

## Enter code step (`text-input-inputotp--enter-code-step`)

### As rendered

- "One-time code" — plain text (no role)
- **One-time code**, edit text
- "Signing in to aether.photo." — plain text (no role)
- **Verify code**, button

## Invalid (`text-input-inputotp--invalid`)

### As rendered

- "One-time code" — plain text (no role)
- **One-time code**, edit text, invalid
- "That code didn't match. Request a new one." — plain text (no role)

## Test: interactions (`text-input-inputotp--test-interactions`)

### As rendered

- "One-time code" — plain text (no role)
- **One-time code**, edit text
- "Enter the 6-digit code from your authenticator app." — plain text (no role)
