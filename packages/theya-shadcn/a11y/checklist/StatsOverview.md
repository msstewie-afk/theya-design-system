# StatsOverview: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-statsoverview--default`)

### As rendered

- (no name), banner
- **Dashboard**, heading, level 1
- **Needs attention**, heading, level 2
- "The items most in need of action right now 3" — plain text (no role)
- (no name), list
- (no name), list item
- "Error: othrys.aether.photo" — plain text (no role)
- "Error · Client portal unreachable · 14 downloads failed" — plain text (no role)
- "Error: GOLDEN_0907.tif" — plain text (no role)
- "Error · Print license expired · 3 orders on hold" — plain text (no role)
- "Paused: selene-weddings.aether.photo" — plain text (no role)
- "Paused · Over download limit · paused yesterday" — plain text (no role)
- **View all**, button
- **Account health at a glance**, region
- **Account health at a glance**, heading, level 2
- **Active galleries**, group
- "Active galleries 9" — plain text (no role)
- "increased: +4 this month" — plain text (no role)
- **Open issues**, group
- "Open issues needs attention: 2" — plain text (no role)
- "decreased: +1 today" — plain text (no role)
- **Licenses expiring**, group
- "Licenses expiring due soon: 3" — plain text (no role)
- "no change: within 30 days" — plain text (no role)
- **Views / day**, group
- "Views / day latest day: 7.1K" — plain text (no role)
- "increased: +9% vs last week" — plain text (no role)
- "Gallery views Across all galleries · last 14 days · thousands / day Healthy" — plain text (no role)
- **Gallery views across all galleries over the last 14 days in thousands per day, rising from 5.1K on Jun 1 to a peak of 8.1K on Jun 12 and 7.1K on Jun 14 - a healthy trend.**, image
- "Usage Metered against your plan Near limit Storage 346 GB of 384 GB (90%, near limit)" — plain text (no role)
- "Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- **Originals 168 GB**, list item
- **Edits 92 GB**, list item
- **Archive 64 GB**, list item
- **Exports 22 GB**, list item
- **Free 38 GB / 384 GB**, list item
- **Recent activity**, heading, level 2
- **Recent account activity**, list
- "success:" — plain text (no role)
- "2h ago" — plain text (no role)
- "License renewed" — plain text (no role)
- "DAWN_0412.jpg · print rights, 1 year" — plain text (no role)
- "highlighted:" — plain text (no role)
- "5h ago" — plain text (no role)
- "Export finished" — plain text (no role)
- "Golden hour · 248 photos, 3.2 GB" — plain text (no role)
- "warning:" — plain text (no role)
- "yesterday" — plain text (no role)
- "Portal paused" — plain text (no role)
- "selene-weddings.aether.photo · over download limit" — plain text (no role)
- "error:" — plain text (no role)
- "2d ago" — plain text (no role)
- "Storage almost full" — plain text (no role)
- "Helios Studio · 346 GB of 384 GB used" — plain text (no role)

## Healthy (`patterns-app-statsoverview--healthy`)

### As rendered

- (no name), banner
- **Dashboard**, heading, level 1
- **Needs attention**, heading, level 2
- "Everything is healthy right now Nothing needs your attention." — plain text (no role)
- **Account health at a glance**, region
- **Account health at a glance**, heading, level 2
- **Active galleries**, group
- "Active galleries 9" — plain text (no role)
- "increased: +4 this month" — plain text (no role)
- **Open issues**, group
- "Open issues needs attention: 2" — plain text (no role)
- "decreased: +1 today" — plain text (no role)
- **Licenses expiring**, group
- "Licenses expiring due soon: 3" — plain text (no role)
- "no change: within 30 days" — plain text (no role)
- **Views / day**, group
- "Views / day latest day: 7.1K" — plain text (no role)
- "increased: +9% vs last week" — plain text (no role)
- "Gallery views Across all galleries · last 14 days · thousands / day Healthy" — plain text (no role)
- **Gallery views across all galleries over the last 14 days in thousands per day, rising from 5.1K on Jun 1 to a peak of 8.1K on Jun 12 and 7.1K on Jun 14 - a healthy trend.**, image
- "Usage Metered against your plan Near limit Storage 346 GB of 384 GB (90%, near limit)" — plain text (no role)
- "Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 168 GB**, list item
- **Edits 92 GB**, list item
- **Archive 64 GB**, list item
- **Exports 22 GB**, list item
- **Free 38 GB / 384 GB**, list item
- **Recent activity**, heading, level 2
- **Recent account activity**, list
- (no name), list item
- "success:" — plain text (no role)
- "2h ago" — plain text (no role)
- "License renewed" — plain text (no role)
- "DAWN_0412.jpg · print rights, 1 year" — plain text (no role)
- "highlighted:" — plain text (no role)
- "5h ago" — plain text (no role)
- "Export finished" — plain text (no role)
- "Golden hour · 248 photos, 3.2 GB" — plain text (no role)
- "warning:" — plain text (no role)
- "yesterday" — plain text (no role)
- "Portal paused" — plain text (no role)
- "selene-weddings.aether.photo · over download limit" — plain text (no role)
- "error:" — plain text (no role)
- "2d ago" — plain text (no role)
- "Storage almost full" — plain text (no role)
- "Helios Studio · 346 GB of 384 GB used" — plain text (no role)

## Read Only (`patterns-app-statsoverview--read-only`)

### As rendered

- (no name), banner
- **Dashboard**, heading, level 1
- **Needs attention**, heading, level 2
- "The items most in need of action right now 3" — plain text (no role)
- (no name), list
- (no name), list item
- "Error: othrys.aether.photo" — plain text (no role)
- "Error · Client portal unreachable · 14 downloads failed" — plain text (no role)
- "Error: GOLDEN_0907.tif" — plain text (no role)
- "Error · Print license expired · 3 orders on hold" — plain text (no role)
- "Paused: selene-weddings.aether.photo" — plain text (no role)
- "Paused · Over download limit · paused yesterday" — plain text (no role)
- **Account health at a glance**, region
- **Account health at a glance**, heading, level 2
- **Active galleries**, group
- "Active galleries 9" — plain text (no role)
- "increased: +4 this month" — plain text (no role)
- **Open issues**, group
- "Open issues needs attention: 2" — plain text (no role)
- "decreased: +1 today" — plain text (no role)
- **Licenses expiring**, group
- "Licenses expiring due soon: 3" — plain text (no role)
- "no change: within 30 days" — plain text (no role)
- **Views / day**, group
- "Views / day latest day: 7.1K" — plain text (no role)
- "increased: +9% vs last week" — plain text (no role)
- "Gallery views Across all galleries · last 14 days · thousands / day Healthy" — plain text (no role)
- **Gallery views across all galleries over the last 14 days in thousands per day, rising from 5.1K on Jun 1 to a peak of 8.1K on Jun 12 and 7.1K on Jun 14 - a healthy trend.**, image
- "Usage Metered against your plan Near limit Storage 346 GB of 384 GB (90%, near limit)" — plain text (no role)
- "Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- **Originals 168 GB**, list item
- **Edits 92 GB**, list item
- **Archive 64 GB**, list item
- **Exports 22 GB**, list item
- **Free 38 GB / 384 GB**, list item
- **Recent activity**, heading, level 2
- **Recent account activity**, list
- "success:" — plain text (no role)
- "2h ago" — plain text (no role)
- "License renewed" — plain text (no role)
- "DAWN_0412.jpg · print rights, 1 year" — plain text (no role)
- "highlighted:" — plain text (no role)
- "5h ago" — plain text (no role)
- "Export finished" — plain text (no role)
- "Golden hour · 248 photos, 3.2 GB" — plain text (no role)
- "warning:" — plain text (no role)
- "yesterday" — plain text (no role)
- "Portal paused" — plain text (no role)
- "selene-weddings.aether.photo · over download limit" — plain text (no role)
- "error:" — plain text (no role)
- "2d ago" — plain text (no role)
- "Storage almost full" — plain text (no role)
- "Helios Studio · 346 GB of 384 GB used" — plain text (no role)

## Test Interactions (`patterns-app-statsoverview--test-interactions`)

### As rendered

- (no name), banner
- **Dashboard**, heading, level 1
- **Needs attention**, heading, level 2
- "The items most in need of action right now 3" — plain text (no role)
- (no name), list
- (no name), list item
- "Error: othrys.aether.photo" — plain text (no role)
- "Error · Client portal unreachable · 14 downloads failed" — plain text (no role)
- "Error: GOLDEN_0907.tif" — plain text (no role)
- "Error · Print license expired · 3 orders on hold" — plain text (no role)
- "Paused: selene-weddings.aether.photo" — plain text (no role)
- "Paused · Over download limit · paused yesterday" — plain text (no role)
- **View all**, button
- **Account health at a glance**, region
- **Account health at a glance**, heading, level 2
- **Active galleries**, group
- "Active galleries 9" — plain text (no role)
- "increased: +4 this month" — plain text (no role)
- **Open issues**, group
- "Open issues needs attention: 2" — plain text (no role)
- "decreased: +1 today" — plain text (no role)
- **Licenses expiring**, group
- "Licenses expiring due soon: 3" — plain text (no role)
- "no change: within 30 days" — plain text (no role)
- **Views / day**, group
- "Views / day latest day: 7.1K" — plain text (no role)
- "increased: +9% vs last week" — plain text (no role)
- "Gallery views Across all galleries · last 14 days · thousands / day Healthy" — plain text (no role)
- **Gallery views across all galleries over the last 14 days in thousands per day, rising from 5.1K on Jun 1 to a peak of 8.1K on Jun 12 and 7.1K on Jun 14 - a healthy trend.**, image
- "Usage Metered against your plan Near limit Storage 346 GB of 384 GB (90%, near limit)" — plain text (no role)
- "Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- **Originals 168 GB**, list item
- **Edits 92 GB**, list item
- **Archive 64 GB**, list item
- **Exports 22 GB**, list item
- **Free 38 GB / 384 GB**, list item
- **Recent activity**, heading, level 2
- **Recent account activity**, list
- "success:" — plain text (no role)
- "2h ago" — plain text (no role)
- "License renewed" — plain text (no role)
- "DAWN_0412.jpg · print rights, 1 year" — plain text (no role)
- "highlighted:" — plain text (no role)
- "5h ago" — plain text (no role)
- "Export finished" — plain text (no role)
- "Golden hour · 248 photos, 3.2 GB" — plain text (no role)
- "warning:" — plain text (no role)
- "yesterday" — plain text (no role)
- "Portal paused" — plain text (no role)
- "selene-weddings.aether.photo · over download limit" — plain text (no role)
- "error:" — plain text (no role)
- "2d ago" — plain text (no role)
- "Storage almost full" — plain text (no role)
- "Helios Studio · 346 GB of 384 GB used" — plain text (no role)
