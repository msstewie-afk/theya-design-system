# Combobox: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Disabled (`selection-combobox--disabled`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, dimmed, collapsed
- **Open options**, button, dimmed

## Height sizes (m / s) (`selection-combobox--height-sizes`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Framework**, combo box, collapsed
- **Options**, dialog
- **Options**, list box
- **Next.js**, option
- **Remix**, option
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Framework**, combo box, collapsed
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button
- **Framework**, combo box, expanded
- **Options**, dialog
- **Options**, list box
- **Next.js**, option
- **Remix**, option
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button
- **Framework**, combo box, expanded
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box

## Test: keyboard navigation (`selection-combobox--keyboard-navigation`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Next.js**, option
- **Remix**, option, dimmed
- **Astro**, option, selected

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box

## Loading (`selection-combobox--loading`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Loading…**, polite announcement
- **Options**, list box

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Loading…**, polite announcement
- **Options**, list box

## Multiple (`selection-combobox--multiple`)

### As rendered

- "Frameworks Next.js" — plain text (no role)
- **Remove Next.js**, button
- **Frameworks**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Remix**, option
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

## Multiple — allowCreate + delimiter (`selection-combobox--multiple-allow-create`)

### As rendered

- "Frameworks" — plain text (no role)
- **Frameworks**, combo box, collapsed
- **Open options**, button

### Focus combobox "Frameworks", press ArrowDown

- "Frameworks" — plain text (no role)
- **Frameworks**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Next.js**, option
- **Remix**, option
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

### Type "zqxjv"

- "Frameworks" — plain text (no role)
- **Frameworks**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Create \"zqxjv\"**, option
- (no name), image — **no name: check**
- "Create "zqxjv" — plain text (no role)

## Playground (`selection-combobox--playground`)

### As rendered

- "Team" — plain text (no role)
- **Team**, combo box, collapsed
- **Open options**, button

### Focus combobox "Team", press ArrowDown

- "Team" — plain text (no role)
- **Team**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Design**, option
- **Frontend**, option
- **Backend**, option
- **Research**, option

### Type "zqxjv"

- "Team" — plain text (no role)
- **Team**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box

## Read-only (`selection-combobox--read-only`)

### As rendered

- "Frameworks Next.js Astro" — plain text (no role)
- **Frameworks**, combo box, collapsed

## Single (`selection-combobox--single`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Next.js**, option
- **Remix**, option, selected
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box

## Single — allowCreate (`selection-combobox--single-allow-create`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Open options**, button
- "value: \"\"" — plain text (no role)

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- "value: \"\"" — plain text (no role)
- **Options**, dialog
- **Options**, list box
- **Next.js**, option
- **Remix**, option
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Open options**, button
- "value: \"zqxjv\"" — plain text (no role)
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box

## With clear button (`selection-combobox--with-clear`)

### As rendered

- "Framework" — plain text (no role)
- **Framework**, combo box, collapsed
- **Clear selection**, button
- **Open options**, button

### Focus combobox "Framework", press ArrowDown

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Clear selection**, button
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **Next.js**, option, selected
- **Remix**, option
- **Astro**, option
- **Vite**, option
- **SvelteKit**, option

### Type "zqxjv"

- "Framework" — plain text (no role)
- **Framework**, combo box, expanded
- **Clear selection**, button
- **Open options**, button
- **Options**, dialog
- **No results.**, polite announcement
- **Options**, list box
