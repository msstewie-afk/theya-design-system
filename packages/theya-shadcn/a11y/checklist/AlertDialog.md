# AlertDialog: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-alertdialog--default`)

### As rendered

- **Delete gallery**, button

### Focus button "Delete gallery", press Enter

- **Delete this gallery?**, alert dialog
- **Delete this gallery?**, heading, level 2
- "This action cannot be undone. All data will be permanently removed." — plain text (no role)
- **Cancel**, button
- **Delete**, button
- **Close**, button

## Neutral Confirmation (`overlays-alertdialog--neutral-confirmation`)

### As rendered

- **Renew license**, button

### Focus button "Renew license", press Enter

- **Renew print license?**, alert dialog
- **Renew print license?**, heading, level 2
- "Rhea Okafor keeps print rights to Golden hour for another 12 months. The current license stays valid until the new term starts." — plain text (no role)
- **Cancel**, button
- **Renew license**, button
- **Close**, button

## Shown On Load (`overlays-alertdialog--shown-on-load`)

### As rendered

- **Delete this API token?**, alert dialog
- **Delete this API token?**, heading, level 2
- "Any integration using this token stops working immediately. This cannot be undone." — plain text (no role)
- **Keep token**, button
- **Delete token**, button
- **Close**, button

## Test: interactions (`overlays-alertdialog--test-interactions`)

### As rendered

- **Delete gallery**, button

### Focus button "Delete gallery", press Enter

- **Delete this gallery?**, alert dialog
- **Delete this gallery?**, heading, level 2
- "This action cannot be undone. All data will be permanently removed." — plain text (no role)
- **Cancel**, button
- **Delete**, button
- **Close**, button
