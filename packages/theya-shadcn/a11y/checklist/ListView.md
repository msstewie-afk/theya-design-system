# ListView: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-listview--default`)

### As rendered

- "5 users" — plain text (no role)
- **Add filter**, button
- **Search users…**, combo box, collapsed
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **TM Thea Marlow thea@aether.photo Owner Active**, row
- **TM Thea Marlow thea@aether.photo**, cell
- **Owner**, cell
- **Active**, cell
- **IH Ian Hyde ian@aether.photo Admin Active**, row
- **IH Ian Hyde ian@aether.photo**, cell
- **Admin**, cell
- **ES Elio Sanz elio@aether.photo Member Active**, row
- **ES Elio Sanz elio@aether.photo**, cell
- **Member**, cell
- **PL Phoebe Lark phoebe@aether.photo Billing Suspended**, row
- **PL Phoebe Lark phoebe@aether.photo**, cell
- **Billing**, cell
- **Suspended**, cell
- **SA Selin Arda selin@aether.photo Member Invited**, row
- **SA Selin Arda selin@aether.photo**, cell
- **Invited**, cell

### Focus combobox "Search users…", press ArrowDown

- "5 users" — plain text (no role)
- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **TM Thea Marlow thea@aether.photo Owner Active**, row
- **TM Thea Marlow thea@aether.photo**, cell
- **Owner**, cell
- **Active**, cell
- **IH Ian Hyde ian@aether.photo Admin Active**, row
- **IH Ian Hyde ian@aether.photo**, cell
- **Admin**, cell
- **ES Elio Sanz elio@aether.photo Member Active**, row
- **ES Elio Sanz elio@aether.photo**, cell
- **Member**, cell
- **PL Phoebe Lark phoebe@aether.photo Billing Suspended**, row
- **PL Phoebe Lark phoebe@aether.photo**, cell
- **Billing**, cell
- **Suspended**, cell
- **SA Selin Arda selin@aether.photo Member Invited**, row
- **SA Selin Arda selin@aether.photo**, cell
- **Invited**, cell
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Status**, option

### Type "zqxjv"

- "0 users" — plain text (no role)
- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **No users match Try a different search, or remove a filter. Clear filters**, row
- **No users match Try a different search, or remove a filter. Clear filters**, cell
- "No users match" — plain text (no role)
- "Try a different search, or remove a filter." — plain text (no role)
- **Clear filters**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"zqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## Loading (`patterns-app-listview--loading`)

### As rendered

- **Add filter**, button
- **Search users…**, combo box, collapsed
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button

### Focus combobox "Search users…", press ArrowDown

- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Status**, option

### Type "zqxjv"

- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"zqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## Test Interactions (`patterns-app-listview--test-interactions`)

### As rendered

- "1 user" — plain text (no role)
- **Add filter**, button
- **Search users…**, combo box, collapsed
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **ES Elio Sanz elio@aether.photo Member Active**, row
- **ES Elio Sanz elio@aether.photo**, cell
- **Member**, cell
- **Active**, cell

### Focus combobox "Search users…", press ArrowDown

- "0 users" — plain text (no role)
- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **No users match Try a different search, or remove a filter. Clear filters**, row
- **No users match Try a different search, or remove a filter. Clear filters**, cell
- "No users match" — plain text (no role)
- "Try a different search, or remove a filter." — plain text (no role)
- **Clear filters**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"elioa\" Enter**, option, selected
- **No attributes.**, polite announcement

### Type "zqxjv"

- "0 users" — plain text (no role)
- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Name Role Status**, row
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **No users match Try a different search, or remove a filter. Clear filters**, row
- **No users match Try a different search, or remove a filter. Clear filters**, cell
- "No users match" — plain text (no role)
- "Try a different search, or remove a filter." — plain text (no role)
- **Clear filters**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"zqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

## With Bulk And Row Actions (`patterns-app-listview--with-bulk-and-row-actions`)

### As rendered

- **Select all**, checkbox
- "5 users" — plain text (no role)
- **Add filter**, button
- **Search users…**, combo box, collapsed
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Select Name Role Status Actions**, row
- **Select**, column header
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **Actions**, column header
- **Select Thea Marlow TM Thea Marlow thea@aether.photo Owner Active Actions for Thea Marlow**, row
- **Select Thea Marlow**, cell
- **Select Thea Marlow**, checkbox
- **TM Thea Marlow thea@aether.photo**, cell
- **Owner**, cell
- **Active**, cell
- **Actions for Thea Marlow**, cell
- **Actions for Thea Marlow**, button
- **Select Ian Hyde IH Ian Hyde ian@aether.photo Admin Active Actions for Ian Hyde**, row
- **Select Ian Hyde**, cell
- **Select Ian Hyde**, checkbox
- **IH Ian Hyde ian@aether.photo**, cell
- **Admin**, cell
- **Actions for Ian Hyde**, cell
- **Actions for Ian Hyde**, button
- **Select Elio Sanz ES Elio Sanz elio@aether.photo Member Active Actions for Elio Sanz**, row
- **Select Elio Sanz**, cell
- **Select Elio Sanz**, checkbox
- **ES Elio Sanz elio@aether.photo**, cell
- **Member**, cell
- **Actions for Elio Sanz**, cell
- **Actions for Elio Sanz**, button
- **Select Phoebe Lark PL Phoebe Lark phoebe@aether.photo Billing Suspended Actions for Phoebe Lark**, row
- **Select Phoebe Lark**, cell
- **Select Phoebe Lark**, checkbox
- **PL Phoebe Lark phoebe@aether.photo**, cell
- **Billing**, cell
- **Suspended**, cell
- **Actions for Phoebe Lark**, cell
- **Actions for Phoebe Lark**, button
- **Select Selin Arda SA Selin Arda selin@aether.photo Member Invited Actions for Selin Arda**, row
- **Select Selin Arda**, cell
- **Select Selin Arda**, checkbox
- **SA Selin Arda selin@aether.photo**, cell
- **Invited**, cell
- **Actions for Selin Arda**, cell
- **Actions for Selin Arda**, button

### Focus combobox "Search users…", press ArrowDown

- **Select all**, checkbox
- "5 users" — plain text (no role)
- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Select Name Role Status Actions**, row
- **Select**, column header
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **Actions**, column header
- **Select Thea Marlow TM Thea Marlow thea@aether.photo Owner Active Actions for Thea Marlow**, row
- **Select Thea Marlow**, cell
- **Select Thea Marlow**, checkbox
- **TM Thea Marlow thea@aether.photo**, cell
- **Owner**, cell
- **Active**, cell
- **Actions for Thea Marlow**, cell
- **Actions for Thea Marlow**, button
- **Select Ian Hyde IH Ian Hyde ian@aether.photo Admin Active Actions for Ian Hyde**, row
- **Select Ian Hyde**, cell
- **Select Ian Hyde**, checkbox
- **IH Ian Hyde ian@aether.photo**, cell
- **Admin**, cell
- **Actions for Ian Hyde**, cell
- **Actions for Ian Hyde**, button
- **Select Elio Sanz ES Elio Sanz elio@aether.photo Member Active Actions for Elio Sanz**, row
- **Select Elio Sanz**, cell
- **Select Elio Sanz**, checkbox
- **ES Elio Sanz elio@aether.photo**, cell
- **Member**, cell
- **Actions for Elio Sanz**, cell
- **Actions for Elio Sanz**, button
- **Select Phoebe Lark PL Phoebe Lark phoebe@aether.photo Billing Suspended Actions for Phoebe Lark**, row
- **Select Phoebe Lark**, cell
- **Select Phoebe Lark**, checkbox
- **PL Phoebe Lark phoebe@aether.photo**, cell
- **Billing**, cell
- **Suspended**, cell
- **Actions for Phoebe Lark**, cell
- **Actions for Phoebe Lark**, button
- **Select Selin Arda SA Selin Arda selin@aether.photo Member Invited Actions for Selin Arda**, row
- **Select Selin Arda**, cell
- **Select Selin Arda**, checkbox
- **SA Selin Arda selin@aether.photo**, cell
- **Invited**, cell
- **Actions for Selin Arda**, cell
- **Actions for Selin Arda**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"a\" Enter**, option, selected
- **Status**, option

### Type "zqxjv"

- **Select all**, checkbox
- "0 users" — plain text (no role)
- **Add filter**, button, expanded
- **Search users…**, combo box, expanded
- **No filters applied**, polite announcement
- **Users**, table
- "Users" — plain text (no role)
- (no name), rowgroup
- **Select Name Role Status Actions**, row
- **Select**, column header
- **Name**, column header
- **Name**, button
- **Role**, column header
- **Role**, button
- **Status**, column header
- **Status**, button
- **Actions**, column header
- **No users match Try a different search, or remove a filter. Clear filters**, row
- **No users match Try a different search, or remove a filter. Clear filters**, cell
- "No users match" — plain text (no role)
- "Try a different search, or remove a filter." — plain text (no role)
- **Clear filters**, button
- **Add filter**, dialog
- **Filter by…**, list box
- **Search for \"zqxjv\" Enter**, option, selected
- **No attributes.**, polite announcement

### Focus button "Actions for Thea Marlow", press Enter

- "5 users" — plain text (no role)
- **Actions for Thea Marlow**, menu
- **View profile**, menu item
- (no name), separator
- **Remove**, menu item

### Focus button "Actions for Ian Hyde", press Enter

- "5 users" — plain text (no role)
- **Actions for Ian Hyde**, menu
- **View profile**, menu item
- (no name), separator
- **Remove**, menu item
