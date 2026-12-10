# CompletionBurst: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Busy (`motion-completionburst--busy`)

### As rendered

- (no name), polite announcement
- "Preparing your plan ." — plain text (no role)
- "Setting up your reading goals" — plain text (no role)

## Done (`motion-completionburst--done`)

### As rendered

- (no name), polite announcement
- "Your plan is ready ." — plain text (no role)
- "Twelve weeks, three sessions a week" — plain text (no role)

## Flow (`motion-completionburst--flow`)

### As rendered

- (no name), polite announcement
- "Your plan is ready ." — plain text (no role)
- "Twelve weeks, three sessions a week" — plain text (no role)
- **Start again**, button
- **Start again**, polite announcement
