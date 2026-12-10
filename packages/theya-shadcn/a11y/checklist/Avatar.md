# Avatar: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Badge (`labels-avatar--badge`)

### As rendered

- "AL 5" — plain text (no role)
- **Panda bot**, image
- "9+ AL AL" — plain text (no role)

## Default (`labels-avatar--default`)

### As rendered

- **Panda bot**, image

## Fallback tone (`labels-avatar--fallback-tone`)

### As rendered

- "AL Subtle AL Solid" — plain text (no role)

## Group (`labels-avatar--group`)

### As rendered

- "TM DE MO IH +5" — plain text (no role)

## Initials fallback (`labels-avatar--initials-fallback`)

### As rendered

- "AL" — plain text (no role)

## Member list (`labels-avatar--member-list`)

### As rendered

- (no name), list
- (no name), list item
- "TM" — plain text (no role)
- "Thea Marlow" — plain text (no role)
- "thea@aether.photo" — plain text (no role)
- "Active" — plain text (no role)
- "DE" — plain text (no role)
- "Dawn Ellery" — plain text (no role)
- "dawn@aether.photo" — plain text (no role)
- "Invited" — plain text (no role)
- "MO" — plain text (no role)
- "Mina Ostrova" — plain text (no role)
- "mina@aether.photo" — plain text (no role)
- "Offline" — plain text (no role)

## Outline (`labels-avatar--outline`)

### As rendered

- "AL Gradient AL Solid AL None" — plain text (no role)

## Shapes (`labels-avatar--shapes`)

### As rendered

- "AL Circle AL Square" — plain text (no role)

## Sizes (`labels-avatar--sizes`)

### As rendered

- "AL 32px AL 48px AL 64px" — plain text (no role)

## Types (`labels-avatar--types`)

### As rendered

- "Icon" — plain text (no role)
- **Panda bot**, image
- "Image AL Text" — plain text (no role)
