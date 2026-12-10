# Terminal: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Access Log Tail (`code-terminal--access-log-tail`)

### As rendered

- "thea@helios" — plain text (no role)
- **Connected · tailing /var/log/access.log**, polite announcement
- **Access log tail**, log

## Default (`code-terminal--default`)

### As rendered

- "thea@studio-l4" — plain text (no role)
- **Connected · ssh-ed25519 · 22ms**, polite announcement
- **Terminal output**, log

## Light Surface (`code-terminal--light-surface`)

### As rendered

- "thea@studio-l4" — plain text (no role)
- **Connected · ssh-ed25519 · 22ms**, polite announcement
- **Terminal output**, log

## Link Status (`code-terminal--link-status`)

### As rendered

- "thea@studio-l4" — plain text (no role)
- **Connected · ssh-ed25519 · 22ms**, polite announcement
- **Connection demo**, log
- **Connecting…**, polite announcement
- **Disconnected**, polite announcement

## Log Levels (`code-terminal--log-levels`)

### As rendered

- "export@helios" — plain text (no role)
- **Connecting…**, polite announcement
- **Export log**, log

## No Title Bar (`code-terminal--no-title-bar`)

### As rendered

- **Export output**, log

## Reconnect (`code-terminal--reconnect`)

### As rendered

- "thea@studio-l4" — plain text (no role)
- **Connected**, polite announcement
- **Reconnect**, button
- **studio-l4 session**, log
- **Drop the connection**, button

## Toolbar Buttons (`code-terminal--toolbar-buttons`)

### As rendered

- "export@helios" — plain text (no role)
- **Connected · 12ms**, polite announcement
- **Rerun export**, button
- **Export output**, log
