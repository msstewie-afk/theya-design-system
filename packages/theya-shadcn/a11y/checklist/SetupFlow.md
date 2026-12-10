# SetupFlow: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Creating (`patterns-app-setupflow--creating`)

### As rendered

- **Create a client portal**, group
- "Step 3 of 3: Review" — plain text (no role)
- **Create a client portal**, heading, level 2
- **Create a client portal progress**, list
- (no name), list item
- "step 1 of 3, completed:" — plain text (no role)
- **Portal (go back to this step)**, button
- "Name your portal" — plain text (no role)
- "step 2 of 3, completed:" — plain text (no role)
- **Plan (go back to this step)**, button
- "Pick a tier" — plain text (no role)
- **step 3 of 3, current step: Review Confirm and create**, list item
- "Review the details below, then create your portal. You can change any of this later from the portal settings." — plain text (no role)
- "Portal address" — plain text (no role)
- "—" — plain text (no role)
- **Edit portal address**, button
- "Plan" — plain text (no role)
- "Pro, $24 / mo" — plain text (no role)
- **Edit plan**, button
- "Studio" — plain text (no role)
- "Helios Studio" — plain text (no role)
- **Back**, button, dimmed
- **Create portal**, button, dimmed

## Default (`patterns-app-setupflow--default`)

### As rendered

- **Create a client portal**, group
- "Step 1 of 3: Portal" — plain text (no role)
- **Create a client portal**, heading, level 2
- **Create a client portal progress**, list
- **step 1 of 3, current step: Portal Name your portal**, list item
- **step 2 of 3, upcoming: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review Confirm and create**, list item
- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "The address clients will use to see their photos. You can add more portals later." — plain text (no role)
- **Back**, button, dimmed
- **Next**, button

## Own Steps (`patterns-app-setupflow--own-steps`)

### As rendered

- **Request access**, group
- "Step 1 of 2: Notes" — plain text (no role)
- **Request access**, heading, level 2
- **Request access progress**, list
- **step 1 of 2, current step: Notes**, list item
- **step 2 of 2, upcoming: Confirm**, list item
- "Notes" — plain text (no role)
- **Notes**, edit text
- **Back**, button, dimmed
- **Next**, button

## Steps Down The Side (`patterns-app-setupflow--steps-down-the-side`)

### As rendered

- **Create a client portal**, group
- "Step 1 of 3: Portal" — plain text (no role)
- **Create a client portal**, heading, level 2
- **Create a client portal progress**, list
- **step 1 of 3, current step: Portal Name your portal**, list item
- **step 2 of 3, upcoming: Plan Pick a tier**, list item
- **step 3 of 3, upcoming: Review Confirm and create**, list item
- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "The address clients will use to see their photos. You can add more portals later." — plain text (no role)
- **Back**, button, dimmed
- **Next**, button

## Test Interactions (`patterns-app-setupflow--test-interactions`)

### As rendered

- **Create a client portal**, group
- "Step 3 of 3: Review" — plain text (no role)
- **Create a client portal**, heading, level 2
- **Create a client portal progress**, list
- (no name), list item
- "step 1 of 3, completed:" — plain text (no role)
- **Portal (go back to this step)**, button
- "Name your portal" — plain text (no role)
- "step 2 of 3, completed:" — plain text (no role)
- **Plan (go back to this step)**, button
- "Pick a tier" — plain text (no role)
- **step 3 of 3, current step: Review Confirm and create**, list item
- "Review the details below, then create your portal. You can change any of this later from the portal settings." — plain text (no role)
- "Portal address" — plain text (no role)
- "my-studio.aether.photo" — plain text (no role)
- **Edit portal address**, button
- "Plan" — plain text (no role)
- "Pro, $24 / mo" — plain text (no role)
- **Edit plan**, button
- "Studio" — plain text (no role)
- "Helios Studio" — plain text (no role)
- **Back**, button
- **Create portal**, button
- **Create portal**, polite announcement
