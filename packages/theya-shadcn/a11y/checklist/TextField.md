# TextField: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## No label (search) (`text-input-textfield--bare`)

### As rendered

- **Search**, search text field

## Clearable (built-in clear button) (`text-input-textfield--clearable`)

### As rendered

- "Search" — plain text (no role)
- **Search**, edit text
- "abc" — plain text (no role)
- **Clear Search**, button

## Left label (horizontal) (`text-input-textfield--left-label`)

### As rendered

- "Field label" — plain text (no role)
- **Field label**, edit text

## Playground (`text-input-textfield--playground`)

### As rendered

- "Email" — plain text (no role)
- **Email**, edit text

## Read-only (`text-input-textfield--read-only`)

### As rendered

- "Email" — plain text (no role)
- **Email**, edit text

## Required (`text-input-textfield--required`)

### As rendered

- "Workspace name" — plain text (no role)
- **Workspace name**, edit text

## States (from Figma) (`text-input-textfield--states`)

### As rendered

- "Enable" — plain text (no role)
- **Enable**, edit text
- "Active focus" — plain text (no role)
- **Active focus**, edit text
- "Disable" — plain text (no role)
- **Disable**, edit text, dimmed
- "Error" — plain text (no role)
- **Error**, edit text, invalid
- "This field is required. Enter a value." — plain text (no role)

## With Description (`text-input-textfield--with-description`)

### As rendered

- "Workspace URL" — plain text (no role)
- **Workspace URL**, edit text
- "This will be your unique workspace address." — plain text (no role)

## With error message (`text-input-textfield--with-error`)

### As rendered

- "Email" — plain text (no role)
- **Email**, edit text, invalid
- "This field is required. Enter a value." — plain text (no role)

## With left icon (`text-input-textfield--with-left-icon`)

### As rendered

- "Favorite" — plain text (no role)
- **Favorite**, edit text

## With right icon (`text-input-textfield--with-right-icon`)

### As rendered

- "Favorite" — plain text (no role)
- **Favorite**, edit text

## With success message (`text-input-textfield--with-success`)

### As rendered

- "Email" — plain text (no role)
- **Email**, edit text
- "Looks good!" — plain text (no role)
