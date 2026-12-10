# CancellationFlow: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Cancel (`patterns-commerce-cancellationflow--cancel`)

### As rendered

- **Confirm cancellation**, region
- "Step 3 of 3" — plain text (no role)
- **Confirm cancellation**, heading, level 2
- "Your galleries go offline after Nov 3, 2026. Photos and archive copies are deleted 30 days later." — plain text (no role)
- "Plan" — plain text (no role)
- "Pro" — plain text (no role)
- "Access until" — plain text (no role)
- "Nov 3, 2026" — plain text (no role)
- "Final charge" — plain text (no role)
- "None" — plain text (no role)
- **Keep my plan**, button
- **Cancel plan**, button

## Downgrade (`patterns-commerce-cancellationflow--downgrade`)

### As rendered

- **Switched to Starter**, region
- **Switched to Starter**, heading, level 2
- "From your next bill you pay $8 / mo. Your galleries stay online." — plain text (no role)
- **Switch to Starter**, polite announcement

## No Pause (`patterns-commerce-cancellationflow--no-pause`)

### As rendered

- **Before you go**, region
- "Step 2 of 3" — plain text (no role)
- **Before you go**, heading, level 2
- "If cost or timing is the issue, one of these may suit you better. Otherwise, carry on." — plain text (no role)
- **What would you like to do?**, radio group
- **Switch to Starter**, radio button
- **Cancel the plan**, radio button, checked
- "Why are you cancelling? (optional)" — plain text (no role)
- **Why are you cancelling? (optional)**, combo box, collapsed
- **Keep my plan**, button
- **Continue to cancel**, button

### Focus combobox "Why are you cancelling?(optional)", press ArrowDown

- **Why are you cancelling?(optional)**, list box
- **Too expensive**, option
- **Missing a feature I need**, option
- **Moving to another platform**, option
- **Only needed it for one project**, option
- **Something else**, option

### Type "zqxjv"

- **Before you go**, region
- "Step 2 of 3" — plain text (no role)
- **Before you go**, heading, level 2
- "If cost or timing is the issue, one of these may suit you better. Otherwise, carry on." — plain text (no role)
- **What would you like to do?**, radio group
- **Switch to Starter**, radio button
- **Cancel the plan**, radio button, checked
- "Why are you cancelling? (optional)" — plain text (no role)
- **Why are you cancelling? (optional)**, combo box, collapsed
- **Keep my plan**, button
- **Continue to cancel**, button

## Pause (`patterns-commerce-cancellationflow--pause`)

### As rendered

- **Pro plan paused**, region
- **Pro plan paused**, heading, level 2
- "Billing stops for 3 months from Nov 3, 2026; your galleries and photos are kept." — plain text (no role)
- **Pause plan**, polite announcement
