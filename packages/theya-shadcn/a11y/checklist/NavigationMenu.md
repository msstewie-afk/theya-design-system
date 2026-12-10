# NavigationMenu: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-navigationmenu--default`)

### As rendered

- **Product menu**, navigation
- (no name), list
- (no name), list item
- **Products**, button
- **Resources**, button
- **Pricing**, link

## Open (`navigation-navigationmenu--open`)

### As rendered

- **Product menu**, navigation
- (no name), list
- (no name), list item
- **Products**, button, expanded
- **Products**, group
- **Galleries Client galleries with picks and downloads.**, link
- **Client portals Your own address for every client.**, link
- **Licenses Print and web rights, renewed automatically.**, link
- **Prints Lab orders, delivered to the client.**, link
- **Resources**, button
- **Pricing**, link

## Test: interactions (`navigation-navigationmenu--test-interactions`)

### As rendered

- **Product menu**, navigation
- (no name), list
- (no name), list item
- **Products**, button
- **Resources**, button
- **Pricing**, link
