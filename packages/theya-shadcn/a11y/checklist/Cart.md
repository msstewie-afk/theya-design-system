# Cart: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-commerce-cart--default`)

### As rendered

- **Cart (3)**, region
- **Cart (3)**, heading, level 2
- (no name), list
- (no name), list item
- "Pro plan" — plain text (no role)
- "Billed yearlyrenews Oct 3, 2027" — plain text (no role)
- "$288" — plain text (no role)
- **Remove Pro plan**, button
- "Proof book" — plain text (no role)
- "Softcover40 pages" — plain text (no role)
- "$14" — plain text (no role)
- **Remove Proof book**, button
- "Fine-art print" — plain text (no role)
- "Cotton rag12 × 16 in" — plain text (no role)
- "$36 each$72" — plain text (no role)
- "Qty" — plain text (no role)
- **Fewer Fine-art print**, button
- **Qty**, stepper
- **More Fine-art print**, button
- **Remove Fine-art print**, button
- **Saved for later**, region
- **Saved for later (1)**, heading, level 2
- "License manager" — plain text (no role)
- "Plan add-on1 year" — plain text (no role)
- "$48" — plain text (no role)
- **Order summary**, region
- **Order summary**, heading, level 2
- "Subtotal" — plain text (no role)
- "$374" — plain text (no role)
- "VAT (20%)" — plain text (no role)
- "$74.80" — plain text (no role)
- "Total" — plain text (no role)
- "$448.80" — plain text (no role)
- **Have a promo code?**, button
- **Continue to checkout**, button
- "You won't be charged until you review the order." — plain text (no role)

## Empty (`patterns-commerce-cart--empty`)

### As rendered

- "Your cart is empty" — plain text (no role)
- "Plans, prints and add-ons you pick show up here." — plain text (no role)
- **Browse plans**, button

## Quantity Zero Keeps Focus (`patterns-commerce-cart--quantity-zero-keeps-focus`)

### As rendered

- **Cart (1)**, region
- **Cart (1)**, heading, level 2
- (no name), list
- (no name), list item
- "Large fine-art print" — plain text (no role)
- "Cotton rag12 × 16 in" — plain text (no role)
- "$36" — plain text (no role)
- "Qty" — plain text (no role)
- **Fewer Large fine-art print**, button
- **Qty**, stepper
- **More Large fine-art print**, button
- **Remove Large fine-art print**, button
- **Order summary**, region
- **Order summary**, heading, level 2
- "Subtotal" — plain text (no role)
- "VAT (20%)" — plain text (no role)
- "$7.20" — plain text (no role)
- "Total" — plain text (no role)
- "$43.20" — plain text (no role)
- **Have a promo code?**, button
- **Continue to checkout**, button
- "You won't be charged until you review the order." — plain text (no role)

## Remove Keeps Focus (`patterns-commerce-cart--remove-keeps-focus`)

### As rendered

- "Your cart is empty" — plain text (no role)
- "Plans, prints and add-ons you pick show up here." — plain text (no role)
- **Browse plans**, button

## Test: interactions (`patterns-commerce-cart--test-interactions`)

### As rendered

- **Cart (2)**, region
- **Cart (2)**, heading, level 2
- (no name), list
- (no name), list item
- "Pro plan" — plain text (no role)
- "Billed yearlyrenews Oct 3, 2027" — plain text (no role)
- "$288" — plain text (no role)
- **Remove Pro plan**, button
- "Fine-art print" — plain text (no role)
- "Cotton rag12 × 16 in" — plain text (no role)
- "$36 each$108" — plain text (no role)
- "Qty" — plain text (no role)
- **Fewer Fine-art print**, button
- **Qty**, stepper
- **More Fine-art print**, button
- **Remove Fine-art print**, button
- **Saved for later**, region
- **Saved for later (2)**, heading, level 2
- "Proof book" — plain text (no role)
- "Softcover40 pages" — plain text (no role)
- "$14" — plain text (no role)
- "License manager" — plain text (no role)
- "Plan add-on1 year" — plain text (no role)
- "$48" — plain text (no role)
- **Order summary**, region
- **Order summary**, heading, level 2
- "Subtotal" — plain text (no role)
- "$396" — plain text (no role)
- "VAT (20%)" — plain text (no role)
- "$79.20" — plain text (no role)
- "Total" — plain text (no role)
- "$475.20" — plain text (no role)
- **Code WELCOME10 removed**, polite announcement
- **Have a promo code?**, button
- **Continue to checkout**, button
- "You won't be charged until you review the order." — plain text (no role)
- **“NOPE” isn't a valid code. Check the spelling, or the date it expires.**, polite announcement
