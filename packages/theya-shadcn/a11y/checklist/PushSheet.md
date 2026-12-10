# PushSheet: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Activity Panel (`overlays-pushsheet--activity-panel`)

### As rendered

- (no name), banner
- "Dashboard" — plain text (no role)
- **Notifications panel**, button, expanded
- **Page content stays in view and fully interactive - there's no backdrop and nothing here is blocked while the panel is open. Toggle the bell icon (or press Esc while the panel is open) to push it in and out from the right.**, main
- **Notifications**, dialog
- "Notifications" — plain text (no role)
- **Mark all read**, button
- **Close**, button
- **Status**, button
- **Object**, button
- **Filter notifications**, radio group
- **All**, radio button, checked
- **Unread 3**, radio button
- "6 notifications" — plain text (no role)
- "Today" — plain text (no role)
- **Today notifications**, list
- (no name), list item
- **Export finished Unread**, button
- "Export finished Unread Golden hour: 240 photos exported for print. 8m ago" — plain text (no role)
- **Actions for Export finished**, button
- **New sign-in from a new device Unread**, button
- "New sign-in from a new device Unread Chrome on macOS · 203.0.113.24. If this wasn't you, review your sessions. 1h ago" — plain text (no role)
- **Actions for New sign-in from a new device**, button
- **Invoice paid**, button
- "Invoice paid Your July invoice of $79.00 was paid. 3h ago" — plain text (no role)
- **Actions for Invoice paid**, button
- "Earlier" — plain text (no role)
- **Earlier notifications**, list
- **License renews soon Unread**, button
- "License renews soon Unread The web license for Moonrise over Othrys renews in 7 days. Yesterday" — plain text (no role)
- **Actions for License renews soon**, button
- **Archive copy failed**, button
- "Archive copy failed The nightly copy of Blue hour to Mnemosyne did not complete. 2d ago" — plain text (no role)
- **Actions for Archive copy failed**, button
- **Teammate joined**, button
- "Teammate joined Elio Sanz accepted your invitation. 3d ago" — plain text (no role)
- **Actions for Teammate joined**, button

## Default (`overlays-pushsheet--default`)

### As rendered

- (no name), banner
- "Dashboard" — plain text (no role)
- **Notifications panel**, button, expanded
- **Page content stays in view and fully interactive - there's no backdrop and nothing here is blocked while the panel is open. Toggle the bell icon (or press Esc while the panel is open) to push it in and out from the right.**, main
- **Panel title**, dialog
- **Panel title**, heading, level 2
- **Close**, button
- "Any content goes here. The panel stays mounted while closed (no state loss) but is `inert`, so it's unreachable to focus and assistive tech until it reopens." — plain text (no role)

## Figma reference (`overlays-pushsheet--figma-reference`)

### As rendered

- (no name), banner
- "Dashboard" — plain text (no role)
- **Notifications panel**, button, expanded
- **Page content stays in view and fully interactive - there's no backdrop and nothing here is blocked while the panel is open. Toggle the bell icon (or press Esc while the panel is open) to push it in and out from the right.**, main
- **Gallery details**, dialog
- **Gallery details**, heading, level 2
- "Golden hour" — plain text (no role)
- **Close**, button
- "Body slot" — plain text (no role)
- **Save**, button

## Phone Cover (`overlays-pushsheet--phone-cover`)

### As rendered

- (no name), banner
- "Dashboard" — plain text (no role)
- **Notifications panel**, button, expanded
- **Page content stays in view and fully interactive - there's no backdrop and nothing here is blocked while the panel is open. Toggle the bell icon (or press Esc while the panel is open) to push it in and out from the right.**, main
- **Panel title**, dialog
- **Panel title**, heading, level 2
- **Close**, button
- "Below `md` this panel overlays the page - with a backdrop and scroll-lock - instead of squeezing the dashboard content aside." — plain text (no role)

## Test: interactions (`overlays-pushsheet--test-interactions`)

### As rendered

- (no name), banner
- "Dashboard" — plain text (no role)
- **Notifications panel**, button, expanded
- **Page content stays in view and fully interactive - there's no backdrop and nothing here is blocked while the panel is open. Toggle the bell icon (or press Esc while the panel is open) to push it in and out from the right.**, main
- **Panel title**, dialog
- **Panel title**, heading, level 2
- **Close**, button
- "Any content goes here. The panel stays mounted while closed (no state loss) but is `inert`, so it's unreachable to focus and assistive tech until it reopens." — plain text (no role)
