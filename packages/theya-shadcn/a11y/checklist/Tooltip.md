# Tooltip: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`overlays-tooltip--default`)

### As rendered

- **Copy API key**, button

## Id Content (`overlays-tooltip--id-content`)

### As rendered

- **File details**, button

## Labelled Button (`overlays-tooltip--labelled-button`)

### As rendered

- **Re-export previews**, button

## Lengthy Tip (`overlays-tooltip--lengthy-tip`)

### As rendered

- **Renewal details**, button
- **The print license renews 30 days before it expires for l4.aether.photo/mnemosyne/moonrise-over-othrys/L4_moonrise.raw; no action needed.**, tooltip

## Placement (`overlays-tooltip--placement`)

### As rendered

- **Top**, button
- **Right**, button
- **Bottom**, button
- **Left**, button

## Result Intents (`overlays-tooltip--result-intents`)

### As rendered

- **Copy API key**, button
- "Success" — plain text (no role)
- "Failure" — plain text (no role)

## Shown On Load (`overlays-tooltip--shown-on-load`)

### As rendered

- **Hover or focus me**, button
- **Visible without hovering**, tooltip

## Test: interactions (`overlays-tooltip--test-interactions`)

### As rendered

- **Copy API key**, button
