# Alert: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Closable Notice (`status-feedback-alert--closable-notice`)

### As rendered

- "Archive moved to Mnemosyne Nightly archiving now runs at 03:00 UTC. Existing schedules are unchanged." — plain text (no role)
- **Dismiss alert**, button

## Default (`status-feedback-alert--default`)

### As rendered

- "Scheduled maintenance Client portals will be read-only from 02:00 to 02:30 UTC. No action needed." — plain text (no role)

## Live, on action (`status-feedback-alert--live-on-action`)

### As rendered

- **Reset**, button
- **Archive gallery**, button
- **Archive gallery (fails)**, button

## Notice with buttons (`status-feedback-alert--notice-with-buttons`)

### As rendered

- "Scheduled maintenance Client portals go read-only at 02:00 UTC for 30 minutes. Galleries stay viewable." — plain text (no role)
- **Review window**, button
- **Reschedule**, button
- **Remind me later**, button
- **Dismiss alert**, button
- "New studio available Studio L4 is now open for bookings and new galleries." — plain text (no role)
- **Create gallery**, button
- **Compare studios**, button
- "License issued GOLDEN_0907.tif is licensed for web use for 12 months and renews automatically." — plain text (no role)
- **View license**, button
- **Copy license ID**, button
- **Manage renewals**, button
- "Storage almost full Helios Studio is at 92% of its 384 GB quota. Uploads fail once it is full." — plain text (no role)
- **Add storage**, button
- **View usage**, button
- "Export failed L4_moonrise.raw couldn't be converted. The file may be damaged." — plain text (no role)
- **Retry export**, button
- **Open export log**, button
- **Contact support**, button

## Shadow (`status-feedback-alert--shadow`)

### As rendered

- "New feature available Try out the new dashboard layout." — plain text (no role)

## Stripe (`status-feedback-alert--stripe`)

### As rendered

- "Maintenance scheduled Client portals may be unavailable Sunday 2am–4am UTC. Gallery published Your client can now view and download the photos. Approaching quota You're at 90% of your storage limit. Export failed 3 files couldn't be processed. Check the export log for details." — plain text (no role)

## Tone Set (`status-feedback-alert--tone-set`)

### As rendered

- "Heads up This is a default alert. Maintenance scheduled Client portals may be unavailable Sunday 2am–4am UTC. Gallery published Your client can now view and download the photos. Approaching quota You're at 90% of your storage limit. Export failed 3 files couldn't be processed. Check the export log for details." — plain text (no role)
