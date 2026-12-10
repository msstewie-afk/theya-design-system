# ArcStage: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Bottom Start (`patterns-landing-arcstage--bottom-start`)

### As rendered

- **Dishes by stage**, group
- **White fish with mashed potato**, image

## With Stage Chips (`patterns-landing-arcstage--with-stage-chips`)

### As rendered

- **Dishes by stage**, group
- **Salmon, rice and greens**, image
- **Stage**, tab list
- **Gentle**, tab
- **Expanding**, tab
- **Back to normal**, tab, selected
- **Pause the dishes**, button
- **Back to normal**, tabpanel
