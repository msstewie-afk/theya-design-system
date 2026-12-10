# MessagePopup: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-messagepopup--default`)

### As rendered

- **Open assistant**, button

### Focus button "Open assistant", press Enter

- **Open assistant**, button, expanded
- **Assistant**, dialog
- "Assistant" — plain text (no role)
- "Ask about your account" — plain text (no role)
- **Close**, button
- **Conversation**, log
- **Message**, edit text
- **Send**, button, dimmed

## Open (`overlays-messagepopup--open`)

### As rendered

- **Open assistant**, button, expanded
- **Assistant**, dialog
- "Assistant" — plain text (no role)
- "Ask about your account" — plain text (no role)
- **Close**, button
- **Conversation**, log
- **Message**, edit text
- **Send**, button, dimmed
