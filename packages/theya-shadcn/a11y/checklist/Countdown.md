# Countdown: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Blocks (`data-countdown--blocks`)

### As rendered

- **2 days, 4 hours, 11 minutes left**, timer

## Compact (`data-countdown--compact`)

### As rendered

- "Trial ends in" — plain text (no role)
- **Trial ends in 12 days, 4 hours, 29 minutes**, timer

## Completed (`data-countdown--completed`)

### As rendered

- "Sale has ended" — plain text (no role)

## Inline (`data-countdown--inline`)

### As rendered

- "Sale ends in" — plain text (no role)
- **Sale ends in 2 days, 4 hours, 11 minutes**, timer

## Paused (`data-countdown--paused`)

### As rendered

- **2 days, 4 hours, 12 minutes left**, timer

## Resend code (`data-countdown--resend-code`)

### As rendered

- **Resend code in**, button, dimmed
- "Resend code in" — plain text (no role)
- **available in 14 seconds**, timer

## Ring (`data-countdown--ring`)

### As rendered

- **0 seconds left**, timer
- **Restart**, button
- **Time is up**, polite announcement

## Sizes (`data-countdown--sizes`)

### As rendered

- **2 days, 4 hours, 11 minutes left**, timer

## Trim leading (`data-countdown--trim-leading`)

### As rendered

- **11 minutes left**, timer

## Urgent (`data-countdown--urgent`)

### As rendered

- "Reservation held for" — plain text (no role)
- **4 minutes left**, timer
