# Radio: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Playground (`selection-radio--playground`)

### As rendered

- (no name), radio group
- **Option A**, radio button
- "Option A" — plain text (no role)
- **Option B**, radio button
- "Option B" — plain text (no role)
- **Option C**, radio button, checked
- "Option C" — plain text (no role)

## States (`selection-radio--states`)

### As rendered

- (no name), radio group
- **Unchecked**, radio button
- "Unchecked" — plain text (no role)
- **Checked**, radio button, checked
- "Checked" — plain text (no role)
- **Disabled**, radio button, dimmed
- "Disabled" — plain text (no role)
- **Disabled + checked**, radio button, checked, dimmed
- "Disabled + checked" — plain text (no role)

## With Description (`selection-radio--with-description`)

### As rendered

- (no name), radio group
- **Monthly**, radio button, checked
- "Monthly Billed every month." — plain text (no role)
- **Yearly**, radio button
- "Yearly Billed once a year, save 20%." — plain text (no role)
