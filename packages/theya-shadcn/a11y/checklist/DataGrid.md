# DataGrid: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Basic (`data-datagrid--basic`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Gallery Status Studio Photos**, row
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **Golden hour Active Helios Studio 248**, row
- **Golden hour**, cell
- **Active**, cell
- **Helios Studio**, cell
- **248**, cell
- **First light Active Eos Portraits 132**, row
- **First light**, cell
- **Eos Portraits**, cell
- **132**, cell
- **Moonrise over Othrys Paused Othrys Lodge 74**, row
- **Moonrise over Othrys**, cell
- **Paused**, cell
- **Othrys Lodge**, cell
- **74**, cell
- **Blue hour Active Selene Weddings 186**, row
- **Blue hour**, cell
- **Selene Weddings**, cell
- **186**, cell

## Clickable Rows (`data-datagrid--clickable-rows`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Gallery Status Studio Photos**, row
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **View details for Golden hour**, row
- **Golden hour**, cell
- **Active**, cell
- **Helios Studio**, cell
- **248**, cell
- **View details for First light**, row
- **First light**, cell
- **Eos Portraits**, cell
- **132**, cell
- **View details for Moonrise over Othrys**, row
- **Moonrise over Othrys**, cell
- **Paused**, cell
- **Othrys Lodge**, cell
- **74**, cell
- **View details for Blue hour**, row
- **Blue hour**, cell
- **Selene Weddings**, cell
- **186**, cell

## Empty State (`data-datagrid--empty-state`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Gallery Status Studio Photos**, row
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **No galleries yet.**, row
- **No galleries yet.**, cell

## Select all in header, wrapped titles (`data-datagrid--header-select-all-wrapped-titles`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Select all on this page Gallery Open tickets Client since Status**, row
- **Select all on this page**, column header
- **Select all on this page**, checkbox
- **Gallery**, column header
- **Gallery**, button
- **Open tickets**, column header
- **Open tickets**, button
- **Client since**, column header
- **Status**, column header
- **Status**, button
- **Select Golden hour Golden hour 248 Helios Studio Active**, row
- **Select Golden hour**, cell
- **Select Golden hour**, checkbox
- **Golden hour**, cell
- **248**, cell
- **Helios Studio**, cell
- **Active**, cell
- **Select First light First light 132 Eos Portraits Active**, row
- **Select First light**, cell
- **Select First light**, checkbox
- **First light**, cell
- **132**, cell
- **Eos Portraits**, cell
- **Select Moonrise over Othrys Moonrise over Othrys 74 Othrys Lodge Paused**, row
- **Select Moonrise over Othrys**, cell
- **Select Moonrise over Othrys**, checkbox
- **Moonrise over Othrys**, cell
- **74**, cell
- **Othrys Lodge**, cell
- **Paused**, cell
- **Select Blue hour Blue hour 186 Selene Weddings Active**, row
- **Select Blue hour**, cell
- **Select Blue hour**, checkbox
- **Blue hour**, cell
- **186**, cell
- **Selene Weddings**, cell

## Loading (`data-datagrid--loading`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Gallery Status Studio Photos**, row
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button

## Paged Columns (`data-datagrid--paged-columns`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Gallery Status Studio Photos**, row
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **Golden hour Active Helios Studio 248**, row
- **Golden hour**, cell
- **Active**, cell
- **Helios Studio**, cell
- **248**, cell
- **First light Active Eos Portraits 132**, row
- **First light**, cell
- **Eos Portraits**, cell
- **132**, cell
- **Moonrise over Othrys Paused Othrys Lodge 74**, row
- **Moonrise over Othrys**, cell
- **Paused**, cell
- **Othrys Lodge**, cell
- **74**, cell
- **Blue hour Active Selene Weddings 186**, row
- **Blue hour**, cell
- **Selene Weddings**, cell
- **186**, cell

## Pinned Columns (`data-datagrid--pinned-columns`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Select all on this page Gallery Status Owner Studio Photos Actions**, row
- **Select all on this page**, column header
- **Select all on this page**, checkbox
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Owner**, column header
- **Owner**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **Actions**, column header
- **Select Golden hour Golden hour Active thea@aether.photo Helios Studio 248 Actions for Golden hour**, row
- **Select Golden hour**, cell
- **Select Golden hour**, checkbox
- **Golden hour**, cell
- **Active**, cell
- **thea@aether.photo**, cell
- **Helios Studio**, cell
- **248**, cell
- **Actions for Golden hour**, cell
- **Actions for Golden hour**, button
- **Select First light First light Active elio@aether.photo Eos Portraits 132 Actions for First light**, row
- **Select First light**, cell
- **Select First light**, checkbox
- **First light**, cell
- **elio@aether.photo**, cell
- **Eos Portraits**, cell
- **132**, cell
- **Actions for First light**, cell
- **Actions for First light**, button
- **Select Moonrise over Othrys Moonrise over Othrys Paused mina@aether.photo Othrys Lodge 74 Actions for Moonrise over Othrys**, row
- **Select Moonrise over Othrys**, cell
- **Select Moonrise over Othrys**, checkbox
- **Moonrise over Othrys**, cell
- **Paused**, cell
- **mina@aether.photo**, cell
- **Othrys Lodge**, cell
- **74**, cell
- **Actions for Moonrise over Othrys**, cell
- **Actions for Moonrise over Othrys**, button
- **Select Blue hour Blue hour Active selin@aether.photo Selene Weddings 186 Actions for Blue hour**, row
- **Select Blue hour**, cell
- **Select Blue hour**, checkbox
- **Blue hour**, cell
- **selin@aether.photo**, cell
- **Selene Weddings**, cell
- **186**, cell
- **Actions for Blue hour**, cell
- **Actions for Blue hour**, button

## Two Line Rows (`data-datagrid--two-line-rows`)

### As rendered

- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Gallery Status Studio Photos**, row
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **Golden hour thea@aether.photo Active Helios Studio 248**, row
- **Golden hour thea@aether.photo**, cell
- **Active**, cell
- **Helios Studio**, cell
- **248**, cell
- **First light elio@aether.photo Active Eos Portraits 132**, row
- **First light elio@aether.photo**, cell
- **Eos Portraits**, cell
- **132**, cell
- **Moonrise over Othrys mina@aether.photo Paused Othrys Lodge 74**, row
- **Moonrise over Othrys mina@aether.photo**, cell
- **Paused**, cell
- **Othrys Lodge**, cell
- **74**, cell
- **Blue hour selin@aether.photo Active Selene Weddings 186**, row
- **Blue hour selin@aether.photo**, cell
- **Selene Weddings**, cell
- **186**, cell

## With Selection And Row Menu (`data-datagrid--with-selection-and-row-menu`)

### As rendered

- **Select all**, checkbox
- **Galleries**, table
- "Galleries" — plain text (no role)
- (no name), rowgroup
- **Select Gallery Status Studio Photos Actions**, row
- **Select**, column header
- **Gallery**, column header
- **Gallery**, button
- **Status**, column header
- **Status**, button
- **Studio**, column header
- **Studio**, button
- **Photos**, column header
- **Photos**, button
- **Actions**, column header
- **Select Golden hour Golden hour Active Helios Studio 248 Actions for Golden hour**, row
- **Select Golden hour**, cell
- **Select Golden hour**, checkbox
- **Golden hour**, cell
- **Active**, cell
- **Helios Studio**, cell
- **248**, cell
- **Actions for Golden hour**, cell
- **Actions for Golden hour**, button
- **Select First light First light Active Eos Portraits 132 Actions for First light**, row
- **Select First light**, cell
- **Select First light**, checkbox
- **First light**, cell
- **Eos Portraits**, cell
- **132**, cell
- **Actions for First light**, cell
- **Actions for First light**, button
- **Select Moonrise over Othrys Moonrise over Othrys Paused Othrys Lodge 74 Actions for Moonrise over Othrys**, row
- **Select Moonrise over Othrys**, cell
- **Select Moonrise over Othrys**, checkbox
- **Moonrise over Othrys**, cell
- **Paused**, cell
- **Othrys Lodge**, cell
- **74**, cell
- **Actions for Moonrise over Othrys**, cell
- **Actions for Moonrise over Othrys**, button
- **Select Blue hour Blue hour Active Selene Weddings 186 Actions for Blue hour**, row
- **Select Blue hour**, cell
- **Select Blue hour**, checkbox
- **Blue hour**, cell
- **Selene Weddings**, cell
- **186**, cell
- **Actions for Blue hour**, cell
- **Actions for Blue hour**, button
