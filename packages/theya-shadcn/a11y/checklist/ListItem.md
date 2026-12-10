# ListItem: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Centered on a thumbnail (`data-listitem--centered-on-thumbnail`)

### As rendered

- "align="start" — plain text (no role)
- **Airy Ricotta Soufflé Bake**, link
- **Steamed carrots Side · 15 min**, link
- "align="center" — plain text (no role)

## Default (`data-listitem--default`)

### As rendered

- (no name), list
- **selene-weddings.aether.photo Client portal Live**, list item
- **Mnemosyne Archive4,512 photos 212 GB**, list item
- **Helios Studio 3 photographers12 galleries Active**, list item

## Interactive with action (`data-listitem--interactive-with-action`)

### As rendered

- **Golden hour**, button
- "Golden hour Selene Weddings248 photos" — plain text (no role)
- **More actions**, button

## Navigation rows (`data-listitem--navigation-rows`)

### As rendered

- (no name), list
- (no name), list item
- **helios.aether.photo Updated 2 days ago**, link
- **selene-weddings.aether.photo Updated 2 days ago**, link
- **eos-portraits.aether.photo Updated 2 days ago**, link

## Pickable Rows (`data-listitem--pickable-rows`)

### As rendered

- (no name), list
- (no name), list item
- **Overview**, button
- "Overview" — plain text (no role)
- **Galleries**, button
- "Galleries" — plain text (no role)
- **Archive**, button, pressed
- "Archive" — plain text (no role)

## Sizes (`data-listitem--sizes`)

### As rendered

- "Size sm Helios Studio sm Size md Helios Studio md Size lg Helios Studio lg" — plain text (no role)

## Update Row (`data-listitem--update-row`)

### As rendered

- "Interactive — row opens on click" — plain text (no role)
- (no name), list
- (no name), list item
- **Archive sync failed Unread**, button
- "Archive sync failed Unread The nightly sync of Golden hour to Mnemosyne did not complete." — plain text (no role)
- **Retry sync**, button
- **Actions for Archive sync failed**, button
- **Export ready**, button
- "Export ready Moonrise over Othrys: 248 photos are ready for Selin Arda to deliver." — plain text (no role)
- **Actions for Export ready**, button
- "Static — no row-level click" — plain text (no role)
- "License expires soon Unread The print license for GOLDEN_0907.tif expires in 7 days." — plain text (no role)
- **Renew license**, button
- **Actions for License expires soon**, button

### Focus button "Actions for Archive sync failed", press Enter

- **Actions for Archive sync failed**, menu
- **Mark as read**, menu item
- (no name), separator
- **Dismiss**, menu item

### Focus button "Actions for Export ready", press Enter

- **Actions for Export ready**, menu
- **Mark as unread**, menu item
- (no name), separator
- **Dismiss**, menu item
