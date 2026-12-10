# SignUpForm: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-account-signupform--default`)

### As rendered

- **Create your Theya account**, heading, level 1
- "Already have one?" — plain text (no role)
- **Sign in**, link
- "Work email" — plain text (no role)
- **Work email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- "At least 8 characters." — plain text (no role)
- **Send me product news, about once a month**, checkbox
- "Send me product news, about once a month" — plain text (no role)
- **Create account**, button
- "By creating an account you agree to the" — plain text (no role)
- **Terms of Service**, link
- "and" — plain text (no role)
- **Privacy Policy**, link
- "." — plain text (no role)
- "or" — plain text (no role)
- **Sign up with GitHub**, button

## Email Taken (`patterns-account-signupform--email-taken`)

### As rendered

- **Create your Theya account**, heading, level 1
- "Already have one?" — plain text (no role)
- **Sign in**, link
- (no name), announced at once
- "There’s already an account for this email." — plain text (no role)
- "or" — plain text (no role)
- **reset the password**, link
- "." — plain text (no role)
- "Work email" — plain text (no role)
- **Work email**, edit text
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- "At least 8 characters." — plain text (no role)
- **Send me product news, about once a month**, checkbox
- "Send me product news, about once a month" — plain text (no role)
- **Create account**, button
- "By creating an account you agree to the" — plain text (no role)
- **Terms of Service**, link
- "and" — plain text (no role)
- **Privacy Policy**, link
- **Sign up with GitHub**, button

## Short password (`patterns-account-signupform--short-password`)

### As rendered

- **Create your Theya account**, heading, level 1
- "Already have one?" — plain text (no role)
- **Sign in**, link
- "Work email" — plain text (no role)
- **Work email**, edit text
- **Clear input**, button
- "Password" — plain text (no role)
- **Password**, edit text, invalid
- **Show password**, button
- "Use at least 8 characters — 5 more." — plain text (no role)
- **Send me product news, about once a month**, checkbox
- "Send me product news, about once a month" — plain text (no role)
- **Create account**, button
- "By creating an account you agree to the" — plain text (no role)
- **Terms of Service**, link
- "and" — plain text (no role)
- **Privacy Policy**, link
- "." — plain text (no role)
- "or" — plain text (no role)
- **Sign up with GitHub**, button

## Test: interactions (`patterns-account-signupform--test-interactions`)

### As rendered

- **Create your Theya account**, heading, level 1
- "Already have one?" — plain text (no role)
- **Sign in**, link
- "Work email" — plain text (no role)
- **Work email**, edit text
- **Clear input**, button
- "Password" — plain text (no role)
- **Password**, edit text
- **Show password**, button
- "At least 8 characters." — plain text (no role)
- **Send me product news, about once a month**, checkbox
- "Send me product news, about once a month" — plain text (no role)
- **Create account**, button
- "By creating an account you agree to the" — plain text (no role)
- **Terms of Service**, link
- "and" — plain text (no role)
- **Privacy Policy**, link
- "." — plain text (no role)
- "or" — plain text (no role)
- **Sign up with GitHub**, button
