# Reveal: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`motion-reveal--default`)

### As rendered

- "Scroll down ↓" — plain text (no role)
- "Archived every hour" — plain text (no role)
- "Restore any album to a point in the last 30 days." — plain text (no role)

## Effects (`motion-reveal--effects`)

### As rendered

- "Scroll down ↓" — plain text (no role)
- "rise" — plain text (no role)
- "fade" — plain text (no role)
- "scale" — plain text (no role)
- "blur" — plain text (no role)

## Staggered (`motion-reveal--staggered`)

### As rendered

- "Scroll down ↓" — plain text (no role)
- "A license with every download" — plain text (no role)
- "Daily archive, kept 30 days" — plain text (no role)
- "Client portal in one click" — plain text (no role)
- "Support that answers in minutes" — plain text (no role)
