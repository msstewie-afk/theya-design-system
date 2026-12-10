# NoResults: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-search-noresults--default`)

### As rendered

- "Nothing matches “invoice”" — plain text (no role)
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

## Did You Mean (`patterns-search-noresults--did-you-mean`)

### As rendered

- "Nothing matches “portriats”" — plain text (no role)
- "Did you mean" — plain text (no role)
- **portraits**, button
- "?" — plain text (no role)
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

## Empty Scope (`patterns-search-noresults--empty-scope`)

### As rendered

- "No clients match “moonrise”" — plain text (no role)
- "But there are matches in" — plain text (no role)
- **galleries (1)**, button
- "," — plain text (no role)
- **photos (1)**, button
- "and" — plain text (no role)
- **licenses (1)**, button
- "." — plain text (no role)
- "Try:" — plain text (no role)
- (no name), list
- **Checking the spelling**, list item
- **Fewer or more general words — “wedding” instead of “June wedding at the lodge”**, list item
- **A name, album title or email address exactly as it appears**, list item
- **Search everything**, button
- **Popular pages**, region
- **Popular pages**, heading, level 2
- (no name), list item
- **Archive retention Settings › Archive**, link
- **Default usage rights Settings › Rights**, link
- **Restore a gallery from the archive Help › Archive**, link
- **Use your own portal address Help › Client portals**, link
