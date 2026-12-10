# Command: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## As dialog (`search-filter-command--as-dialog`)

### As rendered

- **Open command palette (⌘K)**, button

## Empty (`search-filter-command--empty`)

### As rendered

- **Command menu**, combo box, expanded
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)
- **No results found.**, polite announcement

## Galleries and clients (`search-filter-command--galleries-and-clients`)

### As rendered

- **Command menu**, combo box, expanded
- **Command menu**, list box
- **Client portals**, group
- "Client portals" — plain text (no role)
- **selene-weddings.aether.photo**, option, selected
- **helios.aether.photo**, option
- **eos-portraits.aether.photo**, option
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)

## Inline (`search-filter-command--inline`)

### As rendered

- **Command menu**, combo box, expanded
- **Command menu**, list box
- **Suggestions**, group
- "Suggestions" — plain text (no role)
- **Dashboard**, option, selected
- **Galleries**, option
- **Settings**, group
- "Settings" — plain text (no role)
- **General settings ⌘,**, option
- **Tools**, option
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)

## Loading (`search-filter-command--loading`)

### As rendered

- **Command menu**, combo box, expanded
- **Loading…**, polite announcement

## Palette dialog (`search-filter-command--palette-dialog`)

### As rendered

- **Command palette**, dialog
- **Command palette**, heading, level 2
- "Search for pages and actions, or run a command." — plain text (no role)
- **Command palette**, combo box, expanded
- **Command palette**, list box
- **Suggestions**, group
- "Suggestions" — plain text (no role)
- **Dashboard**, option, selected
- **Galleries**, option
- **Quick actions**, group
- "Quick actions" — plain text (no role)
- **Create gallery ⌘N**, option
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)

## Remote search (`search-filter-command--remote-search`)

### As rendered

- **Command menu**, combo box, expanded
- **Command menu**, list box
- **Galleries**, group
- "Galleries" — plain text (no role)
- **Golden hour**, option, selected
- **First light**, option

## Unavailable command (`search-filter-command--unavailable-command`)

### As rendered

- **Command menu**, combo box, expanded
- **Command menu**, list box
- **Actions**, group
- "Actions" — plain text (no role)
- **Delete gallery unpublish first**, option, dimmed
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)

## With breadcrumb (`search-filter-command--with-breadcrumb`)

### As rendered

- **Command menu**, combo box, expanded
- **Command menu**, list box
- **Results**, group
- "Results" — plain text (no role)
- **Settings Watermark**, option, selected
- **Settings > Watermark Add watermark to client previews Applies to every gallery shared in a client portal**, option
- **Settings > Watermark Watermark opacity**, option
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)

## With icons and descriptions (`search-filter-command--with-descriptions`)

### As rendered

- **Command menu**, combo box, expanded
- **Command menu**, list box
- **Galleries**, group
- "Galleries" — plain text (no role)
- **Golden hour Helios Studio · 248 photos**, option, selected
- **Blue hour Exported 2 minutes ago**, option
- **Moonrise over Othrys Print license expires in 3 days**, option
- "↑↓ Navigate ↵ Select Esc Close" — plain text (no role)
