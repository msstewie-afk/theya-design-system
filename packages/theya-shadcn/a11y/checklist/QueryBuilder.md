# QueryBuilder: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`search-filter-querybuilder--controlled`)

### As rendered

- **Gallery filters**, group
- "No conditions yet. Add one to start filtering." — plain text (no role)
- **Add condition**, button
- "{ \"match\": \"any\", \"conditions\": [] }" — plain text (no role)

## Default (`search-filter-querybuilder--default`)

### As rendered

- **Filter conditions**, group
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Status condition**, combo box, collapsed
- "Published" — plain text (no role)
- **Remove Published**, button
- **Status value**, combo box, collapsed
- **Open options**, button
- **Remove Status condition**, button
- **Add condition**, button

### Focus combobox "Field", press ArrowDown

- **Field**, list box
- **Name**, option
- **Photos**, option
- **Created**, option
- **Status**, option, selected

### Type "zqxjv"

- **Filter conditions**, group
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Status condition**, combo box, collapsed
- "Published" — plain text (no role)
- **Remove Published**, button
- **Status value**, combo box, collapsed
- **Open options**, button
- **Remove Status condition**, button
- **Add condition**, button

### Focus combobox "Status condition", press ArrowDown

- **Status condition**, list box
- **is**, option
- **is not**, option
- **is any of**, option, selected
- **is none of**, option

### Type "zqxjv"

- **Filter conditions**, group
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Status condition**, combo box, collapsed
- "Published" — plain text (no role)
- **Remove Published**, button
- **Status value**, combo box, collapsed
- **Open options**, button
- **Remove Status condition**, button
- **Add condition**, button

## Empty (`search-filter-querybuilder--empty`)

### As rendered

- **Filter conditions**, group
- "No conditions yet. Add one to start filtering." — plain text (no role)
- **Add condition**, button

## Ranges and types (`search-filter-querybuilder--ranges-and-types`)

### As rendered

- **Gallery filters**, group
- "Match" — plain text (no role)
- **Match type**, combo box, collapsed
- "of the following" — plain text (no role)
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Photos condition**, combo box, collapsed
- **Decrease Photos value from**, button
- **Photos value from**, stepper
- **Increase Photos value from**, button
- "and" — plain text (no role)
- **Decrease Photos value to**, button
- **Photos value to**, stepper
- **Increase Photos value to**, button
- **Remove Photos condition**, button
- **Created condition**, combo box, collapsed
- **Created value**, button
- **Remove Created condition**, button
- **Watermarked condition**, combo box, collapsed
- **Remove Watermarked condition**, button
- **Add condition**, button

### Focus combobox "Match type", press ArrowDown

- **Match type**, list box
- **all**, option
- **any**, option, selected

### Type "zqxjv"

- **Gallery filters**, group
- "Match" — plain text (no role)
- **Match type**, combo box, collapsed
- "of the following" — plain text (no role)
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Photos condition**, combo box, collapsed
- **Decrease Photos value from**, button
- **Photos value from**, stepper
- **Increase Photos value from**, button
- "and" — plain text (no role)
- **Decrease Photos value to**, button
- **Photos value to**, stepper
- **Increase Photos value to**, button
- **Remove Photos condition**, button
- **Created condition**, combo box, collapsed
- **Created value**, button
- **Remove Created condition**, button
- **Watermarked condition**, combo box, collapsed
- **Remove Watermarked condition**, button
- **Add condition**, button

### Focus combobox "Field", press ArrowDown

- **Field**, list box
- **Name**, option
- **Photos**, option, selected
- **Created**, option
- **Status**, option
- **Watermarked**, option

### Type "zqxjv"

- **Gallery filters**, group
- "Match" — plain text (no role)
- **Match type**, combo box, collapsed
- "of the following" — plain text (no role)
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Photos condition**, combo box, collapsed
- **Decrease Photos value from**, button
- **Photos value from**, stepper
- **Increase Photos value from**, button
- "and" — plain text (no role)
- **Decrease Photos value to**, button
- **Photos value to**, stepper
- **Increase Photos value to**, button
- **Remove Photos condition**, button
- **Created condition**, combo box, collapsed
- **Created value**, button
- **Remove Created condition**, button
- **Watermarked condition**, combo box, collapsed
- **Remove Watermarked condition**, button
- **Add condition**, button

### Focus button "Created value", press Enter

- **Gallery filters**, group
- "Match" — plain text (no role)
- **Match type**, combo box, collapsed
- "of the following" — plain text (no role)
- (no name), list
- (no name), list item
- **Field**, combo box, collapsed
- **Photos condition**, combo box, collapsed
- **Decrease Photos value from**, button
- **Photos value from**, stepper
- **Increase Photos value from**, button
- "and" — plain text (no role)
- **Decrease Photos value to**, button
- **Photos value to**, stepper
- **Increase Photos value to**, button
- **Remove Photos condition**, button
- **Created condition**, combo box, collapsed
- **Created value**, button, expanded
- **Remove Created condition**, button
- **Watermarked condition**, combo box, collapsed
- **Remove Watermarked condition**, button
- **Add condition**, button
- **Created value**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **January 2026**, polite announcement
- **January 2026**, grid
- (no name), rowgroup
- **Sunday, December 28th, 2025 Monday, December 29th, 2025 Tuesday, December 30th, 2025 Wednesday, December 31st, 2025 Thursday, January 1st, 2026, selected Friday, January 2nd, 2026 Saturday, January 3rd, 2026**, row
- **Sunday, December 28th, 2025**, gridcell
- **Sunday, December 28th, 2025**, button
- **Monday, December 29th, 2025**, gridcell
- **Monday, December 29th, 2025**, button
- **Tuesday, December 30th, 2025**, gridcell
- **Tuesday, December 30th, 2025**, button
- **Wednesday, December 31st, 2025**, gridcell
- **Wednesday, December 31st, 2025**, button
- **Thursday, January 1st, 2026, selected**, gridcell, selected
- **Thursday, January 1st, 2026, selected**, button
- **Friday, January 2nd, 2026**, gridcell
- **Friday, January 2nd, 2026**, button
- **Saturday, January 3rd, 2026**, gridcell
- **Saturday, January 3rd, 2026**, button
- **Sunday, January 4th, 2026 Monday, January 5th, 2026 Tuesday, January 6th, 2026 Wednesday, January 7th, 2026 Thursday, January 8th, 2026 Friday, January 9th, 2026 Saturday, January 10th, 2026**, row
- **Sunday, January 4th, 2026**, gridcell
- **Sunday, January 4th, 2026**, button
- **Monday, January 5th, 2026**, gridcell
- **Monday, January 5th, 2026**, button
- **Tuesday, January 6th, 2026**, gridcell
- **Tuesday, January 6th, 2026**, button
- **Wednesday, January 7th, 2026**, gridcell
- **Wednesday, January 7th, 2026**, button
- **Thursday, January 8th, 2026**, gridcell
- **Thursday, January 8th, 2026**, button
- **Friday, January 9th, 2026**, gridcell
- **Friday, January 9th, 2026**, button
- **Saturday, January 10th, 2026**, gridcell
- **Saturday, January 10th, 2026**, button
- **Sunday, January 11th, 2026 Monday, January 12th, 2026 Tuesday, January 13th, 2026 Wednesday, January 14th, 2026 Thursday, January 15th, 2026 Friday, January 16th, 2026 Saturday, January 17th, 2026**, row
- **Sunday, January 11th, 2026**, gridcell
- **Sunday, January 11th, 2026**, button
- **Monday, January 12th, 2026**, gridcell
- **Monday, January 12th, 2026**, button
- **Tuesday, January 13th, 2026**, gridcell
- **Tuesday, January 13th, 2026**, button
- **Wednesday, January 14th, 2026**, gridcell
- **Wednesday, January 14th, 2026**, button
- **Thursday, January 15th, 2026**, gridcell
- **Thursday, January 15th, 2026**, button
- **Friday, January 16th, 2026**, gridcell
- **Friday, January 16th, 2026**, button
- **Saturday, January 17th, 2026**, gridcell
- **Saturday, January 17th, 2026**, button
- **Sunday, January 18th, 2026 Monday, January 19th, 2026 Tuesday, January 20th, 2026 Wednesday, January 21st, 2026 Thursday, January 22nd, 2026 Friday, January 23rd, 2026 Saturday, January 24th, 2026**, row
- **Sunday, January 18th, 2026**, gridcell
- **Sunday, January 18th, 2026**, button
- **Monday, January 19th, 2026**, gridcell
- **Monday, January 19th, 2026**, button
- **Tuesday, January 20th, 2026**, gridcell
- **Tuesday, January 20th, 2026**, button
- **Wednesday, January 21st, 2026**, gridcell
- **Wednesday, January 21st, 2026**, button
- **Thursday, January 22nd, 2026**, gridcell
- **Thursday, January 22nd, 2026**, button
- **Friday, January 23rd, 2026**, gridcell
- **Friday, January 23rd, 2026**, button
- **Saturday, January 24th, 2026**, gridcell
- **Saturday, January 24th, 2026**, button
- **Sunday, January 25th, 2026 Monday, January 26th, 2026 Tuesday, January 27th, 2026 Wednesday, January 28th, 2026 Thursday, January 29th, 2026 Friday, January 30th, 2026 Saturday, January 31st, 2026**, row
- **Sunday, January 25th, 2026**, gridcell
- **Sunday, January 25th, 2026**, button
- **Monday, January 26th, 2026**, gridcell
- **Monday, January 26th, 2026**, button
- **Tuesday, January 27th, 2026**, gridcell
- **Tuesday, January 27th, 2026**, button
- **Wednesday, January 28th, 2026**, gridcell
- **Wednesday, January 28th, 2026**, button
- **Thursday, January 29th, 2026**, gridcell
- **Thursday, January 29th, 2026**, button
- **Friday, January 30th, 2026**, gridcell
- **Friday, January 30th, 2026**, button
- **Saturday, January 31st, 2026**, gridcell
- **Saturday, January 31st, 2026**, button
