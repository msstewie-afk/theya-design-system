# FeatureShowcase: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Accordion (`patterns-landing-featureshowcase--accordion`)

### As rendered

- "Features" — plain text (no role)
- **Everything you saved, in order**, heading, level 2
- "Four things that keep a collection of thousands of links usable." — plain text (no role)
- **Bring everything over**, heading, level 3
- **Bring everything over**, button
- **Folders that sort themselves**, heading, level 3
- **Folders that sort themselves**, button
- **Search the words, not just the titles**, heading, level 3
- **Search the words, not just the titles**, button, dimmed, expanded
- "Every saved page is indexed, so a phrase you half remember finds it." — plain text (no role)
- **One copy of everything**, heading, level 3
- **One copy of everything**, button
- **Searching “attention” finds three pages, with the word highlighted inside each.**, image
- "attention Notes on attention …what we give our" — plain text (no role)
- "attention" — plain text (no role)
- "to becomes… A year without notifications …my" — plain text (no role)
- "came back slowly… How we read on screens …" — plain text (no role)
- "drops after the first…" — plain text (no role)

## Chips (`patterns-landing-featureshowcase--chips`)

### As rendered

- **One place for every link**, heading, level 2
- **One place for every link**, tab list
- **Import**, tab
- **Folders**, tab
- **Search**, tab
- **Duplicates**, tab, selected
- **Duplicates**, tabpanel
- **Duplicates**, heading, level 3
- "The same link saved twice is spotted and merged, with its tags and notes." — plain text (no role)
