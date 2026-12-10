# Dialog: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-dialog--default`)

### As rendered

- **Create gallery**, button

### Focus button "Create gallery", press Enter

- **Create gallery**, dialog
- **Create gallery**, heading, level 2
- "Add a gallery for a client shoot. You can move it to another studio later." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Cancel**, button
- **Create gallery**, button
- **Close**, button

## Figma reference (`overlays-dialog--figma-reference`)

### As rendered

- **Dialog title**, dialog
- **Dialog title**, heading, level 2
- "Short description of what this dialog is for." — plain text (no role)
- **Cancel**, button
- **Confirm**, button
- **Close**, button

## Figma reference (full) (`overlays-dialog--figma-reference-full`)

### As rendered

- **Dialog title**, dialog
- **Dialog title**, heading, level 2
- "Short description of what this dialog is for." — plain text (no role)
- **Cancel**, button
- **Confirm**, button
- **Close**, button

## Full-viewport wizard (`overlays-dialog--full-viewport`)

### As rendered

- **Move gallery**, button

### Focus button "Move gallery", press Enter

- **Move gallery to another studio**, dialog
- **Move gallery to another studio**, heading, level 2
- "Move Moonrise over Othrys from Othrys Lodge with its photos and settings." — plain text (no role)
- "Step 1 of 4: Start" — plain text (no role)
- "Target studio" — plain text (no role)
- **Target studio**, edit text
- **Clear input**, button
- "We only read the gallery's files at this point. Nothing changes for clients until you approve the plan on the next step." — plain text (no role)
- **Review plan**, button
- **Close**, button

## Full-viewport wizard (open) (`overlays-dialog--full-viewport-shown`)

### As rendered

- **Move gallery to another studio**, dialog
- **Move gallery to another studio**, heading, level 2
- "Move Moonrise over Othrys from Othrys Lodge with its photos and settings." — plain text (no role)
- "Step 1 of 4: Start" — plain text (no role)
- "Target studio" — plain text (no role)
- **Target studio**, edit text
- **Clear input**, button
- "We only read the gallery's files at this point. Nothing changes for clients until you approve the plan on the next step." — plain text (no role)
- **Review plan**, button
- **Close**, button

## Shown On Load (`overlays-dialog--shown-on-load`)

### As rendered

- **Renew license**, dialog
- **Renew license**, heading, level 2
- "Rhea Okafor’s print license for Golden hour is renewed for 12 months. This is non-destructive." — plain text (no role)
- **Cancel**, button
- **Renew license**, button
- **Close**, button

## Tall content scroll (`overlays-dialog--tall-content-scroll`)

### As rendered

- **Preview link**, dialog
- **Preview link**, heading, level 2
- "Sends the client a preview of the gallery, then automatically turns the link off if it isn't opened within this time." — plain text (no role)
- "Hours" — plain text (no role)
- **Decrease**, button, dimmed
- **Hours**, stepper
- **Increase**, button
- "Minutes" — plain text (no role)
- **Decrease**, button
- **Minutes**, stepper
- "Seconds" — plain text (no role)
- **Seconds**, stepper
- **Cancel**, button
- **Save**, button
- **Close**, button

## Test: interactions (`overlays-dialog--test-interactions`)

### As rendered

- **Create gallery**, button

### Focus button "Create gallery", press Enter

- **Create gallery**, dialog
- **Create gallery**, heading, level 2
- "Add a gallery for a client shoot. You can move it to another studio later." — plain text (no role)
- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- **Cancel**, button
- **Create gallery**, button
- **Close**, button
