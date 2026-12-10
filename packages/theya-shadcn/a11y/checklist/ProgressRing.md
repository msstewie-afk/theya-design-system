# ProgressRing: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`motion-progressring--default`)

### As rendered

- **Components generated**, progress bar

## Live Bento (`motion-progressring--live-bento`)

### As rendered

- "Fast generation Components generated this week" — plain text (no role)
- **Components generated**, progress bar
- "Cashback earned Since January" — plain text (no role)
- "$9.30 k" — plain text (no role)
- "Recent activity" — plain text (no role)
- **Recent activity**, list
- **Netflix Entertainment −$15.49**, list item
- **Apple.com Services −$2.99**, list item
- **Google Ads Advertising −$120.00**, list item
