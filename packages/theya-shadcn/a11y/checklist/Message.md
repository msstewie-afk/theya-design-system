# Message: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Conversation (`ai-chat-message--conversation`)

### As rendered

- "AI Assistant 9:32 AM I can help you set up a new client portal. Which studio should it belong to? 9:33 AM Selene Weddings, it’s for the Okafor wedding. AI Got it. I will create it under Selene Weddings now." — plain text (no role)

## Default (`ai-chat-message--default`)

### As rendered

- "AI Assistant 9:32 AM I can help you set up a new client portal. Which studio should it belong to?" — plain text (no role)

## File in message (`ai-chat-message--file-in-message`)

### As rendered

- "10:04 AM export-log.txt 18 KB Here is the log from the failed export." — plain text (no role)

## Playground (`ai-chat-message--playground`)

### As rendered

- "AI Assistant 9:32 AM I can help you set up a new client portal. Which studio should it belong to?" — plain text (no role)

## Tone (`ai-chat-message--tone`)

### As rendered

- "9:33 AM Filled (default) — solid primary. 9:33 AM Tonal — lighter primary-subtle." — plain text (no role)
