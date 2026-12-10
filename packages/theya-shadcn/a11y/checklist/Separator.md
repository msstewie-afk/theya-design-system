# Separator: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`layout-separator--default`)

### As rendered

- "Account" — plain text (no role)
- "Profile, email, password" — plain text (no role)
- "Billing" — plain text (no role)
- "Plan, invoices, payment method" — plain text (no role)

## Emphasis (`layout-separator--emphasis`)

### As rendered

- "subtle (default)" — plain text (no role)
- "strong" — plain text (no role)

## Inside Panel (`layout-separator--inside-panel`)

### As rendered

- "Golden hour 48 photos Blue hour 31 photos First light 62 photos" — plain text (no role)

## Structural Rule (`layout-separator--structural-rule`)

### As rendered

- **General**, heading, level 3
- "Name, cover, client access" — plain text (no role)
- (no name), separator
- **Danger zone**, heading, level 3
- "Delete or archive this gallery" — plain text (no role)

## Upright (`layout-separator--upright`)

### As rendered

- "Draft v2.4.0 Edited 2m ago" — plain text (no role)
