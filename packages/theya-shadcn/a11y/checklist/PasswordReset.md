# PasswordReset: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Expired (`patterns-account-passwordreset--expired`)

### As rendered

- **This link has expired**, heading, level 1
- "Reset links work for 1 hour and only once. Get a new one — it takes a minute." — plain text (no role)
- **Send a new link**, button
- "To thea@aether.photo" — plain text (no role)
- **Back to sign in**, link

## New Password (`patterns-account-passwordreset--new-password`)

### As rendered

- **Password changed**, heading, level 1
- "Your password is changed. Other devices were signed out, just in case." — plain text (no role)
- **Sign in**, link

## Request (`patterns-account-passwordreset--request`)

### As rendered

- **Reset your password**, heading, level 1
- "Enter the email you sign in with. We’ll send a link to set a new password." — plain text (no role)
- "Email" — plain text (no role)
- **Email**, edit text
- **Clear input**, button
- **Send reset link**, button
- **Back to sign in**, link
