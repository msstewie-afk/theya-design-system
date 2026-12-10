# Chip: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## As link (asChild) (`labels-chip--as-link`)

### As rendered

- **Help centre**, link

## Bordered (`labels-chip--bordered`)

### As rendered

- "neutral primary success warning danger info neutral primary success warning danger info" — plain text (no role)

## Color Tones (`labels-chip--color-tones`)

### As rendered

- "Neutral Primary Success Warning Destructive Info" — plain text (no role)

## Controlled (`labels-chip--controlled`)

### As rendered

- **Critical**, button
- "Critical" — plain text (no role)

## Count inside (`labels-chip--count-inside`)

### As rendered

- "5 critical" — plain text (no role)

## Disabled (`labels-chip--disabled`)

### As rendered

- **Critical**, button, dimmed
- "Critical" — plain text (no role)
- **Critical**, button, dimmed, pressed

## Dismissable (`labels-chip--dismissable`)

### As rendered

- "Critical" — plain text (no role)
- **Remove Critical**, button
- "Open" — plain text (no role)
- **Remove Open**, button
- "Assigned to me" — plain text (no role)
- **Remove Assigned to me**, button

## Long Label Cut (`labels-chip--long-label-cut`)

### As rendered

- "A very long value that should truncate" — plain text (no role)
- **Remove value**, button

## Pill (`labels-chip--pill`)

### As rendered

- "Small Medium Large Approved Wedding" — plain text (no role)
- **Remove Wedding**, button

## Playground (`labels-chip--playground`)

### As rendered

- **Chip**, button
- "Chip" — plain text (no role)
- **Remove Chip**, button

## Pressable (`labels-chip--pressable`)

### As rendered

- **Critical**, button
- "Critical" — plain text (no role)

## Pressable Tones (`labels-chip--pressable-tones`)

### As rendered

- "neutral" — plain text (no role)
- **neutral**, button
- **neutral**, button, pressed
- "neutral primary" — plain text (no role)
- **primary**, button
- "primary" — plain text (no role)
- **primary**, button, pressed
- "primary success" — plain text (no role)
- **success**, button
- "success" — plain text (no role)
- **success**, button, pressed
- "success warning" — plain text (no role)
- **warning**, button
- "warning" — plain text (no role)
- **warning**, button, pressed
- "warning danger" — plain text (no role)
- **danger**, button
- "danger" — plain text (no role)
- **danger**, button, pressed
- "danger info" — plain text (no role)
- **info**, button
- "info" — plain text (no role)
- **info**, button, pressed

## Remove keeps pressed state (`labels-chip--remove-keeps-pressed-state`)

### As rendered

- "Removed (pressed was never toggled)" — plain text (no role)

## Selected looks (`labels-chip--selected-looks`)

### As rendered

- **Tonal, selected**, button, pressed
- "Tonal, selected" — plain text (no role)
- **Solid, selected**, button, pressed
- "Solid, selected" — plain text (no role)

## Sizes (`labels-chip--sizes`)

### As rendered

- "Small Medium Large" — plain text (no role)

## Solid (`labels-chip--solid`)

### As rendered

- "neutral primary success warning danger info neutral primary success warning danger info" — plain text (no role)

## Toggle (`labels-chip--toggle`)

### As rendered

- **Selected**, button, pressed
- "Selected" — plain text (no role)
- **Unselected**, button
- "Unselected" — plain text (no role)

## With icon (`labels-chip--with-icon`)

### As rendered

- "Verified" — plain text (no role)

## With status dot (`labels-chip--with-status-dot`)

### As rendered

- "Running Failed" — plain text (no role)
