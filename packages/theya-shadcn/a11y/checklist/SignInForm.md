# SignInForm: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-signinform--default`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- "Email" — plain text (no role)
- **Email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button
- "or continue with" — plain text (no role)
- **Continue with GitHub**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link

## Password Only (`patterns-app-signinform--password-only`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- "Email" — plain text (no role)
- **Email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link

## Phone (`patterns-app-signinform--phone`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- "Email" — plain text (no role)
- **Email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button
- "or continue with" — plain text (no role)
- **Continue with GitHub**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link

## Signing In (`patterns-app-signinform--signing-in`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- "Email" — plain text (no role)
- **Email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button, dimmed
- "or continue with" — plain text (no role)
- **Continue with GitHub**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link

## Test Interactions (`patterns-app-signinform--test-interactions`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- "Email" — plain text (no role)
- **Email**, edit text
- "anna@aether.photo" — plain text (no role)
- **Clear input**, button
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button
- "or continue with" — plain text (no role)
- **Continue with GitHub**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link

## Unframed (`patterns-app-signinform--unframed`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- **Sign in**, heading, level 2
- "Email" — plain text (no role)
- **Email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button
- "or continue with" — plain text (no role)
- **Continue with GitHub**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link

## Wrong Password (`patterns-app-signinform--wrong-password`)

### As rendered

- **Sign in to Aether**, heading, level 1
- "Welcome back. Enter your details to continue." — plain text (no role)
- **That email and password don't match. Check the password, or reset it below.**, announced at once
- "Email" — plain text (no role)
- **Email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- **Forgot password?**, link
- **Keep me signed in for 30 days**, checkbox, checked
- "Keep me signed in for 30 days" — plain text (no role)
- **Sign in**, button
- "or continue with" — plain text (no role)
- **Continue with GitHub**, button
- "Don't have an account?" — plain text (no role)
- **Create one**, link
