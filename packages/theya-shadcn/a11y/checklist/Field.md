# Field: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`form-structure-field--default`)

### As rendered

- "Gallery name" — plain text (no role)
- **Gallery name**, edit text
- "Shown to clients in the portal and in download emails." — plain text (no role)

## Disabled (`form-structure-field--disabled`)

### As rendered

- "Studio" — plain text (no role)
- **Studio**, edit text, dimmed
- "Contact support to move a gallery to another studio." — plain text (no role)

## Invalid (`form-structure-field--invalid`)

### As rendered

- "Client portal address" — plain text (no role)
- **Client portal address**, edit text, invalid
- **Use lowercase letters, numbers and hyphens, like selene-weddings.aether.photo.**, announced at once

## Non-native controls (`form-structure-field--non-native-controls`)

### As rendered

- "Print size" — plain text (no role)
- **Print size**, combo box, collapsed
- "Paper size for every print in this order." — plain text (no role)
- "Copies" — plain text (no role)
- **Decrease**, button
- **Copies**, stepper
- **Increase**, button
- "Prints of each selected photo." — plain text (no role)
- "Watermark client previews" — plain text (no role)
- **Watermark client previews**, switch

### Focus combobox "Print size", press ArrowDown

- **Print size**, list box
- **8 × 10 in**, option
- **11 × 14 in**, option, selected
- **16 × 20 in**, option

### Type "zqxjv"

- "Print size" — plain text (no role)
- **Print size**, combo box, collapsed
- "Paper size for every print in this order." — plain text (no role)
- "Copies" — plain text (no role)
- **Decrease**, button
- **Copies**, stepper
- **Increase**, button
- "Prints of each selected photo." — plain text (no role)
- "Watermark client previews" — plain text (no role)
- **Watermark client previews**, switch

## Required (`form-structure-field--required`)

### As rendered

- "Client portal address" — plain text (no role)
- **Client portal address**, edit text
- "Clients open their galleries at this address." — plain text (no role)
