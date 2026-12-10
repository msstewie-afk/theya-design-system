# AvatarGroup: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`labels-avatargroup--default`)

### As rendered

- **Project collaborators**, group

## More Than Max (`labels-avatargroup--more-than-max`)

### As rendered

- **Project collaborators**, group
- "AL GH AT MH" — plain text (no role)
- **2 more**, image

## Photo avatars (`labels-avatargroup--photo-avatars`)

### As rendered

- **Reviewers**, group
- **Panda bot**, image
- "GH AT" — plain text (no role)
- **2 more**, image

## Sizes (`labels-avatargroup--sizes`)

### As rendered

- **Team, small**, group
- "AL GH AT MH" — plain text (no role)
- **2 more**, image
- **Team, medium**, group
- **Team, large**, group
