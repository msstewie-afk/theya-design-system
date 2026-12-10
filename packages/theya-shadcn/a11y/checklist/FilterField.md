# FilterField: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`search-filter-filterfield--default`)

### As rendered

- "Filter galleries" — plain text (no role)
- **Add filter**, button
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, collapsed
- **1 filter applied**, polite announcement

### Focus combobox "Filter or search…", press ArrowDown

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, expanded
- **1 filter applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Name**, option
- **Status**, option
- **Created**, option

### Type "zqxjv"

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, expanded
- **1 filter applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"azqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## Disabled (`search-filter-filterfield--disabled`)

### As rendered

- "Filter galleries" — plain text (no role)
- **Add filter**, button, dimmed
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, dimmed, collapsed
- **1 filter applied**, polite announcement

## Empty (`search-filter-filterfield--empty`)

### As rendered

- "Filter galleries" — plain text (no role)
- **Add filter**, button
- **Filter galleries**, combo box, collapsed
- **No filters applied**, polite announcement

### Focus combobox "Filter or search…", press ArrowDown

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- **Filter galleries**, combo box, expanded
- **No filters applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Name**, option
- **Status**, option
- **Created**, option

### Type "zqxjv"

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- **Filter galleries**, combo box, expanded
- **No filters applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"zqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## Filters As You Type (`search-filter-filterfield--filters-as-you-type`)

### As rendered

- "Filter audit log" — plain text (no role)
- **Add filter**, button
- **Filter audit log**, combo box, collapsed
- **No filters applied**, polite announcement
- (no name), table
- (no name), rowgroup
- **Created Severity Actor Attempts Note**, row
- **Created**, column header
- **Severity**, column header
- **Actor**, column header
- **Attempts**, column header
- **Note**, column header
- **Jul 2, 2026 critical alice.chen 7 Multiple failed sign-ins**, row
- **Jul 2, 2026**, cell
- **critical**, cell
- **alice.chen**, cell
- **7**, cell
- **Multiple failed sign-ins**, cell
- **Jul 3, 2026 warning bob.martinez 2 Password reset requested**, row
- **Jul 3, 2026**, cell
- **warning**, cell
- **bob.martinez**, cell
- **2**, cell
- **Password reset requested**, cell
- **Jul 5, 2026 info carla.diaz 0 New API key issued**, row
- **Jul 5, 2026**, cell
- **info**, cell
- **carla.diaz**, cell
- **0**, cell
- **New API key issued**, cell
- **Jul 6, 2026 critical daniel.oyelaran 12 Brute force detected**, row
- **Jul 6, 2026**, cell
- **daniel.oyelaran**, cell
- **12**, cell
- **Brute force detected**, cell
- **Jul 8, 2026 resolved elena.petrova 1 MFA re-enrolled**, row
- **Jul 8, 2026**, cell
- **resolved**, cell
- **elena.petrova**, cell
- **1**, cell
- **MFA re-enrolled**, cell
- **Jul 10, 2026 warning frank.osei 3 Unusual login location**, row
- **Jul 10, 2026**, cell
- **frank.osei**, cell
- **3**, cell
- **Unusual login location**, cell
- **Jul 12, 2026 info grace.kim 0 Role permissions updated**, row
- **Jul 12, 2026**, cell
- **grace.kim**, cell
- **Role permissions updated**, cell
- **Jul 14, 2026 critical hassan.ali 9 Account locked after repeated failures**, row
- **Jul 14, 2026**, cell
- **hassan.ali**, cell
- **9**, cell
- **Account locked after repeated failures**, cell
- **Jul 15, 2026 resolved irina.volkov 1 Session revoked**, row
- **Jul 15, 2026**, cell
- **irina.volkov**, cell
- **Session revoked**, cell
- **Jul 18, 2026 warning james.okafor 4 New device registered**, row
- **Jul 18, 2026**, cell
- **james.okafor**, cell
- **4**, cell
- **New device registered**, cell
- **Jul 20, 2026 info karolina.nowak 0 Export requested**, row
- **Jul 20, 2026**, cell
- **karolina.nowak**, cell
- **Export requested**, cell
- **Jul 22, 2026 critical liam.oconnor 15 Credential stuffing attempt**, row
- **Jul 22, 2026**, cell
- **liam.oconnor**, cell
- **15**, cell
- **Credential stuffing attempt**, cell
- "12 of 12 events shown." — plain text (no role)

### Focus combobox "Filter or search…", press ArrowDown

- "Filter audit log" — plain text (no role)
- **Add filter**, button, expanded
- **Filter audit log**, combo box, expanded
- **No filters applied**, polite announcement
- (no name), table
- (no name), rowgroup
- **Created Severity Actor Attempts Note**, row
- **Created**, column header
- **Severity**, column header
- **Actor**, column header
- **Attempts**, column header
- **Note**, column header
- **Jul 2, 2026 critical alice.chen 7 Multiple failed sign-ins**, row
- **Jul 2, 2026**, cell
- **critical**, cell
- **alice.chen**, cell
- **7**, cell
- **Multiple failed sign-ins**, cell
- **Jul 3, 2026 warning bob.martinez 2 Password reset requested**, row
- **Jul 3, 2026**, cell
- **warning**, cell
- **bob.martinez**, cell
- **2**, cell
- **Password reset requested**, cell
- **Jul 5, 2026 info carla.diaz 0 New API key issued**, row
- **Jul 5, 2026**, cell
- **info**, cell
- **carla.diaz**, cell
- **0**, cell
- **New API key issued**, cell
- **Jul 6, 2026 critical daniel.oyelaran 12 Brute force detected**, row
- **Jul 6, 2026**, cell
- **daniel.oyelaran**, cell
- **12**, cell
- **Brute force detected**, cell
- **Jul 8, 2026 resolved elena.petrova 1 MFA re-enrolled**, row
- **Jul 8, 2026**, cell
- **resolved**, cell
- **elena.petrova**, cell
- **1**, cell
- **MFA re-enrolled**, cell
- **Jul 10, 2026 warning frank.osei 3 Unusual login location**, row
- **Jul 10, 2026**, cell
- **frank.osei**, cell
- **3**, cell
- **Unusual login location**, cell
- **Jul 12, 2026 info grace.kim 0 Role permissions updated**, row
- **Jul 12, 2026**, cell
- **grace.kim**, cell
- **Role permissions updated**, cell
- **Jul 14, 2026 critical hassan.ali 9 Account locked after repeated failures**, row
- **Jul 14, 2026**, cell
- **hassan.ali**, cell
- **9**, cell
- **Account locked after repeated failures**, cell
- **Jul 15, 2026 resolved irina.volkov 1 Session revoked**, row
- **Jul 15, 2026**, cell
- **irina.volkov**, cell
- **Session revoked**, cell
- **Jul 18, 2026 warning james.okafor 4 New device registered**, row
- **Jul 18, 2026**, cell
- **james.okafor**, cell
- **4**, cell
- **New device registered**, cell
- **Jul 20, 2026 info karolina.nowak 0 Export requested**, row
- **Jul 20, 2026**, cell
- **karolina.nowak**, cell
- **Export requested**, cell
- **Jul 22, 2026 critical liam.oconnor 15 Credential stuffing attempt**, row
- **Jul 22, 2026**, cell
- **liam.oconnor**, cell
- **15**, cell
- **Credential stuffing attempt**, cell
- "12 of 12 events shown." — plain text (no role)
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Created**, option
- **Actor**, option
- **Failed attempts**, option

### Type "zqxjv"

- "Filter audit log" — plain text (no role)
- **Add filter**, button, expanded
- **Filter audit log**, combo box, expanded
- **No filters applied**, polite announcement
- (no name), table
- (no name), rowgroup
- **Created Severity Actor Attempts Note**, row
- **Created**, column header
- **Severity**, column header
- **Actor**, column header
- **Attempts**, column header
- **Note**, column header
- **Jul 2, 2026 critical alice.chen 7 Multiple failed sign-ins**, row
- **Jul 2, 2026**, cell
- **critical**, cell
- **alice.chen**, cell
- **7**, cell
- **Multiple failed sign-ins**, cell
- **Jul 3, 2026 warning bob.martinez 2 Password reset requested**, row
- **Jul 3, 2026**, cell
- **warning**, cell
- **bob.martinez**, cell
- **2**, cell
- **Password reset requested**, cell
- **Jul 5, 2026 info carla.diaz 0 New API key issued**, row
- **Jul 5, 2026**, cell
- **info**, cell
- **carla.diaz**, cell
- **0**, cell
- **New API key issued**, cell
- **Jul 6, 2026 critical daniel.oyelaran 12 Brute force detected**, row
- **Jul 6, 2026**, cell
- **daniel.oyelaran**, cell
- **12**, cell
- **Brute force detected**, cell
- **Jul 8, 2026 resolved elena.petrova 1 MFA re-enrolled**, row
- **Jul 8, 2026**, cell
- **resolved**, cell
- **elena.petrova**, cell
- **1**, cell
- **MFA re-enrolled**, cell
- **Jul 10, 2026 warning frank.osei 3 Unusual login location**, row
- **Jul 10, 2026**, cell
- **frank.osei**, cell
- **3**, cell
- **Unusual login location**, cell
- **Jul 12, 2026 info grace.kim 0 Role permissions updated**, row
- **Jul 12, 2026**, cell
- **grace.kim**, cell
- **Role permissions updated**, cell
- **Jul 14, 2026 critical hassan.ali 9 Account locked after repeated failures**, row
- **Jul 14, 2026**, cell
- **hassan.ali**, cell
- **9**, cell
- **Account locked after repeated failures**, cell
- **Jul 15, 2026 resolved irina.volkov 1 Session revoked**, row
- **Jul 15, 2026**, cell
- **irina.volkov**, cell
- **Session revoked**, cell
- **Jul 18, 2026 warning james.okafor 4 New device registered**, row
- **Jul 18, 2026**, cell
- **james.okafor**, cell
- **4**, cell
- **New device registered**, cell
- **Jul 20, 2026 info karolina.nowak 0 Export requested**, row
- **Jul 20, 2026**, cell
- **karolina.nowak**, cell
- **Export requested**, cell
- **Jul 22, 2026 critical liam.oconnor 15 Credential stuffing attempt**, row
- **Jul 22, 2026**, cell
- **liam.oconnor**, cell
- **15**, cell
- **Credential stuffing attempt**, cell
- "12 of 12 events shown." — plain text (no role)
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"zqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## Phone Width (`search-filter-filterfield--phone-width`)

### As rendered

- "Filter galleries" — plain text (no role)
- **Add filter**, button
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, collapsed
- **1 filter applied**, polite announcement

### Focus combobox "Filter or search…", press ArrowDown

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, expanded
- **1 filter applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Name**, option
- **Status**, option
- **Created**, option

### Type "zqxjv"

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- "Status: Published" — plain text (no role)
- **Filter galleries**, combo box, expanded
- **1 filter applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"azqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## Test: interactions (`search-filter-filterfield--test-interactions`)

### As rendered

- "Filter galleries" — plain text (no role)
- **Add filter**, button
- "Status: Published" — plain text (no role)
- "Status: Expired" — plain text (no role)
- **Filter galleries**, combo box, collapsed
- **2 filters applied**, polite announcement

### Focus combobox "Filter or search…", press ArrowDown

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- "Status: Published" — plain text (no role)
- "Status: Expired" — plain text (no role)
- **Filter galleries**, combo box, expanded
- **2 filters applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Name**, option
- **Status**, option
- **Created**, option

### Type "zqxjv"

- "Filter galleries" — plain text (no role)
- **Add filter**, button, expanded
- "Status: Published" — plain text (no role)
- "Status: Expired" — plain text (no role)
- **Filter galleries**, combo box, expanded
- **2 filters applied**, polite announcement
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"azqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement
