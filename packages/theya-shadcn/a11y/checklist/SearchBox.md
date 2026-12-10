# SearchBox: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Clear Recent (`patterns-search-searchbox--clear-recent`)

### As rendered

- (no name), search
- **Search**, combo box, collapsed

### Focus combobox "Search", press ArrowDown

- (no name), search
- **Search**, combo box, expanded
- **Clear Search**, button
- **Search suggestions**, list box
- "Suggestions" — plain text (no role)
- **Suggestions**, group
- **amari**, option
- **archive**, option
- **authentication**, option
- "Go to" — plain text (no role)
- **Go to**, group
- **Archive retention Settings › Archive setting**, option
- **Archive storage Settings › Archive setting**, option
- **Archive a single gallery Help › Archive help article**, option
- **DAWN_0412.jpg First light · Eos Portraits photo**, option
- **Search**, group
- **Search everything for “a”**, option
- **8 options. Use up and down arrows to choose.**, polite announcement

### Type "zqxjv"

- (no name), search
- **Search**, combo box, expanded
- **Clear Search**, button
- **Search suggestions**, list box
- **Search**, group
- **Search everything for “zqxjv”**, option
- **1 option. Use up and down arrows to choose.**, polite announcement

## Default (`patterns-search-searchbox--default`)

### As rendered

- (no name), search
- **Search**, combo box, collapsed

### Focus combobox "Search", press ArrowDown

- (no name), search
- **Search**, combo box, expanded
- **Search suggestions**, list box
- "Recent searches" — plain text (no role)
- **Recent searches**, group
- **archive retention**, option, selected
- **golden hour**, option
- **watermark**, option
- **Clear recent searches**, button
- **3 options. Use up and down arrows to choose.**, polite announcement

### Type "zqxjv"

- (no name), search
- **Search**, combo box, expanded
- **Clear Search**, button
- **Search suggestions**, list box
- **Search**, group
- **Search everything for “zqxjv”**, option
- **1 option. Use up and down arrows to choose.**, polite announcement

## Keyboard (`patterns-search-searchbox--keyboard`)

### As rendered

- (no name), search
- **Search**, combo box, collapsed

### Focus combobox "Search", press ArrowDown

- (no name), search
- **Search**, combo box, expanded
- **Search suggestions**, list box
- "Recent searches" — plain text (no role)
- **Recent searches**, group
- **archive retention**, option, selected
- **golden hour**, option
- **watermark**, option
- **Clear recent searches**, button
- **3 options. Use up and down arrows to choose.**, polite announcement

### Type "zqxjv"

- (no name), search
- **Search**, combo box, expanded
- **Clear Search**, button
- **Search suggestions**, list box
- **Search**, group
- **Search everything for “zqxjv”**, option
- **1 option. Use up and down arrows to choose.**, polite announcement

## Test: interactions (`patterns-search-searchbox--test-interactions`)

### As rendered

- (no name), search
- **Search**, combo box, collapsed
- **Clear Search**, button

### Focus combobox "Search", press ArrowDown

- (no name), search
- **Search**, combo box, expanded
- **Clear Search**, button
- **Search suggestions**, list box
- **Search**, group
- **Search everything for “lens rental”**, option, selected
- **1 option. Use up and down arrows to choose.**, polite announcement

### Type "zqxjv"

- (no name), search
- **Search**, combo box, expanded
- **Clear Search**, button
- **Search suggestions**, list box
- **Search**, group
- **Search everything for “zqxjv”**, option
- **1 option. Use up and down arrows to choose.**, polite announcement
