# Autocomplete: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`selection-autocomplete--default`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed

### Focus combobox "Search sections", press ArrowDown

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Suggestions**, dialog
- **Suggestions**, list box
- **Prints**, option
- **Presets Beta**, option
- **Portals**, option
- **Archive**, option

### Type "zqxjv"

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

## Disabled (`selection-autocomplete--disabled`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, dimmed, collapsed

## Error (`selection-autocomplete--error-state`)

### As rendered

- "Section" — plain text (no role)
- **Section**, combo box, invalid, collapsed
- **Clear input**, button
- **Pick a section from the list.**, announced at once

### Focus combobox "Section", press ArrowDown

- "Section" — plain text (no role)
- **Section**, combo box, expanded, invalid
- **Clear input**, button
- **Pick a section from the list.**, announced at once
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

### Type "zqxjv"

- "Section" — plain text (no role)
- **Section**, combo box, expanded, invalid
- **Clear input**, button
- **Pick a section from the list.**, announced at once
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

## Free text (`selection-autocomplete--free-text`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed
- **Clear input**, button

### Focus combobox "Search sections", press ArrowDown

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

### Type "zqxjv"

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

## Height sizes (m / s) (`selection-autocomplete--height-sizes`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed

### Focus combobox "Search sections", press ArrowDown

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Search sections**, combo box, collapsed
- **Suggestions**, dialog
- **Suggestions**, list box
- **Prints**, option
- **Presets Beta**, option
- **Portals**, option
- **Archive**, option

### Type "zqxjv"

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Search sections**, combo box, collapsed
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

### Focus combobox "Search sections", press ArrowDown

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed
- **Search sections**, combo box, expanded
- **Suggestions**, dialog
- **Suggestions**, list box
- **Prints**, option
- **Presets Beta**, option
- **Portals**, option
- **Archive**, option

### Type "zqxjv"

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

## Loading (`selection-autocomplete--loading`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed

### Focus combobox "Search sections", press ArrowDown

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Suggestions**, dialog
- **Loading…**, polite announcement
- **Suggestions**, list box

### Type "zqxjv"

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **Loading…**, polite announcement
- **Suggestions**, list box

## Read-only (`selection-autocomplete--read-only`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed

## Test: interactions (`selection-autocomplete--test-interactions`)

### As rendered

- "Search sections" — plain text (no role)
- **Search sections**, combo box, collapsed
- **Clear input**, button

### Focus combobox "Search sections", press ArrowDown

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **Suggestions**, list box
- **Presets Beta**, option, selected

### Type "zqxjv"

- "Search sections" — plain text (no role)
- **Search sections**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box

## With trailing note (`selection-autocomplete--with-trailing-note`)

### As rendered

- "Preset name" — plain text (no role)
- **Preset name**, combo box, collapsed

### Focus combobox "Preset name", press ArrowDown

- "Preset name" — plain text (no role)
- **Preset name**, combo box, expanded
- **Suggestions**, dialog
- **Suggestions**, list box
- **Web In use by 4 galleries**, option
- **Proofing Watermarked, removed after 7 days**, option
- **Print In use by 2 galleries**, option

### Type "zqxjv"

- "Preset name" — plain text (no role)
- **Preset name**, combo box, expanded
- **Clear input**, button
- **Suggestions**, dialog
- **No results.**, polite announcement
- **Suggestions**, list box
