# FeatureSplit: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Live demo (`patterns-landing-featuresplit--live-demo`)

### As rendered

- "Try it" — plain text (no role)
- **Search the words, not just the titles**, heading, level 2
- "Type a word you remember from a page. The demo has sixteen links in four folders." — plain text (no role)
- "Search links" — plain text (no role)
- **Search links**, search text field
- **Folder**, radio group
- **All links**, radio button
- **Reading list**, radio button
- **Design systems**, radio button
- **Recipes**, radio button, checked
- **Trips**, radio button
- **Results**, region
- "4 links" — plain text (no role)
- (no name), list
- **Slow-roasted tomatoes kitchen.example summer**, list item
- **Banitsa, step by step kitchen.example baking**, list item
- **Cold cucumber soup pantry.example summer**, list item
- **Weeknight lentils pantry.example quick**, list item

## Side by side (`patterns-landing-featuresplit--side-by-side`)

### As rendered

- "Import" — plain text (no role)
- **Bring everything over**, heading, level 2
- "Import from Chrome, Firefox, Safari and Edge at once, or from a bookmarks file. Folders come with it." — plain text (no role)
- **Learn more**, link
- "Importing bookmarks" — plain text (no role)
- "580 of 738 links" — plain text (no role)
- "Chrome" — plain text (no role)
- **Chrome import**, progress bar
- "Firefox" — plain text (no role)
- **Firefox import**, progress bar
- "168/230 Safari" — plain text (no role)
- **Safari import**, progress bar
- "0/96" — plain text (no role)
- "Duplicates" — plain text (no role)
- **One copy of everything**, heading, level 2
- "The same link saved twice is spotted and merged, with its tags and notes." — plain text (no role)

## Stacked (`patterns-landing-featuresplit--stacked`)

### As rendered

- "Search" — plain text (no role)
- **Find the page you half remember**, heading, level 2
- "Search reads every saved page, not just its title: type a phrase you remember and the page comes up, with the words highlighted." — plain text (no role)
- **Learn more**, link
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
