# FeedbackWidget: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`status-feedback-feedbackwidget--default`)

### As rendered

- **Was this page helpful?**, region
- "Was this page helpful?" — plain text (no role)
- **Yes**, button
- **No**, button
- "No events yet" — plain text (no role)

## End Of Article (`status-feedback-feedbackwidget--end-of-article`)

### As rendered

- **Moving a gallery to another studio**, heading, level 2
- "A move copies the gallery, its originals and print licenses, then switches the client portal over once every file checks out." — plain text (no role)
- **Was this page helpful?**, region
- "Was this page helpful?" — plain text (no role)
- **Yes**, button
- **No**, button

## Test: interactions (`status-feedback-feedbackwidget--test-interactions`)

### As rendered

- **Was this page helpful?**, region
- "Was this page helpful?" — plain text (no role)
- **Yes**, button, pressed
- **No**, button
- "Thanks for your feedback." — plain text (no role)
- "onVote: no onSubmit: {\"vote\":\"no\",\"reasons\":[\"Inaccurate\"],\"comment\":\"Missing a CLI example\"} onVote: yes" — plain text (no role)

## Under An Answer (`status-feedback-feedbackwidget--under-an-answer`)

### As rendered

- **Did this answer help?**, region
- "Did this answer help?" — plain text (no role)
- **Yes**, button, pressed
- **No**, button
- "Thanks for your feedback." — plain text (no role)
