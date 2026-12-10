# ConfirmDialog: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-confirmdialog--default`)

### As rendered

- **Delete gallery**, button

### Focus button "Delete gallery", press Enter

- **Delete this gallery?**, alert dialog
- **Delete this gallery?**, heading, level 2
- "This action cannot be undone." — plain text (no role)
- **Cancel**, button
- **Delete**, button
- **Close**, button

## Lists What Happens (`overlays-confirmdialog--lists-what-happens`)

### As rendered

- **Delete helios.aether.photo**, button

### Focus button "Delete helios.aether.photo", press Enter

- **Delete helios.aether.photo?**, alert dialog
- **Delete helios.aether.photo?**, heading, level 2
- "Deleting helios.aether.photo removes client access to 14 galleries (about 3,800 views a day), 6 print licenses and 12 saved exports. This cannot be undone. Type helios.aether.photo to confirm" — plain text (no role)
- **Type helios.aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete**, button, dimmed
- **Close**, button

## Neutral Confirmation (`overlays-confirmdialog--neutral-confirmation`)

### As rendered

- **Re-sync studio**, button

### Focus button "Re-sync studio", press Enter

- **Re-sync Helios Studio?**, alert dialog
- **Re-sync Helios Studio?**, heading, level 2
- "Uploads in progress pause until the re-sync finishes." — plain text (no role)
- **Cancel**, button
- **Re-sync**, button
- **Close**, button

## Playground (`overlays-confirmdialog--playground`)

### As rendered

- **Delete this gallery?**, alert dialog
- **Delete this gallery?**, heading, level 2
- "This removes Golden hour, its photos and client picks. It cannot be undone." — plain text (no role)
- "Type Golden hour to confirm" — plain text (no role)
- **Type Golden hour to confirm**, edit text
- **Cancel**, button
- **Delete gallery**, button, dimmed
- **Close**, button

## Shown On Load (`overlays-confirmdialog--shown-on-load`)

### As rendered

- **Delete gallery**, alert dialog
- **Delete gallery**, heading, level 2
- "This permanently removes Golden hour, its 412 photos and its copies in Mnemosyne. This cannot be undone." — plain text (no role)
- "Type Golden hour to confirm" — plain text (no role)
- **Type Golden hour to confirm**, edit text
- **Cancel**, button
- **Delete gallery**, button, dimmed
- **Close**, button

## Test Interactions (`overlays-confirmdialog--test-interactions`)

### As rendered

- **Delete gallery**, button

### Focus button "Delete gallery", press Enter

- **Delete this gallery?**, alert dialog
- **Delete this gallery?**, heading, level 2
- "This action cannot be undone." — plain text (no role)
- **Cancel**, button
- **Delete**, button
- **Close**, button

## Typed Confirm (`overlays-confirmdialog--typed-confirm`)

### As rendered

- **Delete portal**, button

### Focus button "Delete portal", press Enter

- **Delete selene-weddings.aether.photo?**, alert dialog
- **Delete selene-weddings.aether.photo?**, heading, level 2
- "This will permanently remove the client portal and all its galleries." — plain text (no role)
- "Type selene-weddings.aether.photo to confirm" — plain text (no role)
- **Type selene-weddings.aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete**, button, dimmed
- **Close**, button
