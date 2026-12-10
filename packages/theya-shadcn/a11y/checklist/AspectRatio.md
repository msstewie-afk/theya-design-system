# AspectRatio: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`layout-aspectratio--default`)

### As rendered

- "16 : 9" — plain text (no role)

## Frame Shapes (`layout-aspectratio--frame-shapes`)

### As rendered

- "16 : 9 4 : 3 1 : 1" — plain text (no role)

## Gallery Thumb (`layout-aspectratio--gallery-thumb`)

### As rendered

- **Cover of the Golden hour gallery**, image

## Label Tile (`layout-aspectratio--label-tile`)

### As rendered

- "DAWN_0412.jpg" — plain text (no role)

## Video Frame (`layout-aspectratio--video-frame`)

### As rendered

- (no name), iframe
