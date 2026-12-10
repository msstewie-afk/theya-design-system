# PromptArea: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Busy (`ai-chat-promptarea--busy`)

### As rendered

- **Response finished.**, polite announcement
- **Message**, edit text
- "Summarize last week's incidents" — plain text (no role)
- **Send**, button

## Default (`ai-chat-promptarea--default`)

### As rendered

- **Message**, edit text
- **Send**, button, dimmed

## Disabled (`ai-chat-promptarea--disabled`)

### As rendered

- **Message**, edit text, dimmed
- "You cannot edit this right now" — plain text (no role)
- **Send**, button, dimmed

## Edit last message (Up arrow) (`ai-chat-promptarea--edit-last-message`)

### As rendered

- **Message**, edit text
- **Send**, button, dimmed
- "Last sent: Create a client gallery for the Selene Weddings shoot now — press Up in the empty field above to edit it again." — plain text (no role)

## Test: interactions (`ai-chat-promptarea--test-interactions`)

### As rendered

- **Message**, edit text
- **Send**, button, dimmed
- (no name), list
- **sent: Hello world**, list item

## With attachments (`ai-chat-promptarea--with-attachments`)

### As rendered

- "setup.exe File type not allowed" — plain text (no role)
- **Remove setup.exe**, button
- "brief.pdf 4 B" — plain text (no role)
- **Remove brief.pdf**, button
- "notes.json 2 B" — plain text (no role)
- **Remove notes.json**, button
- **Message**, edit text
- **Attach a file**, button
- **Send**, button, dimmed

## With character limit (`ai-chat-promptarea--with-character-limit`)

### As rendered

- **Message**, edit text, invalid
- "This message is getting long enough to approach the character limit set on this field and a bit more plus quite a lot more text" — plain text (no role)
- "127/120" — plain text (no role)
- **Send**, button, dimmed
- **Message exceeds the 120-character limit (127/120).**, announced at once

## With context pills (`ai-chat-promptarea--with-context-pills`)

### As rendered

- "pricing.tsx" — plain text (no role)
- **Remove pricing.tsx**, button
- "Q3 roadmap doc" — plain text (no role)
- **Remove Q3 roadmap doc**, button
- **Message**, edit text
- **Send**, button, dimmed

## With Mentions (`ai-chat-promptarea--with-mentions`)

### As rendered

- **Message**, edit text
- "Ask @marcus @" — plain text (no role)
- **Send**, button

## With model picker (`ai-chat-promptarea--with-model-picker`)

### As rendered

- **Message**, edit text
- **Send**, button, dimmed
- **Model**, combo box, collapsed

### Focus combobox "Model", press ArrowDown

- **Model**, list box
- **Opus**, option
- **Sonnet**, option, selected
- **Haiku**, option

### Type "zqxjv"

- **Message**, edit text
- **Send**, button, dimmed
- **Model**, combo box, collapsed

## With recent prompts (`ai-chat-promptarea--with-recent-prompts`)

### As rendered

- **Message**, edit text
- **Recent prompts**, button
- **Send**, button, dimmed

### Focus button "Recent prompts", press Enter

- **Recent prompts**, menu
- **Create a client gallery for the Selene Weddings shoot**, menu item
- **Summarize last week's client feedback**, menu item
- **Draft a delivery email for Rhea Okafor**, menu item

## With slash commands (`ai-chat-promptarea--with-slash-commands`)

### As rendered

- **Message**, edit text
- "/translate see a/b" — plain text (no role)
- **Send**, button

## With suggested prompts (`ai-chat-promptarea--with-suggested-prompts`)

### As rendered

- **Message**, edit text
- **Send**, button, dimmed
- **Summarize this document**, button
- **Draft a follow-up email**, button
- **Explain this error**, button

## With tool toggles (`ai-chat-promptarea--with-tool-toggles`)

### As rendered

- **Message**, edit text
- **Web search**, button
- **Extended thinking**, button
- **Send**, button, dimmed

## With voice input (`ai-chat-promptarea--with-voice-input`)

### As rendered

- **Message**, edit text
- **Start voice input**, button
- **Send**, button, dimmed
