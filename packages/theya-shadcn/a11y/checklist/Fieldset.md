# Fieldset: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Disabled (`form-structure-fieldset--disabled`)

### As rendered

- **Billing address**, group
- "Billing address Street" — plain text (no role)
- **Street**, edit text, dimmed
- "City" — plain text (no role)
- **City**, edit text, dimmed

## Legend only (`form-structure-fieldset--legend-only`)

### As rendered

- **Billing address**, group
- "Billing address Street" — plain text (no role)
- **Street**, edit text
- "City" — plain text (no role)
- **City**, edit text

## Multiple sections (`form-structure-fieldset--multiple-sections`)

### As rendered

- **Contact**, group
- "Contact" — plain text (no role)
- "How we'll reach you." — plain text (no role)
- "Name" — plain text (no role)
- **Name**, edit text
- "Email" — plain text (no role)
- **Email**, edit text
- **Billing address**, group
- "Billing address Street" — plain text (no role)
- **Street**, edit text
- "City" — plain text (no role)
- **City**, edit text

## No legend (`form-structure-fieldset--no-header`)

### As rendered

- "Street" — plain text (no role)
- **Street**, edit text
- "City" — plain text (no role)
- **City**, edit text

## Playground (`form-structure-fieldset--playground`)

### As rendered

- **Contact**, group
- "Contact" — plain text (no role)
- "How we'll reach you." — plain text (no role)
- "Name" — plain text (no role)
- **Name**, edit text
- "Email" — plain text (no role)
- **Email**, edit text

## With Field components (`form-structure-fieldset--with-field-components`)

### As rendered

- **Client portal**, group
- "Client portal" — plain text (no role)
- "Where clients open their galleries." — plain text (no role)
- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "Clients open it at selene-weddings.aether.photo." — plain text (no role)
- "Access code" — plain text (no role)
- **Access code**, edit text
