# DeviceFrame: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Browser (`patterns-landing-deviceframe--browser`)

### As rendered

- (no name), image — **no name: check**
- "Search 250 links ⌘K" — plain text (no role)
- (no name), list
- (no name), list item
- "Reading list 128" — plain text (no role)
- "Design systems 64" — plain text (no role)
- "Recipes 37" — plain text (no role)
- "Trips 21" — plain text (no role)
- **E The case for slow software essays.example longread**, list item
- **R How we read on screens research.example study**, list item
- **J A year without notifications journal.example habits**, list item
- **L Notes on attention letters.example longread**, list item

## Phone (`patterns-landing-deviceframe--phone`)

### As rendered

- **Reading**, heading, level 3
- **Search**, button
- "E The case for slow software essays.example R How we read on screens research.example J A year without notifications journal.example L Notes on attention letters.example S Spacing in design systems designnotes.dev" — plain text (no role)
- **Save a link**, button

## Phone On Canvas (`patterns-landing-deviceframe--phone-on-canvas`)

### As rendered

- "Everything you meant to read, in one place" — plain text (no role)
- "Save from any app. Find it by a word you remember." — plain text (no role)
- **Get started**, button
- **I have an account**, button

## Sizes (`patterns-landing-deviceframe--sizes`)

### As rendered

- (nothing announced)
