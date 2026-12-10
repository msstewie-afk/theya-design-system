# Stat: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Change (`data-stat--change`)

### As rendered

- **Downloads / week**, group
- "Downloads / week 2,140" — plain text (no role)
- "increased: +12% vs last week" — plain text (no role)

## Change Directions (`data-stat--change-directions`)

### As rendered

- **Downloads / week**, group
- "Downloads / week 2,140" — plain text (no role)
- "increased: +12%" — plain text (no role)
- **Failed deliveries**, group
- "Failed deliveries 0.4%" — plain text (no role)
- "decreased: -0.2 pts" — plain text (no role)
- **Active studios**, group
- "Active studios 6" — plain text (no role)
- "no change: no change" — plain text (no role)

## Color Tones (`data-stat--color-tones`)

### As rendered

- **Delivered galleries**, group
- **Needs attention**, group
- **Failed exports**, group
- **Archived**, group
- **Exporting**, group
- **Syncing to archive**, group

## Default (`data-stat--default`)

### As rendered

- **Active galleries**, group

## Lengthy figure (`data-stat--lengthy-figure`)

### As rendered

- **Archive size, bytes**, group

## Meaningful Tone Text (`data-stat--meaningful-tone-text`)

### As rendered

- **Licenses expiring**, group
- "Licenses expiring renew within 14 days: 3" — plain text (no role)
- "increased: 2 more than last month" — plain text (no role)

## Metrics strip (`data-stat--metrics-strip`)

### As rendered

- **Total galleries**, group
- "Total galleries 128" — plain text (no role)
- "increased: +4 this week" — plain text (no role)
- **Active**, group
- "Active healthy: 119" — plain text (no role)
- "increased: +3" — plain text (no role)
- **Needs attention**, group
- "Needs attention needs attention: 9" — plain text (no role)
- "increased: 2 more" — plain text (no role)
- **Licenses**, group
- "Licenses 142" — plain text (no role)
- "no change: no change" — plain text (no role)

## Mixed value (`data-stat--mixed-value`)

### As rendered

- **Client portal**, group

## Plain inside Card (`data-stat--plain-inside-card`)

### As rendered

- "Nested, default variant" — plain text (no role)
- **Photos awaiting selects**, group
- "Nested, plain variant" — plain text (no role)

## Tone Dot (`data-stat--tone-dot`)

### As rendered

- **Galleries awaiting review**, group

## Tone glyph (`data-stat--tone-glyph`)

### As rendered

- **Galleries awaiting review**, group
