# SplitButton: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Appearances (`actions-splitbutton--appearances`)

### As rendered

- "filled" — plain text (no role)
- **primary**, button
- **More filled primary actions**, button
- **secondary**, button
- **More filled secondary actions**, button
- **neutral**, button
- **More filled neutral actions**, button
- **danger**, button
- **More filled danger actions**, button
- "tonal" — plain text (no role)
- **More tonal primary actions**, button
- **More tonal secondary actions**, button
- **More tonal neutral actions**, button
- **More tonal danger actions**, button
- "outlined" — plain text (no role)
- **More outlined primary actions**, button
- **More outlined secondary actions**, button
- **More outlined neutral actions**, button
- **More outlined danger actions**, button
- "ghost" — plain text (no role)
- **More ghost primary actions**, button
- **More ghost secondary actions**, button
- **More ghost neutral actions**, button
- **More ghost danger actions**, button

### Focus button "More filled primary actions", press Enter

- **More filled primary actions**, menu
- **Send now**, menu item
- **Save as draft**, menu item
- **Discard**, menu item

### Focus button "More filled secondary actions", press Enter

- **More filled secondary actions**, menu
- **Send now**, menu item
- **Save as draft**, menu item
- **Discard**, menu item

## Disabled (`actions-splitbutton--disabled`)

### As rendered

- **Send**, button, dimmed
- **More actions**, button, dimmed

## Playground (`actions-splitbutton--playground`)

### As rendered

- **Send**, button
- **More send options**, button

### Focus button "More send options", press Enter

- **More send options**, menu
- **Send now**, menu item
- **Save as draft**, menu item
- **Discard**, menu item

## Sizes (`actions-splitbutton--sizes`)

### As rendered

- **Small**, button
- **More small actions**, button
- **Large**, button
- **More large actions**, button

### Focus button "More small actions", press Enter

- **More small actions**, menu
- **Send now**, menu item
- **Save as draft**, menu item
- **Discard**, menu item

### Focus button "More large actions", press Enter

- **More large actions**, menu
- **Send now**, menu item
- **Save as draft**, menu item
- **Discard**, menu item
