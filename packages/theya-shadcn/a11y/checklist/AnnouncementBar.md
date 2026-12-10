# AnnouncementBar: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Incident (`status-feedback-announcementbar--incident`)

### As rendered

- **Announcement**, region
- "Some exports from Selene Weddings are failing. We’re working on a fix." — plain text (no role)
- **Follow updates**, link

## Long Text On Mobile (`status-feedback-announcementbar--long-text-on-mobile`)

### As rendered

- **Announcement**, region
- "From 1 November, free plans keep archived originals for 7 days instead of 30. Upgrade to keep a longer history." — plain text (no role)
- **Compare plans**, link
- **Dismiss announcement**, button

## Maintenance (`status-feedback-announcementbar--maintenance`)

### As rendered

- **Announcement**, region
- "Scheduled maintenance on" — plain text (no role)
- "Sunday 5 Oct, 02:00–03:00 UTC" — plain text (no role)
- ". Exports are paused during the window." — plain text (no role)
- **Status page**, link
- **Dismiss announcement**, button

## New Feature (`status-feedback-announcementbar--new-feature`)

### As rendered

- **Announcement**, region
- "Client portals now show a print shop on every plan." — plain text (no role)
- **How it works**, link
- **Dismiss announcement**, button

## Remembered Dismissal (`status-feedback-announcementbar--remembered-dismissal`)

### As rendered

- **Show again**, button

## Tones (`status-feedback-announcementbar--tones`)

### As rendered

- **Announcement, filled primary**, region
- "filled · primary — Licenses now renew 30 days early." — plain text (no role)
- **Details**, link
- **Dismiss announcement**, button
- **Announcement, filled neutral**, region
- "filled · neutral — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, filled info**, region
- "filled · info — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, filled success**, region
- "filled · success — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, filled warning**, region
- "filled · warning — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, filled danger**, region
- "filled · danger — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, tonal primary**, region
- "tonal · primary — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, tonal neutral**, region
- "tonal · neutral — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, tonal info**, region
- "tonal · info — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, tonal success**, region
- "tonal · success — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, tonal warning**, region
- "tonal · warning — Licenses now renew 30 days early." — plain text (no role)
- **Announcement, tonal danger**, region
- "tonal · danger — Licenses now renew 30 days early." — plain text (no role)
