# Link: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## As Child (`navigation-link--as-child`)

### As rendered

- **Billing settings**, link

## In Text (`navigation-link--in-text`)

### As rendered

- "Your plan renews on 1 November. You can change the payment method or" — plain text (no role)
- **download past invoices**, link
- "at any time." — plain text (no role)

## Inverse (`navigation-link--inverse`)

### As rendered

- "Trial ends in 3 days." — plain text (no role)
- **Choose a plan**, link

## Playground (`navigation-link--playground`)

### As rendered

- **View invoices**, link

## Sizes (`navigation-link--sizes`)

### As rendered

- **Link · xs**, link
- **Link · sm**, link
- **Link · md**, link
- **Link · lg**, link
