# Prose: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Article (`layout-prose--article`)

### As rendered

- (no name), article
- **Moving a gallery to another studio**, heading, level 1
- "A move copies the gallery, its originals and its licenses to the new studio, then switches the client portal over once everything checks out. Clients keep seeing the gallery at the old address until the switch, so there is" — plain text (no role)
- "no downtime" — plain text (no role)
- "for a typical gallery." — plain text (no role)
- "Before you start, check the" — plain text (no role)
- **studio limits**, link
- "and make sure the gallery is in the archive. Press ⌘ K and type" — plain text (no role)
- "move gallery" — plain text (no role)
- "to open the flow from anywhere." — plain text (no role)
- **Before you start**, heading, level 2
- (no name), list
- **The target studio must have room for every original in the gallery.**, list item
- (no name), list item
- "Client picks and comments move with the gallery. Print orders already sent to the lab stay where they are:" — plain text (no role)
- **orders in progress finish at the old studio;**, list item
- **new orders go to the new one.**, list item
- **Scheduled deliveries pause during the copy and resume on their own.**, list item
- **Move the gallery**, heading, level 2
- "Open the gallery and go to" — plain text (no role)
- "Settings → Studio" — plain text (no role)
- "." — plain text (no role)
- "Choose" — plain text (no role)
- "Move to another studio" — plain text (no role)
- "and pick the target from the list." — plain text (no role)
- **Review the summary and start the move. You can close the page — we email you when it finishes.**, list item
- "A wedding with a few thousand RAW files can take an hour to move. Most galleries finish in under 5 minutes." — plain text (no role)
- **Doing it from the command line**, heading, level 3
- "The CLI runs the same checks and prints the plan before it changes anything:" — plain text (no role)
- "aether galleries move golden-hour \ --to selene-weddings \ --dry-run" — plain text (no role)
- **What gets copied**, heading, level 3
- (no name), table
- (no name), rowgroup
- **Item Copied Notes**, row
- **Item**, column header
- **Copied**, column header
- **Notes**, column header
- **Originals and edits Yes Incremental — only changes since the first pass are copied at switch time.**, row
- **Originals and edits**, cell
- **Yes**, cell
- **Incremental — only changes since the first pass are copied at switch time.**, cell
- **Client picks Yes Picking is paused for a few seconds during the final sync.**, row
- **Client picks**, cell
- **Picking is paused for a few seconds during the final sync.**, cell
- **Download history No Older history stays readable in the old studio for 30 days.**, row
- **Download history**, cell
- **No**, cell
- **Older history stays readable in the old studio for 30 days.**, cell
- (no name), separator
- **Still stuck?**, heading, level 4
- "Moves can be cancelled" — plain text (no role)
- "until the portal switches over. After that, start a new move back to the original studio. Last updated 2 October 2026." — plain text (no role)

## In Product Help (`layout-prose--in-product-help`)

### As rendered

- (no name), complementary
- **About API key scopes**, heading, level 3
- "A key can only do what its scopes allow. Give each integration the" — plain text (no role)
- "narrowest" — plain text (no role)
- "set it needs — you can widen it later without creating a new key." — plain text (no role)
- "read:galleries" — plain text (no role)
- "List galleries and read their settings." — plain text (no role)
- "write:exports" — plain text (no role)
- "Start and cancel exports." — plain text (no role)
- **Read the full scopes reference**, link

## Legal Page (`layout-prose--legal-page`)

### As rendered

- **Acceptable use**, heading, level 1
- "These terms describe what you may and may not publish on Aether. They apply to every gallery on your account, including drafts." — plain text (no role)
- **1. Prohibited content**, heading, level 2
- (no name), list
- (no name), list item
- "You may not publish photos that:" — plain text (no role)
- **show people who haven’t agreed to be published;**, list item
- **are sent to clients as unsolicited bulk email;**, list item
- **infringes someone else’s rights.**, list item
- **We may pause a gallery that breaks these rules after notifying the account owner, or immediately when there is an active risk to others.**, list item
- **2. Reporting a problem**, heading, level 2
- "Send reports to" — plain text (no role)
- **abuse@aether.photo**, link
- ". Include the URL and what you found; we reply within one business day." — plain text (no role)

## Rendered Markdown (`layout-prose--rendered-markdown`)

### As rendered

- **Changelog — September**, heading, level 2
- "Highlights from this month's releases. Full notes are in the" — plain text (no role)
- **release history**, link
- "." — plain text (no role)
- **New**, heading, level 3
- (no name), list
- (no name), list item
- "Gallery moves" — plain text (no role)
- "without downtime for galleries under 50 GB." — plain text (no role)
- "The CLI can now print a plan with" — plain text (no role)
- "--dry-run" — plain text (no role)
- **Fixed**, heading, level 3
- **License renewals no longer stall when a gallery has two owners.**, list item

## Sizes (`layout-prose--sizes`)

### As rendered

- **size=\"sm\"**, heading, level 2
- "Licenses renew automatically 30 days before they expire. If a renewal fails, we retry daily and" — plain text (no role)
- **notify the owner**, link
- "." — plain text (no role)
- **Renewal checks**, heading, level 3
- (no name), list
- **The client still has an active portal**, list item
- **The photos are not marked as private**, list item
- **size=\"md\"**, heading, level 2
- **size=\"lg\"**, heading, level 2

## With Components (`layout-prose--with-components`)

### As rendered

- **Rotating a leaked key**, heading, level 2
- "If a key ends up somewhere public, revoke it first and create the replacement second — the order matters." — plain text (no role)
- "Revoking is immediate Every integration using the old key stops working the moment you revoke it." — plain text (no role)
- "Then update the export plugin wherever the key is used:" — plain text (no role)
- ".env" — plain text (no role)
- **Copy code**, button
- "AETHER_API_KEY=ak_demo_replace_me" — plain text (no role)
- "When everything is green again, close the incident." — plain text (no role)
- **Revoke key**, button
- **Cancel**, button
