# LogoStrip: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Dark band after the hero (`patterns-landing-logostrip--dark-band-after-hero`)

### As rendered

- "Bookmarks" — plain text (no role)
- **Save what you read, find it again**, heading, level 1
- "Save what you read," — plain text (no role)
- "find it again" — plain text (no role)
- "Import from any browser, sort into folders, and find any page again in a keystroke." — plain text (no role)
- **Get started free**, button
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
- "3 duplicates found Review" — plain text (no role)
- **Readers at more than 2,000 teams keep their links here**, region
- "Readers at more than 2,000 teams keep their links here" — plain text (no role)
- "Northwind Fieldnote Quartz Lumen Kestrel Orbitly Greenhouse Loop & Co Bloom" — plain text (no role)

## Marquee (`patterns-landing-logostrip--marquee`)

### As rendered

- **Readers at more than 2,000 teams keep their links here**, region
- "Readers at more than 2,000 teams keep their links here" — plain text (no role)
- "Northwind Fieldnote Quartz Lumen Kestrel Orbitly Greenhouse Loop & Co Bloom" — plain text (no role)

## Static (`patterns-landing-logostrip--static`)

### As rendered

- **Trusted by teams at**, region
- "Trusted by teams at" — plain text (no role)
- "Northwind Fieldnote Quartz Lumen Kestrel" — plain text (no role)
