# StatusTracker: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Completed (`patterns-account-statustracker--completed`)

### As rendered

- (no name), banner
- **Importing into Mnemosyne**, heading, level 1
- "TH-24817 · Started today at 14:18" — plain text (no role)
- "Completed" — plain text (no role)
- **Everything is done**, region
- **Everything is done**, heading, level 2
- **Everything is done**, polite announcement
- (no name), list
- (no name), list item
- "Checking the source — done" — plain text (no role)
- "Copying photos — done" — plain text (no role)
- "Copying albums — done" — plain text (no role)
- "Checking the copy — done" — plain text (no role)
- "Opening the client portal — done" — plain text (no role)
- **Open Mnemosyne**, link
- **View helios.aether.photo**, link
- **Activity**, region
- **Activity**, heading, level 2
- "info:" — plain text (no role)
- "14:32" — plain text (no role)
- "Copying photos" — plain text (no role)
- "1,800 of 4,500 photos" — plain text (no role)
- "success:" — plain text (no role)
- "14:20" — plain text (no role)
- "Source checked" — plain text (no role)
- "4,500 photos, 6 albums, 96 GB" — plain text (no role)
- "14:18" — plain text (no role)
- "Import started by Thea Marlow" — plain text (no role)

## Failed (`patterns-account-statustracker--failed`)

### As rendered

- (no name), banner
- **Importing into Mnemosyne**, heading, level 1
- "TH-24817 · Started today at 14:18" — plain text (no role)
- "Stopped" — plain text (no role)
- **Stopped at “Copying albums”**, region
- **Stopped at “Copying albums”**, heading, level 2
- **Stopped at “Copying albums”**, polite announcement
- (no name), list
- (no name), list item
- "Checking the source — done" — plain text (no role)
- "Copying photos — done" — plain text (no role)
- "Copying albums — failed" — plain text (no role)
- "Checking the copy — not started" — plain text (no role)
- "Opening the client portal — not started" — plain text (no role)
- "The old service refused the album export Photos are copied and kept. Check that album export is turned on in your account on the old service, then retry — we’ll continue from the albums." — plain text (no role)
- **Retry from “Copying albums”**, button
- **Contact support (quote TH-24817)**, link
- **Activity**, region
- **Activity**, heading, level 2
- "info:" — plain text (no role)
- "14:32" — plain text (no role)
- "Copying photos" — plain text (no role)
- "1,800 of 4,500 photos" — plain text (no role)
- "success:" — plain text (no role)
- "14:20" — plain text (no role)
- "Source checked" — plain text (no role)
- "4,500 photos, 6 albums, 96 GB" — plain text (no role)
- "14:18" — plain text (no role)
- "Import started by Thea Marlow" — plain text (no role)

## Live (`patterns-account-statustracker--live`)

### As rendered

- (no name), banner
- **Importing into Mnemosyne**, heading, level 1
- "TH-24817 · Started today at 14:18" — plain text (no role)
- "In progress" — plain text (no role)
- **Opening the client portal — step 5 of 5**, region
- **Opening the client portal — step 5 of 5**, heading, level 2
- "Publishing helios.aether.photo. About 12 minutes left. You can close this page — we’ll email you when it’s done." — plain text (no role)
- **Opening the client portal progress**, progress bar
- **Opening the client portal — step 5 of 5**, polite announcement
- (no name), list
- (no name), list item
- "Checking the source — done" — plain text (no role)
- "Copying photos — done" — plain text (no role)
- "Copying albums — done" — plain text (no role)
- "Checking the copy — done" — plain text (no role)
- "Opening the client portal — in progress" — plain text (no role)
- **Cancel**, button
- **Activity**, region
- **Activity**, heading, level 2
- "info:" — plain text (no role)
- "14:32" — plain text (no role)
- "Copying photos" — plain text (no role)
- "1,800 of 4,500 photos" — plain text (no role)
- "success:" — plain text (no role)
- "14:20" — plain text (no role)
- "Source checked" — plain text (no role)
- "4,500 photos, 6 albums, 96 GB" — plain text (no role)
- "14:18" — plain text (no role)
- "Import started by Thea Marlow" — plain text (no role)

## Running (`patterns-account-statustracker--running`)

### As rendered

- (no name), banner
- **Importing into Mnemosyne**, heading, level 1
- "TH-24817 · Started today at 14:18" — plain text (no role)
- "In progress" — plain text (no role)
- **Copying photos — step 2 of 5**, region
- **Copying photos — step 2 of 5**, heading, level 2
- "1,800 of 4,500 photos copied. About 12 minutes left. You can close this page — we’ll email you when it’s done." — plain text (no role)
- **Copying photos progress**, progress bar
- **Copying photos — step 2 of 5**, polite announcement
- (no name), list
- (no name), list item
- "Checking the source — done" — plain text (no role)
- "Copying photos — in progress" — plain text (no role)
- "Copying albums — not started" — plain text (no role)
- "Checking the copy — not started" — plain text (no role)
- "Opening the client portal — not started" — plain text (no role)
- **Cancel**, button
- **Activity**, region
- **Activity**, heading, level 2
- "info:" — plain text (no role)
- "14:32" — plain text (no role)
- "Copying photos" — plain text (no role)
- "1,800 of 4,500 photos" — plain text (no role)
- "success:" — plain text (no role)
- "14:20" — plain text (no role)
- "Source checked" — plain text (no role)
- "4,500 photos, 6 albums, 96 GB" — plain text (no role)
- "14:18" — plain text (no role)
- "Import started by Thea Marlow" — plain text (no role)
