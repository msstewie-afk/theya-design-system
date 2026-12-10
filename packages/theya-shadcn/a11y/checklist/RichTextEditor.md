# RichTextEditor: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Basic (`text-input-richtexteditor--basic`)

### As rendered

- "Reply" — plain text (no role)
- **Formatting**, toolbar
- **Bold**, button
- **Italic**, button
- **Link**, button
- (no name), separator
- **Bulleted list**, button
- **Numbered list**, button
- **Reply**, edit text
- "Write a reply…" — plain text (no role)

### Focus button "Link", press Enter

- "Reply" — plain text (no role)
- **Formatting**, toolbar
- **Bold**, button
- **Italic**, button
- **Link**, button, expanded
- (no name), separator
- **Bulleted list**, button
- **Numbered list**, button
- **Reply**, edit text
- "Write a reply…" — plain text (no role)
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button

## Controlled (`text-input-richtexteditor--controlled`)

### As rendered

- "Template" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button
- **Redo**, button, dimmed
- **Template**, edit text
- "Write the announcement…" — plain text (no role)
- "html" — plain text (no role)
- **Copy code**, button
- "(empty)" — plain text (no role)
- **Update**, polite announcement

### Focus button "Text style: Paragraph", press Enter

- **Update**, polite announcement
- **paragraph**, menu item radio, checked
- **heading2**, menu item radio
- **heading3**, menu item radio

### Focus button "Link", press Enter

- "Template" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button, expanded
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button
- **Redo**, button, dimmed
- **Template**, edit text
- "Write the announcement…" — plain text (no role)
- "html" — plain text (no role)
- **Copy code**, button
- "(empty)" — plain text (no role)
- **Update**, polite announcement
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button

## Default (`text-input-richtexteditor--default`)

### As rendered

- "Announcement" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Announcement**, edit text
- **Scheduled maintenance**, heading, level 2
- "On" — plain text (no role)
- "October 12, 02:00–04:00 UTC" — plain text (no role)
- "we're moving the" — plain text (no role)
- "Mnemosyne" — plain text (no role)
- "archive to new storage." — plain text (no role)
- (no name), list
- (no name), list item
- "Galleries stay online; uploads may pause for up to 30 seconds." — plain text (no role)
- "Exports started during the window finish as usual." — plain text (no role)
- "Questions? See the" — plain text (no role)
- **status page**, link
- "." — plain text (no role)

### Focus button "Text style: Heading 2", press Enter

- **paragraph**, menu item radio
- **heading2**, menu item radio, checked
- **heading3**, menu item radio

### Focus button "Link", press Enter

- "Announcement" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button, expanded
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Announcement**, edit text
- **Scheduled maintenance**, heading, level 2
- "On" — plain text (no role)
- "October 12, 02:00–04:00 UTC" — plain text (no role)
- "we're moving the" — plain text (no role)
- "Mnemosyne" — plain text (no role)
- "archive to new storage." — plain text (no role)
- (no name), list
- (no name), list item
- "Galleries stay online; uploads may pause for up to 30 seconds." — plain text (no role)
- "Exports started during the window finish as usual." — plain text (no role)
- "Questions? See the" — plain text (no role)
- **status page**, link
- "." — plain text (no role)
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button

## Disabled (`text-input-richtexteditor--disabled`)

### As rendered

- "Announcement" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button, dimmed
- **Italic**, button, dimmed
- **Underline**, button, dimmed
- **Strikethrough**, button, dimmed
- **Inline code**, button, dimmed
- **Link**, button, dimmed
- **Bulleted list**, button, dimmed
- **Numbered list**, button, dimmed
- **Quote**, button, dimmed
- **Code block**, button, dimmed
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Announcement**, edit text, dimmed
- **Scheduled maintenance**, heading, level 2
- "On" — plain text (no role)
- "October 12, 02:00–04:00 UTC" — plain text (no role)
- "we're moving the" — plain text (no role)
- "Mnemosyne" — plain text (no role)
- "archive to new storage." — plain text (no role)
- (no name), list
- (no name), list item
- "Galleries stay online; uploads may pause for up to 30 seconds." — plain text (no role)
- "Exports started during the window finish as usual." — plain text (no role)
- "Questions? See the" — plain text (no role)
- **status page**, link, dimmed
- "." — plain text (no role)

## Empty (`text-input-richtexteditor--empty`)

### As rendered

- "Description" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Description**, edit text
- "Describe the product…" — plain text (no role)
- "Shown on the public product page." — plain text (no role)

### Focus button "Text style: Paragraph", press Enter

- **paragraph**, menu item radio, checked
- **heading2**, menu item radio
- **heading3**, menu item radio

### Focus button "Link", press Enter

- "Description" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button, expanded
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Description**, edit text
- "Describe the product…" — plain text (no role)
- "Shown on the public product page." — plain text (no role)
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button

## Invalid (`text-input-richtexteditor--invalid`)

### As rendered

- "Release notes" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Release notes**, edit text, invalid
- "Write the announcement…" — plain text (no role)
- "Release notes are required." — plain text (no role)

### Focus button "Text style: Paragraph", press Enter

- **paragraph**, menu item radio, checked
- **heading2**, menu item radio
- **heading3**, menu item radio

### Focus button "Link", press Enter

- "Release notes" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button, expanded
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Release notes**, edit text, invalid
- "Write the announcement…" — plain text (no role)
- "Release notes are required." — plain text (no role)
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button

## Max height (`text-input-richtexteditor--max-height`)

### As rendered

- "Announcement" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Announcement**, edit text
- **Scheduled maintenance**, heading, level 2
- "On" — plain text (no role)
- "October 12, 02:00–04:00 UTC" — plain text (no role)
- "we're moving the" — plain text (no role)
- "Mnemosyne" — plain text (no role)
- "archive to new storage." — plain text (no role)
- (no name), list
- (no name), list item
- "Galleries stay online; uploads may pause for up to 30 seconds." — plain text (no role)
- "Exports started during the window finish as usual." — plain text (no role)
- "Questions? See the" — plain text (no role)
- **status page**, link
- "." — plain text (no role)

### Focus button "Text style: Heading 2", press Enter

- **paragraph**, menu item radio
- **heading2**, menu item radio, checked
- **heading3**, menu item radio

### Focus button "Link", press Enter

- "Announcement" — plain text (no role)
- **Formatting**, toolbar
- (no name), separator
- **Bold**, button
- **Italic**, button
- **Underline**, button
- **Strikethrough**, button
- **Inline code**, button
- **Link**, button, expanded
- **Bulleted list**, button
- **Numbered list**, button
- **Quote**, button
- **Code block**, button
- **Undo**, button, dimmed
- **Redo**, button, dimmed
- **Announcement**, edit text
- **Scheduled maintenance**, heading, level 2
- "On" — plain text (no role)
- "October 12, 02:00–04:00 UTC" — plain text (no role)
- "we're moving the" — plain text (no role)
- "Mnemosyne" — plain text (no role)
- "archive to new storage." — plain text (no role)
- (no name), list
- (no name), list item
- "Galleries stay online; uploads may pause for up to 30 seconds." — plain text (no role)
- "Exports started during the window finish as usual." — plain text (no role)
- "Questions? See the" — plain text (no role)
- **status page**, link
- "." — plain text (no role)
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button

## With limit (`text-input-richtexteditor--with-limit`)

### As rendered

- "Status update" — plain text (no role)
- **Formatting**, toolbar
- **Bold**, button
- **Italic**, button
- **Link**, button
- **Status update**, edit text
- "Exports are back to normal after the 14:10 incident. Thanks!" — plain text (no role)
- "60/280 characters" — plain text (no role)

### Focus button "Link", press Enter

- "Status update" — plain text (no role)
- **Formatting**, toolbar
- **Bold**, button
- **Italic**, button
- **Link**, button, expanded
- **Status update**, edit text
- "Exports are back to normal after the 14:10 incident. Thanks!" — plain text (no role)
- "60/280 characters" — plain text (no role)
- **Link**, dialog
- "URL" — plain text (no role)
- **URL**, edit text
- **Add link**, button
