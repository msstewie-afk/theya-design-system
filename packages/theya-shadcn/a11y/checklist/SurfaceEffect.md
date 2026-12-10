# SurfaceEffect: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## All Effects (`motion-surfaceeffect--all-effects`)

### As rendered

- "spotlight" — plain text (no role)
- "Client galleries, print licenses and an archive for every shoot." — plain text (no role)
- "beam" — plain text (no role)
- "tilt" — plain text (no role)
- "shine" — plain text (no role)
- "lift" — plain text (no role)

## Aurora behind a hero (`motion-surfaceeffect--aurora-hero`)

### As rendered

- **Galleries that get out of the way**, heading, level 2
- "Galleries, clients and the archive in one place — set up in minutes." — plain text (no role)

## Default (`motion-surfaceeffect--default`)

### As rendered

- "Pro plan" — plain text (no role)
- "Client galleries, print licenses and an archive for every shoot." — plain text (no role)

## Reveal (`motion-surfaceeffect--reveal`)

### As rendered

- **Blue silk drift**, image
