# Form: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`form-structure-form--default`)

### As rendered

- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "Lowercase identifiers use the mono face." — plain text (no role)
- "Plan" — plain text (no role)
- **Plan**, combo box, collapsed
- **Create portal**, button, dimmed

### Focus combobox "Plan", press ArrowDown

- **Plan**, list box
- **Free**, option
- **Pro**, option
- **Business**, option

### Type "zqxjv"

- "Portal address" — plain text (no role)
- **Portal address**, edit text
- "Lowercase identifiers use the mono face." — plain text (no role)
- "Plan" — plain text (no role)
- **Plan**, combo box, collapsed
- **Create portal**, button, dimmed

## Invalid (`form-structure-form--invalid`)

### As rendered

- "Portal address" — plain text (no role)
- **Portal address**, edit text, invalid
- "Selene Weddings" — plain text (no role)
- "Use lowercase letters, numbers and hyphens, e.g. selene-weddings." — plain text (no role)
- "Clients open their galleries at this address on aether.photo." — plain text (no role)
- **Use lowercase letters, numbers and hyphens, e.g. selene-weddings.**, announced at once

## With switch (`form-structure-form--with-switch`)

### As rendered

- "Auto-renew license" — plain text (no role)
- "Renew 30 days before the license expires." — plain text (no role)
- **Auto-renew license**, switch, checked
