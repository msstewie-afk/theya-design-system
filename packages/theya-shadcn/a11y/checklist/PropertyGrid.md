# PropertyGrid: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`form-structure-propertygrid--default`)

### As rendered

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper
- **Increase**, button
- "Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text
- "Main client gallery" — plain text (no role)

### Focus combobox "Studio", press ArrowDown

- **Studio**, list box
- **Helios Studio**, option, selected
- **Selene Weddings**, option

### Type "zqxjv"

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper
- **Increase**, button
- "Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text
- "Main client gallery" — plain text (no role)

## In Place Changes (`form-structure-propertygrid--in-place-changes`)

### As rendered

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper
- **Increase**, button
- "Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text

### Focus combobox "Studio", press ArrowDown

- **Studio**, list box
- **Helios Studio**, option
- **Selene Weddings**, option, selected

### Type "zqxjv"

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper
- **Increase**, button
- "Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text

## Label fits content (`form-structure-propertygrid--label-fits-content`)

### As rendered

- "ISO" — plain text (no role)
- **ISO**, edit text
- **Clear input**, button
- "Lens" — plain text (no role)
- **Lens**, edit text
- "License renewal policy for this gallery" — plain text (no role)
- **License renewal policy for this gallery**, edit text

## Own editor (`form-structure-propertygrid--own-editor`)

### As rendered

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Watermark opacity 40%" — plain text (no role)
- **Watermark opacity**, slider

## Read Only (`form-structure-propertygrid--read-only-story`)

### As rendered

- "Display name Golden hour Studio helios Print copies 3 Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked, dimmed
- "Notes Main client gallery" — plain text (no role)

## Slim labels (`form-structure-propertygrid--slim-labels`)

### As rendered

- "ISO" — plain text (no role)
- **ISO**, edit text
- **Clear input**, button
- "Lens" — plain text (no role)
- **Lens**, edit text
- "License renewal policy for this gallery" — plain text (no role)
- **License renewal policy for this gallery**, edit text

## Some locked (`form-structure-propertygrid--some-locked`)

### As rendered

- "Display name Golden hour Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper
- **Increase**, button
- "Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text
- "Main client gallery" — plain text (no role)

### Focus combobox "Studio", press ArrowDown

- **Studio**, list box
- **Helios Studio**, option, selected
- **Selene Weddings**, option

### Type "zqxjv"

- "Display name Golden hour Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper
- **Increase**, button
- "Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text
- "Main client gallery" — plain text (no role)

## With Error (`form-structure-propertygrid--with-error`)

### As rendered

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper, invalid
- **Increase**, button
- "Order at least 1 copy. From 1 to 20. Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text
- "Main client gallery" — plain text (no role)

### Focus combobox "Studio", press ArrowDown

- **Studio**, list box
- **Helios Studio**, option, selected
- **Selene Weddings**, option

### Type "zqxjv"

- "Display name" — plain text (no role)
- **Display name**, edit text
- **Clear input**, button
- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed
- "Print copies" — plain text (no role)
- **Decrease**, button
- **Print copies**, stepper, invalid
- **Increase**, button
- "Order at least 1 copy. From 1 to 20. Watermark previews" — plain text (no role)
- **Watermark previews**, switch, checked
- "Notes" — plain text (no role)
- **Notes**, edit text
- "Main client gallery" — plain text (no role)
