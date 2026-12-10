# SectionPanel: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Playground (`patterns-landing-sectionpanel--playground`)

### As rendered

- **Built for big collections**, region
- **Built for big collections**, heading, level 2
- "Drag links between folders, or let rules sort them." — plain text (no role)
- **Get started**, button

## Stacked (`patterns-landing-sectionpanel--stacked`)

### As rendered

- **Every link, one place**, heading, level 2
- "Import from any browser and keep going where you left off." — plain text (no role)
- **Why people switch**, region
- **Search that reads the page**, heading, level 2
- "Titles, notes and the text of every saved page, as you type." — plain text (no role)
- **Get started**, region
- **Start with your browser’s bookmarks**, heading, level 2
- **Import bookmarks**, button
- **Questions**, region
- **Good questions**, heading, level 2
- "Answers about import, sync and privacy." — plain text (no role)
