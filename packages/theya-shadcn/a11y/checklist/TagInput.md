# TagInput: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`text-input-taginput--default`)

### As rendered

- "Tags wedding" — plain text (no role)
- **Remove wedding**, button
- "outdoor" — plain text (no role)
- **Remove outdoor**, button
- **Tags**, edit text

## Emails (`text-input-taginput--emails`)

### As rendered

- "Recipients thea@aether.photo" — plain text (no role)
- **Remove thea@aether.photo**, button
- "ian@aether.photo" — plain text (no role)
- **Remove ian@aether.photo**, button
- "mina@aether.photo" — plain text (no role)
- **Remove mina@aether.photo**, button
- **Recipients**, edit text
- "Separate addresses with a comma or press Enter. Removed not-an-email" — plain text (no role)
- "Try pasting: thea@aether.photo, ian@aether.photo; not-an-email, Mina@Aether.photo" — plain text (no role)

## Max (`text-input-taginput--max`)

### As rendered

- "Keywords golden hour" — plain text (no role)
- **Remove golden hour**, button
- "coast" — plain text (no role)
- **Remove coast**, button
- **Keywords**, edit text
- "Keywords for this photo · 2 of 3 Removed sunset" — plain text (no role)

## Read Only And Disabled (`text-input-taginput--read-only-and-disabled`)

### As rendered

- "Tags wedding outdoor Tags wedding outdoor" — plain text (no role)
- **Tags**, edit text, dimmed

## Sizes (`text-input-taginput--sizes`)

### As rendered

- "Tags wedding" — plain text (no role)
- **Remove wedding**, button
- "outdoor" — plain text (no role)
- **Remove outdoor**, button
- **Tags**, edit text

## Space Separated (`text-input-taginput--space-separated`)

### As rendered

- "Tags react" — plain text (no role)
- **Remove react**, button
- "tokens" — plain text (no role)
- **Remove tokens**, button
- **Tags**, edit text

## Test: interactions (`text-input-taginput--test-interactions`)

### As rendered

- "Tags wedding" — plain text (no role)
- **Remove wedding**, button
- "portrait" — plain text (no role)
- **Remove portrait**, button
- "blue" — plain text (no role)
- **Remove blue**, button
- **Tags**, edit text
- "Added blue" — plain text (no role)

## With Error (`text-input-taginput--with-error`)

### As rendered

- "Recipients" — plain text (no role)
- **Recipients**, edit text, invalid
- "Add at least one recipient." — plain text (no role)

## With Label (`text-input-taginput--with-label`)

### As rendered

- "Photo keywords golden hour" — plain text (no role)
- **Remove golden hour**, button
- **Photo keywords**, edit text
- "Press Enter or comma to add a keyword." — plain text (no role)
