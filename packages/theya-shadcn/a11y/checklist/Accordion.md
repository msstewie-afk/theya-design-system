# Accordion: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Locked Section (`layout-accordion--locked-section`)

### As rendered

- **Active plan**, heading, level 3
- **Active plan**, button, expanded
- "You're on the Pro plan — 1,284 photos delivered this month." — plain text (no role)
- **Enterprise add-ons (contact sales)**, heading, level 3
- **Enterprise add-ons (contact sales)**, button, dimmed
- **Billing history**, heading, level 3
- **Billing history**, button

## Several Open At Once (`layout-accordion--several-open-at-once`)

### As rendered

- **Section one**, heading, level 3
- **Section one**, button, expanded
- "Content for section one." — plain text (no role)
- **Section two**, heading, level 3
- **Section two**, button, expanded
- "Content for section two." — plain text (no role)

## Single (`layout-accordion--single`)

### As rendered

- **What is a client portal?**, heading, level 3
- **What is a client portal?**, button
- **How long are galleries kept?**, heading, level 3
- **How long are galleries kept?**, button
- **Can clients print the photos?**, heading, level 3
- **Can clients print the photos?**, button

## Starts Collapsed (`layout-accordion--starts-collapsed`)

### As rendered

- **What is a client portal?**, heading, level 3
- **What is a client portal?**, button
- **How long are galleries kept?**, heading, level 3
- **How long are galleries kept?**, button
- **Can clients print the photos?**, heading, level 3
- **Can clients print the photos?**, button
