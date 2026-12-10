# DropdownMenu: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`menus-dropdownmenu--default`)

### As rendered

- **Open actions for Golden hour**, button

### Focus button "Open actions for Golden hour", press Enter

- **Open actions for Golden hour**, menu
- "Golden hour" — plain text (no role)
- (no name), separator
- **Open gallery ⌘O**, menu item
- **Copy portal link ⌘C**, menu item
- **Delete gallery**, menu item

## Delete Action (`menus-dropdownmenu--delete-action`)

### As rendered

- **Manage gallery**, button

### Focus button "Manage gallery", press Enter

- **Manage gallery**, menu
- **Open gallery**, menu item
- **Edit license**, menu item
- (no name), separator
- **Unpublish gallery**, menu item
- **Delete gallery**, menu item

## Figma reference (`menus-dropdownmenu--figma-reference`)

### As rendered

- **Menu**, menu
- "Group" — plain text (no role)
- **Profile ⇧⌘P**, menu item
- **Settings ⌘,**, menu item
- **Keyboard shortcuts ⌘K**, menu item
- (no name), separator
- **Show toolbar**, menu item checkbox, checked
- **Show status bar**, menu item checkbox
- **More options**, menu item
- **Delete**, menu item

## Labelled Sections (`menus-dropdownmenu--labelled-sections`)

### As rendered

- **Grouped actions**, button

### Focus button "Grouped actions", press Enter

- **Grouped actions**, menu
- "Gallery" — plain text (no role)
- **Open gallery**, menu item
- **Edit license**, menu item
- (no name), separator
- "Danger zone" — plain text (no role)
- **Delete gallery**, menu item

## Nested Menu (`menus-dropdownmenu--nested-menu`)

### As rendered

- **Add**, button

### Focus button "Add", press Enter

- **Add**, menu
- **Create gallery**, menu item
- **Import from folder**, menu item
- (no name), separator
- **Copy**, menu item

## Shortcut Hints (`menus-dropdownmenu--shortcut-hints`)

### As rendered

- **Manage Helios Studio**, button

### Focus button "Manage Helios Studio", press Enter

- **Manage Helios Studio**, menu
- **Open dashboard ⌘O**, menu item
- **Team seats 5/5**, menu item
- (no name), separator
- **Remove watermark**, menu item

## Shown On Load (`menus-dropdownmenu--shown-on-load`)

### As rendered

- **Actions**, menu
- "Golden hour" — plain text (no role)
- (no name), separator
- **Open gallery**, menu item
- **Edit license**, menu item
- **Delete gallery**, menu item

## Test: interactions (`menus-dropdownmenu--test-interactions`)

### As rendered

- **Open actions for Golden hour**, button

### Focus button "Open actions for Golden hour", press Enter

- **Open actions for Golden hour**, menu
- "Golden hour" — plain text (no role)
- (no name), separator
- **Open gallery ⌘O**, menu item
- **Copy portal link ⌘C**, menu item
- **Delete gallery**, menu item

## Toggle And Choice Items (`menus-dropdownmenu--toggle-and-choice-items`)

### As rendered

- **View**, button

### Focus button "View", press Enter

- **View**, menu
- "Columns" — plain text (no role)
- **Status**, menu item checkbox, checked
- **Client**, menu item checkbox, checked
- (no name), separator
- "Sort by" — plain text (no role)
- **Name**, menu item radio
- **Created**, menu item radio, checked
- **Downloads / day**, menu item radio

## Unavailable Item (`menus-dropdownmenu--unavailable-item`)

### As rendered

- **Manage Blue hour**, button

### Focus button "Manage Blue hour", press Enter

- **Manage Blue hour**, menu
- **Open gallery**, menu item
- **Edit license**, menu item, dimmed
- (no name), separator
- **Delete gallery**, menu item
