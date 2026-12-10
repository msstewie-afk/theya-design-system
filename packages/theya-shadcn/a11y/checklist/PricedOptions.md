# PricedOptions: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Archive (`patterns-commerce-pricedoptions--archive`)

### As rendered

- **Archive**, group
- "Archive" — plain text (no role)
- "How long Mnemosyne keeps your original files." — plain text (no role)
- **Archive**, radio group
- **Standard**, radio button
- **Extended**, radio button, checked
- **Permanent**, radio button

## List (`patterns-commerce-pricedoptions--list`)

### As rendered

- **Archive**, group
- "Archive" — plain text (no role)
- "How long Mnemosyne keeps your original files." — plain text (no role)
- **Archive**, radio group
- **Standard**, radio button, checked
- "Standard Kept 30 days Included" — plain text (no role)
- **Extended**, radio button
- "Extended Kept 1 year +$4 / mo" — plain text (no role)
- **Permanent**, radio button
- "Permanent Kept until you delete them, with full-resolution restore +$12 / mo" — plain text (no role)

## Location (`patterns-commerce-pricedoptions--location`)

### As rendered

- **Shoot location**, group
- "Shoot location" — plain text (no role)
- **Shoot location**, radio group
- **Helios Studio**, radio button, checked
- **Your venue**, radio button
- **Othrys Lodge**, radio button
