# Menubar: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-menubar--default`)

### As rendered

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item
- **View**, menu item

### Focus menuitem "File", press Enter

- **Editor menu**, menu bar
- **File**, menu item, expanded
- **Edit**, menu item
- **View**, menu item
- **File**, menu
- **New ⌘N**, menu item
- **Open ⌘O**, menu item
- (no name), separator
- **Share**, menu item
- **Delete**, menu item

### Focus menuitem "Edit", press Enter

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item, expanded
- **View**, menu item
- **Edit**, menu
- **Undo**, menu item
- **Redo**, menu item
- (no name), separator
- **Cut**, menu item
- **Copy**, menu item
- **Paste**, menu item

## Open menu (`navigation-menubar--open-menu`)

### As rendered

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item
- **View**, menu item, expanded
- **View**, menu
- **Show sidebar**, menu item checkbox, checked
- **Show status bar**, menu item checkbox
- (no name), separator
- "Layout" — plain text (no role)
- **List view**, menu item radio, checked
- **Grid view**, menu item radio

## Test: interactions (`navigation-menubar--test-interactions`)

### As rendered

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item
- **View**, menu item

### Focus menuitem "File", press Enter

- **Editor menu**, menu bar
- **File**, menu item, expanded
- **Edit**, menu item
- **View**, menu item
- **File**, menu
- **New ⌘N**, menu item
- **Open ⌘O**, menu item
- (no name), separator
- **Share**, menu item
- **Delete**, menu item

### Focus menuitem "Edit", press Enter

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item, expanded
- **View**, menu item
- **Edit**, menu
- **Undo**, menu item
- **Redo**, menu item
- (no name), separator
- **Cut**, menu item
- **Copy**, menu item
- **Paste**, menu item

## Unbordered (`navigation-menubar--unbordered`)

### As rendered

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item
- **View**, menu item

### Focus menuitem "File", press Enter

- **Editor menu**, menu bar
- **File**, menu item, expanded
- **Edit**, menu item
- **View**, menu item
- **File**, menu
- **New ⌘N**, menu item
- **Open ⌘O**, menu item
- (no name), separator
- **Share**, menu item
- **Delete**, menu item

### Focus menuitem "Edit", press Enter

- **Editor menu**, menu bar
- **File**, menu item
- **Edit**, menu item, expanded
- **View**, menu item
- **Edit**, menu
- **Undo**, menu item
- **Redo**, menu item
- (no name), separator
- **Cut**, menu item
- **Copy**, menu item
- **Paste**, menu item
