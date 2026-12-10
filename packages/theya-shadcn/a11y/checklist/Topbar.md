# Topbar: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-topbar--default`)

### As rendered

- (no name), banner
- **Search…**, edit text
- "⌘K" — plain text (no role)
- **Notifications, unread**, button
- **Help**, button
- **Switch to dark theme**, button
- **Open account menu**, button

## Icon Buttons (`navigation-topbar--icon-buttons`)

### As rendered

- (no name), banner
- **Switch to dark theme**, button
- **Help**, button
- **Notifications, unread**, button

## Left Rail (`navigation-topbar--left-rail`)

### As rendered

- **Application toolbar**, banner
- **Open account menu**, button
- **Search delivery log…**, button
- **Notifications, unread**, button
- **Help**, button
- **Switch to dark theme**, button
- (no name), main
- **Delivery log**, heading, level 1

## Phone Width (`navigation-topbar--phone-width`)

### As rendered

- (no name), banner
- **Search…**, edit text
- "⌘K" — plain text (no role)
- **Notifications, unread**, button

## Search button (`navigation-topbar--search-button`)

### As rendered

- (no name), banner
- **Search galleries…**, edit text
- "⌘K" — plain text (no role)

## With buttons (`navigation-topbar--with-buttons`)

### As rendered

- (no name), banner
- "Sort by" — plain text (no role)
- **Sort by**, combo box, collapsed
- **Import**, button
- **New file**, button

### Focus combobox "Sort by", press ArrowDown

- **Sort by**, list box
- **Last modified**, option, selected
- **Date created**, option
- **Name**, option

### Type "zqxjv"

- (no name), banner
- "Sort by" — plain text (no role)
- **Sort by**, combo box, collapsed
- **Import**, button
- **New file**, button
