# Switch: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## All states (from Figma) (`selection-switch--all-states`)

### As rendered

- **On**, switch, checked
- "On" — plain text (no role)
- **On disabled**, switch, checked, dimmed
- "On disabled" — plain text (no role)
- **Off**, switch
- "Off" — plain text (no role)
- **Off disabled**, switch, dimmed
- "Off disabled" — plain text (no role)
- **On warning**, switch, checked
- "On warning" — plain text (no role)
- **On warning disabled**, switch, checked, dimmed
- "On warning disabled" — plain text (no role)
- **On danger**, switch, checked
- "On danger" — plain text (no role)
- **On danger disabled**, switch, checked, dimmed
- "On danger disabled" — plain text (no role)

## No label (`selection-switch--bare`)

### As rendered

- **Toggle dark mode**, switch

## Intents (`selection-switch--intents`)

### As rendered

- **Primary**, switch, checked
- "Primary" — plain text (no role)
- **Warning**, switch, checked
- "Warning" — plain text (no role)
- **Danger**, switch, checked
- "Danger" — plain text (no role)

## checkIcon = false (`selection-switch--no-check-icon`)

### As rendered

- **Plain toggle, no checkmark**, switch, checked
- "Plain toggle, no checkmark" — plain text (no role)

## Playground (`selection-switch--playground`)

### As rendered

- **Enable notifications**, switch
- "Enable notifications" — plain text (no role)

## With Description (`selection-switch--with-description`)

### As rendered

- **Marketing emails**, switch
- "Marketing emails Receive occasional updates about new features." — plain text (no role)
