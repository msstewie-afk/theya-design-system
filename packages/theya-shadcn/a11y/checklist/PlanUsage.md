# PlanUsage: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-planusage--default`)

### As rendered

- **Billing & usage**, heading, level 2
- "Current plan Pro" — plain text (no role)
- "$79 / mo Renews Jul 1, 2026" — plain text (no role)
- **Upgrade plan**, button
- **Billing at a glance**, region
- **Billing at a glance**, heading, level 3
- **Current spend**, group
- "Current spend $79.00" — plain text (no role)
- "no change: This billing period" — plain text (no role)
- **Next invoice**, group
- "Next invoice includes overage: $112.40" — plain text (no role)
- "no change: Due Jul 1, 2026" — plain text (no role)
- **Galleries**, group
- "Galleries within plan: 9 of 12" — plain text (no role)
- "no change: Included in plan" — plain text (no role)
- **Usage this period**, heading, level 3
- "Metered against your plan quota 2 metered Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage 288 GB of 384 GB (75%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 148 GB**, list item
- **Edits 76 GB**, list item
- **Archive 48 GB**, list item
- **Exports 16 GB**, list item
- **Recent invoices**, heading, level 3
- "Your latest billing statements" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Invoice Date Amount Status**, row
- **Invoice**, column header
- **Date**, column header
- **Amount**, column header
- **Status**, column header
- **inv-2026-006 Jun 1, 2026 $79.00 Due**, row
- **inv-2026-006**, cell
- **Jun 1, 2026**, cell
- **$79.00**, cell
- **Due**, cell
- **inv-2026-005 May 1, 2026 $79.00 Paid**, row
- **inv-2026-005**, cell
- **May 1, 2026**, cell
- **Paid**, cell
- **inv-2026-004 Apr 1, 2026 $94.20 Paid**, row
- **inv-2026-004**, cell
- **Apr 1, 2026**, cell
- **$94.20**, cell
- **inv-2026-003 Mar 1, 2026 $79.00 Failed**, row
- **inv-2026-003**, cell
- **Mar 1, 2026**, cell
- **Failed**, cell
- **inv-2026-002 Feb 1, 2026 $79.00 Paid**, row
- **inv-2026-002**, cell
- **Feb 1, 2026**, cell

## Near Limit (`patterns-app-planusage--near-limit`)

### As rendered

- **Billing & usage**, heading, level 2
- "Current plan Pro" — plain text (no role)
- "$79 / mo Renews Jul 1, 2026" — plain text (no role)
- **Upgrade plan**, button
- **Billing at a glance**, region
- **Billing at a glance**, heading, level 3
- **Current spend**, group
- "Current spend $79.00" — plain text (no role)
- "no change: This billing period" — plain text (no role)
- **Next invoice**, group
- "Next invoice includes overage: $112.40" — plain text (no role)
- "no change: Due Jul 1, 2026" — plain text (no role)
- **Galleries**, group
- "Galleries within plan: 9 of 12" — plain text (no role)
- "no change: Included in plan" — plain text (no role)
- **Usage this period**, heading, level 3
- "Metered against your plan quota 3 metered Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage 9.2 GB of 10 GB (92%, near limit)" — plain text (no role)
- "Client seats 4 of 10 (40%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 148 GB**, list item
- **Edits 76 GB**, list item
- **Archive 48 GB**, list item
- **Exports 16 GB**, list item
- **Recent invoices**, heading, level 3
- "Your latest billing statements" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Invoice Date Amount Status**, row
- **Invoice**, column header
- **Date**, column header
- **Amount**, column header
- **Status**, column header
- **inv-2026-006 Jun 1, 2026 $79.00 Due**, row
- **inv-2026-006**, cell
- **Jun 1, 2026**, cell
- **$79.00**, cell
- **Due**, cell
- **inv-2026-005 May 1, 2026 $79.00 Paid**, row
- **inv-2026-005**, cell
- **May 1, 2026**, cell
- **Paid**, cell
- **inv-2026-004 Apr 1, 2026 $94.20 Paid**, row
- **inv-2026-004**, cell
- **Apr 1, 2026**, cell
- **$94.20**, cell
- **inv-2026-003 Mar 1, 2026 $79.00 Failed**, row
- **inv-2026-003**, cell
- **Mar 1, 2026**, cell
- **Failed**, cell
- **inv-2026-002 Feb 1, 2026 $79.00 Paid**, row
- **inv-2026-002**, cell
- **Feb 1, 2026**, cell

## No Invoices (`patterns-app-planusage--no-invoices`)

### As rendered

- **Billing & usage**, heading, level 2
- "Current plan Pro" — plain text (no role)
- "$79 / mo Renews Jul 1, 2026" — plain text (no role)
- **Upgrade plan**, button
- **Billing at a glance**, region
- **Billing at a glance**, heading, level 3
- **Current spend**, group
- "Current spend $79.00" — plain text (no role)
- "no change: This billing period" — plain text (no role)
- **Next invoice**, group
- "Next invoice includes overage: $112.40" — plain text (no role)
- "no change: Due Jul 1, 2026" — plain text (no role)
- **Galleries**, group
- "Galleries within plan: 9 of 12" — plain text (no role)
- "no change: Included in plan" — plain text (no role)
- **Usage this period**, heading, level 3
- "Metered against your plan quota 2 metered Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage 288 GB of 384 GB (75%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 148 GB**, list item
- **Edits 76 GB**, list item
- **Archive 48 GB**, list item
- **Exports 16 GB**, list item

## Phone (`patterns-app-planusage--phone`)

### As rendered

- **Billing & usage**, heading, level 2
- "Current plan Pro" — plain text (no role)
- "$79 / mo Renews Jul 1, 2026" — plain text (no role)
- **Upgrade plan**, button
- **Billing at a glance**, region
- **Billing at a glance**, heading, level 3
- **Current spend**, group
- "Current spend $79.00" — plain text (no role)
- "no change: This billing period" — plain text (no role)
- **Next invoice**, group
- "Next invoice includes overage: $112.40" — plain text (no role)
- "no change: Due Jul 1, 2026" — plain text (no role)
- **Galleries**, group
- "Galleries within plan: 9 of 12" — plain text (no role)
- "no change: Included in plan" — plain text (no role)
- **Usage this period**, heading, level 3
- "Metered against your plan quota 2 metered Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage 288 GB of 384 GB (75%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 148 GB**, list item
- **Edits 76 GB**, list item
- **Archive 48 GB**, list item
- **Exports 16 GB**, list item
- **Recent invoices**, heading, level 3
- "Your latest billing statements" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Invoice Date Amount Status**, row
- **Invoice**, column header
- **Date**, column header
- **Amount**, column header
- **Status**, column header
- **inv-2026-006 Jun 1, 2026 $79.00 Due**, row
- **inv-2026-006**, cell
- **Jun 1, 2026**, cell
- **$79.00**, cell
- **Due**, cell
- **inv-2026-005 May 1, 2026 $79.00 Paid**, row
- **inv-2026-005**, cell
- **May 1, 2026**, cell
- **Paid**, cell
- **inv-2026-004 Apr 1, 2026 $94.20 Paid**, row
- **inv-2026-004**, cell
- **Apr 1, 2026**, cell
- **$94.20**, cell
- **inv-2026-003 Mar 1, 2026 $79.00 Failed**, row
- **inv-2026-003**, cell
- **Mar 1, 2026**, cell
- **Failed**, cell
- **inv-2026-002 Feb 1, 2026 $79.00 Paid**, row
- **inv-2026-002**, cell
- **Feb 1, 2026**, cell

## Test Interactions (`patterns-app-planusage--test-interactions`)

### As rendered

- **Billing & usage**, heading, level 2
- "Current plan Pro" — plain text (no role)
- "$79 / mo Renews Jul 1, 2026" — plain text (no role)
- **Upgrade plan**, button
- **Billing at a glance**, region
- **Billing at a glance**, heading, level 3
- **Current spend**, group
- "Current spend $79.00" — plain text (no role)
- "no change: This billing period" — plain text (no role)
- **Next invoice**, group
- "Next invoice includes overage: $112.40" — plain text (no role)
- "no change: Due Jul 1, 2026" — plain text (no role)
- **Galleries**, group
- "Galleries within plan: 9 of 12" — plain text (no role)
- "no change: Included in plan" — plain text (no role)
- **Usage this period**, heading, level 3
- "Metered against your plan quota 2 metered Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage 288 GB of 384 GB (75%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 148 GB**, list item
- **Edits 76 GB**, list item
- **Archive 48 GB**, list item
- **Exports 16 GB**, list item
- **Recent invoices**, heading, level 3
- "Your latest billing statements" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Invoice Date Amount Status**, row
- **Invoice**, column header
- **Date**, column header
- **Amount**, column header
- **Status**, column header
- **inv-2026-006 Jun 1, 2026 $79.00 Due**, row
- **inv-2026-006**, cell
- **Jun 1, 2026**, cell
- **$79.00**, cell
- **Due**, cell
- **inv-2026-005 May 1, 2026 $79.00 Paid**, row
- **inv-2026-005**, cell
- **May 1, 2026**, cell
- **Paid**, cell
- **inv-2026-004 Apr 1, 2026 $94.20 Paid**, row
- **inv-2026-004**, cell
- **Apr 1, 2026**, cell
- **$94.20**, cell
- **inv-2026-003 Mar 1, 2026 $79.00 Failed**, row
- **inv-2026-003**, cell
- **Mar 1, 2026**, cell
- **Failed**, cell
- **inv-2026-002 Feb 1, 2026 $79.00 Paid**, row
- **inv-2026-002**, cell
- **Feb 1, 2026**, cell

## Without Upgrade (`patterns-app-planusage--without-upgrade`)

### As rendered

- **Billing & usage**, heading, level 2
- "Current plan Pro" — plain text (no role)
- "$79 / mo Renews Jul 1, 2026" — plain text (no role)
- **Billing at a glance**, region
- **Billing at a glance**, heading, level 3
- **Current spend**, group
- "Current spend $79.00" — plain text (no role)
- "no change: This billing period" — plain text (no role)
- **Next invoice**, group
- "Next invoice includes overage: $112.40" — plain text (no role)
- "no change: Due Jul 1, 2026" — plain text (no role)
- **Galleries**, group
- "Galleries within plan: 9 of 12" — plain text (no role)
- "no change: Included in plan" — plain text (no role)
- **Usage this period**, heading, level 3
- "Metered against your plan quota 2 metered Downloads 812 GB of 1000 GB (81%)" — plain text (no role)
- "Storage 288 GB of 384 GB (75%)" — plain text (no role)
- "Storage breakdown" — plain text (no role)
- (no name), list
- **Originals 148 GB**, list item
- **Edits 76 GB**, list item
- **Archive 48 GB**, list item
- **Exports 16 GB**, list item
- **Recent invoices**, heading, level 3
- "Your latest billing statements" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Invoice Date Amount Status**, row
- **Invoice**, column header
- **Date**, column header
- **Amount**, column header
- **Status**, column header
- **inv-2026-006 Jun 1, 2026 $79.00 Due**, row
- **inv-2026-006**, cell
- **Jun 1, 2026**, cell
- **$79.00**, cell
- **Due**, cell
- **inv-2026-005 May 1, 2026 $79.00 Paid**, row
- **inv-2026-005**, cell
- **May 1, 2026**, cell
- **Paid**, cell
- **inv-2026-004 Apr 1, 2026 $94.20 Paid**, row
- **inv-2026-004**, cell
- **Apr 1, 2026**, cell
- **$94.20**, cell
- **inv-2026-003 Mar 1, 2026 $79.00 Failed**, row
- **inv-2026-003**, cell
- **Mar 1, 2026**, cell
- **Failed**, cell
- **inv-2026-002 Feb 1, 2026 $79.00 Paid**, row
- **inv-2026-002**, cell
- **Feb 1, 2026**, cell
