# PaymentMethod: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Amex (`patterns-commerce-paymentmethod--amex`)

### As rendered

- **Payment method**, tab list
- **Card**, tab, selected
- **PayPal**, tab
- **Card**, tabpanel
- **Card details**, group
- "Card details" — plain text (no role)
- "Encrypted and sent straight to the payment provider. We never store the full number." — plain text (no role)
- "Name on card" — plain text (no role)
- **Name on card**, edit text
- "Exactly as printed on the card. Card number · American Express" — plain text (no role)
- **Card number · American Express**, edit text
- "3782 822463 10005" — plain text (no role)
- **Clear input**, button
- "Expiry date" — plain text (no role)
- **Expiry date**, edit text
- "Month and year, MM / YY Security code" — plain text (no role)
- **Where to find the security code**, button
- **Security code**, edit text
- **Continue**, button

## Default (`patterns-commerce-paymentmethod--default`)

### As rendered

- **Payment method**, tab list
- **Card**, tab, selected
- **PayPal**, tab
- **Card**, tabpanel
- **Card details**, group
- "Card details" — plain text (no role)
- "Encrypted and sent straight to the payment provider. We never store the full number." — plain text (no role)
- "Name on card" — plain text (no role)
- **Name on card**, edit text
- "Exactly as printed on the card. Card number" — plain text (no role)
- **Card number**, edit text
- "Expiry date" — plain text (no role)
- **Expiry date**, edit text
- "Month and year, MM / YY Security code" — plain text (no role)
- **Where to find the security code**, button
- **Security code**, edit text
- **Continue**, button

## Pay Pal (`patterns-commerce-paymentmethod--pay-pal`)

### As rendered

- **Payment method**, tab list
- **Card**, tab
- **PayPal**, tab, selected
- **PayPal**, tabpanel
- "You'll sign in to PayPal in a new window and approve the payment there." — plain text (no role)
- "Then you come back here to review the order. Nothing is charged until you confirm it." — plain text (no role)

## Test: interactions (`patterns-commerce-paymentmethod--test-interactions`)

### As rendered

- **Payment method**, tab list
- **Card**, tab, selected
- **PayPal**, tab
- **Card**, tabpanel
- **Card details**, group
- "Card details" — plain text (no role)
- "Encrypted and sent straight to the payment provider. We never store the full number." — plain text (no role)
- "Name on card" — plain text (no role)
- **Name on card**, edit text, invalid
- "Enter the name as it appears on the card. Card number · Visa" — plain text (no role)
- **Card number · Visa**, edit text
- "4242 4242 4242 4242" — plain text (no role)
- **Clear input**, button
- "Expiry date" — plain text (no role)
- **Expiry date**, edit text, invalid
- "09 / 25" — plain text (no role)
- "This card has expired. Use another card. Security code" — plain text (no role)
- **Where to find the security code**, button
- **Security code**, edit text, invalid
- "Enter the security code." — plain text (no role)
- **Continue**, button
