# Skeleton: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Block Forms (`status-feedback-skeleton--block-forms`)

### As rendered

- "Avatar Thumbnail Text line Button" — plain text (no role)

## Default (`status-feedback-skeleton--default`)

### As rendered

- (nothing announced)

## Loading tile (`status-feedback-skeleton--loading-tile`)

### As rendered

- **Loading gallery**, polite announcement

## Paragraph Placeholder (`status-feedback-skeleton--paragraph-placeholder`)

### As rendered

- (nothing announced)

## Profile Line (`status-feedback-skeleton--profile-line`)

### As rendered

- (nothing announced)
