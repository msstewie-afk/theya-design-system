# Checkout: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-commerce-checkout--default`)

### As rendered

- (no name), banner
- "Aether Secure checkout" — plain text (no role)
- **Back to cart**, button
- **Checkout progress**, list
- **step 1 of 3, current step: Options Billing, studio, archive**, list item
- **step 2 of 3, upcoming: Payment Card or PayPal**, list item
- **step 3 of 3, upcoming: Review Check and pay**, list item
- **Billing period**, group
- "Billing period" — plain text (no role)
- **Billing period**, radio group
- **Monthly**, radio button
- **Yearly**, radio button, checked
- **Studio**, group
- "Studio" — plain text (no role)
- "Galleries and client portals on this plan belong to this studio." — plain text (no role)
- **Studio**, radio group
- **Helios Studio**, radio button
- "Helios Studio Commercial and product Included" — plain text (no role)
- **Selene Weddings**, radio button, checked
- "Selene Weddings Weddings and night shoots Included" — plain text (no role)
- **Studio L4**, radio button
- "Studio L4 Satellite studio, one extra seat +$3 / mo" — plain text (no role)
- **Archive**, group
- "Archive" — plain text (no role)
- "How long Mnemosyne keeps your original files." — plain text (no role)
- **Archive**, radio group
- **Standard**, radio button, checked
- "Standard Originals kept 30 days Included" — plain text (no role)
- **Extended**, radio button
- "Extended Originals kept 1 year +$4 / mo" — plain text (no role)
- **Permanent**, radio button
- "Permanent Originals kept until you delete them +$12 / mo" — plain text (no role)
- **Back**, button, dimmed
- **Continue to payment**, button
- **Order summary**, region
- **Order summary**, heading, level 2
- (no name), list
- (no name), list item
- "Pro plan" — plain text (no role)
- "Billed yearly" — plain text (no role)
- "$288" — plain text (no role)
- "selene-weddings.aether.photo" — plain text (no role)
- "Client portal1 year" — plain text (no role)
- "$14" — plain text (no role)
- "Subtotal" — plain text (no role)
- "$302" — plain text (no role)
- "VAT (20%)" — plain text (no role)
- "$60.40" — plain text (no role)
- "Total" — plain text (no role)
- "$362.40" — plain text (no role)
- "You'll review everything before paying." — plain text (no role)

## Missing card details (`patterns-commerce-checkout--missing-card-details`)

### As rendered

- (no name), banner
- "Aether Secure checkout" — plain text (no role)
- **Back to cart**, button
- **Checkout progress**, list
- (no name), list item
- "step 1 of 3, completed:" — plain text (no role)
- **Options (go back to this step)**, button
- "Billing, studio, archive" — plain text (no role)
- **step 2 of 3, current step: Payment Card or PayPal**, list item
- **step 3 of 3, upcoming: Review Check and pay**, list item
- "Signed in as thea@aether.photo" — plain text (no role)
- **Payment method**, tab list
- **Card**, tab, selected
- **PayPal**, tab
- **Card**, tabpanel
- **Card details**, group
- "Card details" — plain text (no role)
- "Encrypted and sent straight to the payment provider. We never store the full number." — plain text (no role)
- "Name on card" — plain text (no role)
- **Name on card**, edit text, invalid
- "Enter the name as it appears on the card. Card number" — plain text (no role)
- **Card number**, edit text, invalid
- "Enter the card number. Expiry date" — plain text (no role)
- **Expiry date**, edit text, invalid
- "Enter the expiry date. Security code" — plain text (no role)
- **Where to find the security code**, button
- **Security code**, edit text, invalid
- "Enter the security code." — plain text (no role)
- **Back**, button
- **Review order**, button
- **Order summary**, region
- **Order summary**, heading, level 2
- (no name), list
- "Pro plan" — plain text (no role)
- "Billed yearly" — plain text (no role)
- "$288" — plain text (no role)
- "selene-weddings.aether.photo" — plain text (no role)
- "Client portal1 year" — plain text (no role)
- "$14" — plain text (no role)
- "Subtotal" — plain text (no role)
- "$302" — plain text (no role)
- "VAT (20%)" — plain text (no role)
- "$60.40" — plain text (no role)
- "Total" — plain text (no role)
- "$362.40" — plain text (no role)
- "You'll review everything before paying." — plain text (no role)
- **Review order**, polite announcement

## Test: interactions (`patterns-commerce-checkout--test-interactions`)

### As rendered

- **Aether Secure checkout**, banner
- **You're all set**, region
- **You're all set**, heading, level 2
- "Your Pro plan is active and selene-weddings.aether.photo is live." — plain text (no role)
- "Order AE-20261003-4821" — plain text (no role)
- "We sent the receipt to thea@aether.photo." — plain text (no role)
- "Not there in a few minutes? Check the spam folder or" — plain text (no role)
- **send it again**, button
- "." — plain text (no role)
- "Plan" — plain text (no role)
- "Pro, billed yearly" — plain text (no role)
- "Studio" — plain text (no role)
- "Selene Weddings" — plain text (no role)
- "Archive" — plain text (no role)
- "Originals kept 1 year" — plain text (no role)
- "Paid with" — plain text (no role)
- "Visa ending 4242" — plain text (no role)
- **Open your galleries**, button
- **Set up client portal**, button
- **Download invoice**, button
- **Review order**, polite announcement
