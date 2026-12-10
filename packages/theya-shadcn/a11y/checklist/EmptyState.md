# EmptyState: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Built from pieces (`status-feedback-emptystate--built-from-pieces`)

### As rendered

- **No exports yet**, heading, level 2
- "Exports for selene-weddings.aether.photo will appear here after the first export." — plain text (no role)
- **Start export**, button
- **View docs**, button

## Default (`status-feedback-emptystate--default`)

### As rendered

- **No galleries yet**, heading, level 2
- "Create a gallery to share photos with a client through their portal." — plain text (no role)
- **Create gallery**, button

## Filtered (`status-feedback-emptystate--filtered`)

### As rendered

- **No results**, heading, level 2
- "Try adjusting your filters or search query." — plain text (no role)
- **Clear filters**, button

## Heading alone (`status-feedback-emptystate--heading-alone`)

### As rendered

- **No exports yet**, heading, level 2

## Lengthy copy (`status-feedback-emptystate--lengthy-copy`)

### As rendered

- **No matching photos for selene-weddings.aether.photo/moonrise-over-othrys**, heading, level 2
- "Nothing matches this very specific filter. Broaden the query or clear it to see every photo in the album." — plain text (no role)
- **Clear filters**, button

## Nothing found (`status-feedback-emptystate--nothing-found`)

### As rendered

- **No licenses match Othrys Lodge**, heading, level 2
- "Try a different studio or clear the filter to see all 12 licenses." — plain text (no role)
- **Clear filters**, button

## Primary and secondary (`status-feedback-emptystate--primary-and-secondary`)

### As rendered

- **No team members yet**, heading, level 2
- "Invite a teammate, or read how roles and permissions work." — plain text (no role)
- **Invite teammate**, button
- **View docs**, button
