# IntegrationsSection: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Few (`patterns-landing-integrationssection--few`)

### As rendered

- **Works with the tools you already use**, region
- "Integrations" — plain text (no role)
- **Works with the tools you already use**, heading, level 2
- "Save from where you read, send to where you work." — plain text (no role)
- **Filter integrations**, tab list
- **All**, tab, selected
- **Email**, tab
- **Storage**, tab
- **All**, tabpanel
- (no name), list
- (no name), list item
- **Postbox Forward a newsletter, read it later.**, link
- **Cloudlet Keep a copy of every saved page.**, link
- **Tablebase Query your saved pages.**, list item
- **Foldr**, list item
- **Browse all integrations**, link

## Grid (`patterns-landing-integrationssection--grid`)

### As rendered

- **Works with the tools you already use**, region
- "Integrations" — plain text (no role)
- **Works with the tools you already use**, heading, level 2
- "Save from where you read, send to where you work." — plain text (no role)
- **Filter integrations**, tab list
- **All**, tab
- **Email**, tab
- **Chat**, tab, selected
- **Storage**, tab
- **Productivity**, tab
- **Chat**, tabpanel
- (no name), list
- (no name), list item
- **Driftdesk Save a link from any channel with one emoji.**, link
- **Relay Share a reading list with a team channel.**, link
- **Browse all integrations**, link

## Hub (`patterns-landing-integrationssection--hub`)

### As rendered

- **Works with the tools you already use**, region
- "Integrations" — plain text (no role)
- **Works with the tools you already use**, heading, level 2
- "Save from where you read, send to where you work." — plain text (no role)
- **Bookmarks**, image
- **Integrations**, list
- (no name), list item
- **Postbox**, link
- **Driftdesk**, link
- **Cloudlet**, link
- **Calendo**, link
- **Sheetline**, link
- **Notecraft**, link
- **Relay**, link
- **Vaultbox**, link
- **Browse all integrations**, link

## Without Filter (`patterns-landing-integrationssection--without-filter`)

### As rendered

- **Works with the tools you already use**, region
- "Integrations" — plain text (no role)
- **Works with the tools you already use**, heading, level 2
- "Save from where you read, send to where you work." — plain text (no role)
- (no name), list
- (no name), list item
- **Postbox Forward a newsletter, read it later.**, link
- **Driftdesk Save a link from any channel with one emoji.**, link
- **Cloudlet Keep a copy of every saved page.**, link
- **Calendo Block reading time on your calendar.**, link
- **Sheetline Export a folder as a table.**, link
- **Notecraft Send highlights to your notes.**, link
