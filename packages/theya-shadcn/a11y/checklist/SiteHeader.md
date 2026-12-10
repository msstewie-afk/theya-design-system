# SiteHeader: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-landing-siteheader--default`)

### As rendered

- (no name), banner
- **Skip to content**, link
- **Bookmarks**, link
- **Main**, navigation
- (no name), list
- (no name), list item
- **Product**, button
- **Pricing**, link
- **Changelog**, link
- **Blog**, link
- **Log in**, button
- **Get started**, button
- (no name), main
- "Page content" — plain text (no role)

## On the landing page (`patterns-landing-siteheader--on-the-landing-page`)

### As rendered

- (no name), banner
- **Skip to content**, link
- **Bookmarks**, link
- **Main**, navigation
- (no name), list
- (no name), list item
- **Product**, button
- **Pricing**, link
- **Changelog**, link
- **Blog**, link
- **Log in**, button
- **Get started**, button
- (no name), main
- **Save what you read, find it again**, heading, level 1
- "Save what you read," — plain text (no role)
- "find it again" — plain text (no role)
- "Import from any browser, sort into folders, and find any page again in a keystroke." — plain text (no role)
- **Get started free**, button
- "Chrome, Firefox, Safari and Edge · Free for up to 1,000 links" — plain text (no role)
- (no name), image — **no name: check**
- "Search 250 links ⌘K" — plain text (no role)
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
- "Features" — plain text (no role)
- **Everything you saved, in order**, heading, level 2
- **Bring everything over**, heading, level 3
- **Bring everything over**, button, dimmed, expanded
- "Import from Chrome, Firefox, Safari and Edge at once, or from a bookmarks file. Folders come with it." — plain text (no role)
- **Folders that sort themselves**, heading, level 3
- **Folders that sort themselves**, button
- **Search the words, not just the titles**, heading, level 3
- **Search the words, not just the titles**, button
- **One copy of everything**, heading, level 3
- **One copy of everything**, button
- "Importing bookmarks" — plain text (no role)
- "580 of 738 links" — plain text (no role)
- "Chrome" — plain text (no role)
- **Chrome import**, progress bar
- "Firefox" — plain text (no role)
- **Firefox import**, progress bar
- "168/230 Safari" — plain text (no role)
- **Safari import**, progress bar
- "0/96" — plain text (no role)

## Without Nav (`patterns-landing-siteheader--without-nav`)

### As rendered

- (no name), banner
- **Skip to content**, link
- **Bookmarks**, link
- **Get the app**, button
- (no name), main
