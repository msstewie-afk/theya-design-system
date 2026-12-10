# SearchResults: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Corrected (`patterns-search-searchresults--corrected`)

### As rendered

- **Site**, search
- **Search**, search text field
- **Clear Search**, button
- **Search**, button
- **5 results for “archive”**, heading, level 1
- **Show results for**, tab list
- **All 5**, tab, selected
- **Settings 2**, tab
- **Help articles 3**, tab
- **All 5**, tabpanel
- **Settings**, region
- **Settings**, heading, level 2
- (no name), list
- (no name), list item
- **Archive retention , setting**, link
- "Archive" — plain text (no role)
- "retention , setting" — plain text (no role)
- "Settings ›" — plain text (no role)
- "How long deleted galleries stay in Mnemosyne before they go for good." — plain text (no role)
- **Archive storage , setting**, link
- "storage , setting" — plain text (no role)
- "Where the" — plain text (no role)
- "archive" — plain text (no role)
- "keeps its copies: Aether storage or your own S3 bucket." — plain text (no role)
- **Help articles**, region
- **Help articles**, heading, level 2
- **Archive a single gallery , help article**, link
- "a single gallery , help article" — plain text (no role)
- "Help ›" — plain text (no role)
- "Send one gallery to Mnemosyne without the rest of the studio." — plain text (no role)
- **Restore a gallery from the archive , help article**, link
- "Restore a gallery from the" — plain text (no role)
- ", help article" — plain text (no role)
- "Pick a date, choose what to restore and where. You can restore one gallery or a single photo." — plain text (no role)
- **Move the archive to your own storage , help article**, link
- "Move the" — plain text (no role)
- "to your own storage , help article" — plain text (no role)
- "Connect an S3-compatible bucket and keep a copy outside Aether." — plain text (no role)

## Default (`patterns-search-searchresults--default`)

### As rendered

- **Site**, search
- **Search**, search text field
- **Clear Search**, button
- **Search**, button
- **6 results for “selene”**, heading, level 1
- **Show results for**, tab list
- **All 6**, tab, selected
- **Galleries 3**, tab
- **Clients 1**, tab
- **Licenses 1**, tab
- **Help articles 1**, tab
- **All 6**, tabpanel
- **Galleries**, region
- **Galleries**, heading, level 2
- **View all 3 galleries**, button
- (no name), list
- (no name), list item
- **Moonrise over Othrys , gallery**, link
- "Selene" — plain text (no role)
- "Weddings · 214 photos" — plain text (no role)
- "Shared" — plain text (no role)
- **Blue hour , gallery**, link
- "Weddings · 96 photos" — plain text (no role)
- "Draft" — plain text (no role)
- **Clients**, region
- **Clients**, heading, level 2
- **Rhea Okafor , client**, link
- "Weddings · rhea.okafor@example.com" — plain text (no role)
- **Licenses**, region
- **Licenses**, heading, level 2
- **Web rights for Moonrise over Othrys , license**, link
- "Rhea Okafor ·" — plain text (no role)
- "Weddings" — plain text (no role)
- "Expired" — plain text (no role)
- **Help articles**, region
- **Help articles**, heading, level 2
- **Use your own portal address , help article**, link
- "Help › Client portals" — plain text (no role)
- "Show your portal at an address you own instead of" — plain text (no role)
- "selene" — plain text (no role)
- "-weddings.aether.photo." — plain text (no role)

## No Results (`patterns-search-searchresults--no-results`)

### As rendered

- **Site**, search
- **Search**, search text field
- **Clear Search**, button
- **Search**, button
- **No results for “invoice”**, heading, level 1
- "Try:" — plain text (no role)
- (no name), list
- **Checking the spelling**, list item
- **Fewer or more general words — “wedding” instead of “June wedding at the lodge”**, list item
- **A name, album title or email address exactly as it appears**, list item
- **Popular pages**, region
- **Popular pages**, heading, level 2
- (no name), list item
- **Archive retention Settings › Archive**, link
- **Default usage rights Settings › Rights**, link
- **Restore a gallery from the archive Help › Archive**, link
- **Use your own portal address Help › Client portals**, link

## One Type (`patterns-search-searchresults--one-type`)

### As rendered

- **Site**, search
- **Search**, search text field
- **Clear Search**, button
- **Search**, button
- **6 results for “selene”**, heading, level 1
- **Show results for**, tab list
- **All 6**, tab
- **Galleries 3**, tab, selected
- **Clients 1**, tab
- **Licenses 1**, tab
- **Help articles 1**, tab
- **Galleries 3**, tabpanel
- (no name), list
- (no name), list item
- **Moonrise over Othrys , gallery**, link
- "Selene" — plain text (no role)
- "Weddings · 214 photos" — plain text (no role)
- "Shared" — plain text (no role)
- **Blue hour , gallery**, link
- "Weddings · 96 photos" — plain text (no role)
- "Draft" — plain text (no role)
- **Wide-shining , gallery**, link
- "Weddings · 340 photos" — plain text (no role)
- "Archived" — plain text (no role)

## Test: interactions (`patterns-search-searchresults--test-interactions`)

### As rendered

- **Site**, search
- **Search**, search text field
- **Clear Search**, button
- **Search**, button
- **No results for “proof”**, heading, level 1
- "Try:" — plain text (no role)
- (no name), list
- **Checking the spelling**, list item
- **Fewer or more general words — “wedding” instead of “June wedding at the lodge”**, list item
- **A name, album title or email address exactly as it appears**, list item
- **Popular pages**, region
- **Popular pages**, heading, level 2
- (no name), list item
- **Archive retention Settings › Archive**, link
- **Default usage rights Settings › Rights**, link
- **Restore a gallery from the archive Help › Archive**, link
- **Use your own portal address Help › Client portals**, link
