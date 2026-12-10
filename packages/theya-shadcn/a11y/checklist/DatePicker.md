# DatePicker: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`date-time-datepicker--default`)

### As rendered

- **Pick a date**, button

### Focus button "Pick a date", press Enter

- **Pick a date**, button, expanded
- **Pick a date**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **December 2026**, polite announcement
- **December 2026**, grid
- (no name), rowgroup
- **Sunday, November 29th, 2026 Monday, November 30th, 2026 Tuesday, December 1st, 2026 Wednesday, December 2nd, 2026 Thursday, December 3rd, 2026 Friday, December 4th, 2026 Saturday, December 5th, 2026**, row
- **Sunday, November 29th, 2026**, gridcell
- **Sunday, November 29th, 2026**, button
- **Monday, November 30th, 2026**, gridcell
- **Monday, November 30th, 2026**, button
- **Tuesday, December 1st, 2026**, gridcell
- **Tuesday, December 1st, 2026**, button
- **Wednesday, December 2nd, 2026**, gridcell
- **Wednesday, December 2nd, 2026**, button
- **Thursday, December 3rd, 2026**, gridcell
- **Thursday, December 3rd, 2026**, button
- **Friday, December 4th, 2026**, gridcell
- **Friday, December 4th, 2026**, button
- **Saturday, December 5th, 2026**, gridcell
- **Saturday, December 5th, 2026**, button
- **Sunday, December 6th, 2026 Monday, December 7th, 2026 Tuesday, December 8th, 2026 Wednesday, December 9th, 2026 Today, Thursday, December 10th, 2026 Friday, December 11th, 2026 Saturday, December 12th, 2026**, row
- **Sunday, December 6th, 2026**, gridcell
- **Sunday, December 6th, 2026**, button
- **Monday, December 7th, 2026**, gridcell
- **Monday, December 7th, 2026**, button
- **Tuesday, December 8th, 2026**, gridcell
- **Tuesday, December 8th, 2026**, button
- **Wednesday, December 9th, 2026**, gridcell
- **Wednesday, December 9th, 2026**, button
- **Today, Thursday, December 10th, 2026**, gridcell
- **Today, Thursday, December 10th, 2026**, button
- **Friday, December 11th, 2026**, gridcell
- **Friday, December 11th, 2026**, button
- **Saturday, December 12th, 2026**, gridcell
- **Saturday, December 12th, 2026**, button
- **Sunday, December 13th, 2026 Monday, December 14th, 2026 Tuesday, December 15th, 2026 Wednesday, December 16th, 2026 Thursday, December 17th, 2026 Friday, December 18th, 2026 Saturday, December 19th, 2026**, row
- **Sunday, December 13th, 2026**, gridcell
- **Sunday, December 13th, 2026**, button
- **Monday, December 14th, 2026**, gridcell
- **Monday, December 14th, 2026**, button
- **Tuesday, December 15th, 2026**, gridcell
- **Tuesday, December 15th, 2026**, button
- **Wednesday, December 16th, 2026**, gridcell
- **Wednesday, December 16th, 2026**, button
- **Thursday, December 17th, 2026**, gridcell
- **Thursday, December 17th, 2026**, button
- **Friday, December 18th, 2026**, gridcell
- **Friday, December 18th, 2026**, button
- **Saturday, December 19th, 2026**, gridcell
- **Saturday, December 19th, 2026**, button
- **Sunday, December 20th, 2026 Monday, December 21st, 2026 Tuesday, December 22nd, 2026 Wednesday, December 23rd, 2026 Thursday, December 24th, 2026 Friday, December 25th, 2026 Saturday, December 26th, 2026**, row
- **Sunday, December 20th, 2026**, gridcell
- **Sunday, December 20th, 2026**, button
- **Monday, December 21st, 2026**, gridcell
- **Monday, December 21st, 2026**, button
- **Tuesday, December 22nd, 2026**, gridcell
- **Tuesday, December 22nd, 2026**, button
- **Wednesday, December 23rd, 2026**, gridcell
- **Wednesday, December 23rd, 2026**, button
- **Thursday, December 24th, 2026**, gridcell
- **Thursday, December 24th, 2026**, button
- **Friday, December 25th, 2026**, gridcell
- **Friday, December 25th, 2026**, button
- **Saturday, December 26th, 2026**, gridcell
- **Saturday, December 26th, 2026**, button
- **Sunday, December 27th, 2026 Monday, December 28th, 2026 Tuesday, December 29th, 2026 Wednesday, December 30th, 2026 Thursday, December 31st, 2026 Friday, January 1st, 2027 Saturday, January 2nd, 2027**, row
- **Sunday, December 27th, 2026**, gridcell
- **Sunday, December 27th, 2026**, button
- **Monday, December 28th, 2026**, gridcell
- **Monday, December 28th, 2026**, button
- **Tuesday, December 29th, 2026**, gridcell
- **Tuesday, December 29th, 2026**, button
- **Wednesday, December 30th, 2026**, gridcell
- **Wednesday, December 30th, 2026**, button
- **Thursday, December 31st, 2026**, gridcell
- **Thursday, December 31st, 2026**, button
- **Friday, January 1st, 2027**, gridcell
- **Friday, January 1st, 2027**, button
- **Saturday, January 2nd, 2027**, gridcell
- **Saturday, January 2nd, 2027**, button

## Disabled (`date-time-datepicker--disabled`)

### As rendered

- **Start date**, button, dimmed

## Error (`date-time-datepicker--error-state`)

### As rendered

- "Renewal date" — plain text (no role)
- **Renewal date**, button
- **Pick a renewal date.**, announced at once

### Focus button "Renewal date", press Enter

- "Renewal date" — plain text (no role)
- **Renewal date**, button, expanded
- **Pick a renewal date.**, announced at once
- **Renewal date**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **December 2026**, polite announcement
- **December 2026**, grid
- (no name), rowgroup
- **Sunday, November 29th, 2026 Monday, November 30th, 2026 Tuesday, December 1st, 2026 Wednesday, December 2nd, 2026 Thursday, December 3rd, 2026 Friday, December 4th, 2026 Saturday, December 5th, 2026**, row
- **Sunday, November 29th, 2026**, gridcell
- **Sunday, November 29th, 2026**, button
- **Monday, November 30th, 2026**, gridcell
- **Monday, November 30th, 2026**, button
- **Tuesday, December 1st, 2026**, gridcell
- **Tuesday, December 1st, 2026**, button
- **Wednesday, December 2nd, 2026**, gridcell
- **Wednesday, December 2nd, 2026**, button
- **Thursday, December 3rd, 2026**, gridcell
- **Thursday, December 3rd, 2026**, button
- **Friday, December 4th, 2026**, gridcell
- **Friday, December 4th, 2026**, button
- **Saturday, December 5th, 2026**, gridcell
- **Saturday, December 5th, 2026**, button
- **Sunday, December 6th, 2026 Monday, December 7th, 2026 Tuesday, December 8th, 2026 Wednesday, December 9th, 2026 Today, Thursday, December 10th, 2026 Friday, December 11th, 2026 Saturday, December 12th, 2026**, row
- **Sunday, December 6th, 2026**, gridcell
- **Sunday, December 6th, 2026**, button
- **Monday, December 7th, 2026**, gridcell
- **Monday, December 7th, 2026**, button
- **Tuesday, December 8th, 2026**, gridcell
- **Tuesday, December 8th, 2026**, button
- **Wednesday, December 9th, 2026**, gridcell
- **Wednesday, December 9th, 2026**, button
- **Today, Thursday, December 10th, 2026**, gridcell
- **Today, Thursday, December 10th, 2026**, button
- **Friday, December 11th, 2026**, gridcell
- **Friday, December 11th, 2026**, button
- **Saturday, December 12th, 2026**, gridcell
- **Saturday, December 12th, 2026**, button
- **Sunday, December 13th, 2026 Monday, December 14th, 2026 Tuesday, December 15th, 2026 Wednesday, December 16th, 2026 Thursday, December 17th, 2026 Friday, December 18th, 2026 Saturday, December 19th, 2026**, row
- **Sunday, December 13th, 2026**, gridcell
- **Sunday, December 13th, 2026**, button
- **Monday, December 14th, 2026**, gridcell
- **Monday, December 14th, 2026**, button
- **Tuesday, December 15th, 2026**, gridcell
- **Tuesday, December 15th, 2026**, button
- **Wednesday, December 16th, 2026**, gridcell
- **Wednesday, December 16th, 2026**, button
- **Thursday, December 17th, 2026**, gridcell
- **Thursday, December 17th, 2026**, button
- **Friday, December 18th, 2026**, gridcell
- **Friday, December 18th, 2026**, button
- **Saturday, December 19th, 2026**, gridcell
- **Saturday, December 19th, 2026**, button
- **Sunday, December 20th, 2026 Monday, December 21st, 2026 Tuesday, December 22nd, 2026 Wednesday, December 23rd, 2026 Thursday, December 24th, 2026 Friday, December 25th, 2026 Saturday, December 26th, 2026**, row
- **Sunday, December 20th, 2026**, gridcell
- **Sunday, December 20th, 2026**, button
- **Monday, December 21st, 2026**, gridcell
- **Monday, December 21st, 2026**, button
- **Tuesday, December 22nd, 2026**, gridcell
- **Tuesday, December 22nd, 2026**, button
- **Wednesday, December 23rd, 2026**, gridcell
- **Wednesday, December 23rd, 2026**, button
- **Thursday, December 24th, 2026**, gridcell
- **Thursday, December 24th, 2026**, button
- **Friday, December 25th, 2026**, gridcell
- **Friday, December 25th, 2026**, button
- **Saturday, December 26th, 2026**, gridcell
- **Saturday, December 26th, 2026**, button
- **Sunday, December 27th, 2026 Monday, December 28th, 2026 Tuesday, December 29th, 2026 Wednesday, December 30th, 2026 Thursday, December 31st, 2026 Friday, January 1st, 2027 Saturday, January 2nd, 2027**, row
- **Sunday, December 27th, 2026**, gridcell
- **Sunday, December 27th, 2026**, button
- **Monday, December 28th, 2026**, gridcell
- **Monday, December 28th, 2026**, button
- **Tuesday, December 29th, 2026**, gridcell
- **Tuesday, December 29th, 2026**, button
- **Wednesday, December 30th, 2026**, gridcell
- **Wednesday, December 30th, 2026**, button
- **Thursday, December 31st, 2026**, gridcell
- **Thursday, December 31st, 2026**, button
- **Friday, January 1st, 2027**, gridcell
- **Friday, January 1st, 2027**, button
- **Saturday, January 2nd, 2027**, gridcell
- **Saturday, January 2nd, 2027**, button

## No past days (`date-time-datepicker--no-past-days`)

### As rendered

- **Start date**, button

### Focus button "Start date", press Enter

- **Start date**, button, expanded
- **Start date**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **December 2026**, polite announcement
- **December 2026**, grid
- (no name), rowgroup
- **Sunday, November 29th, 2026 Monday, November 30th, 2026 Tuesday, December 1st, 2026 Wednesday, December 2nd, 2026 Thursday, December 3rd, 2026 Friday, December 4th, 2026 Saturday, December 5th, 2026**, row
- **Sunday, November 29th, 2026**, gridcell
- **Sunday, November 29th, 2026**, button, dimmed
- **Monday, November 30th, 2026**, gridcell
- **Monday, November 30th, 2026**, button, dimmed
- **Tuesday, December 1st, 2026**, gridcell
- **Tuesday, December 1st, 2026**, button, dimmed
- **Wednesday, December 2nd, 2026**, gridcell
- **Wednesday, December 2nd, 2026**, button, dimmed
- **Thursday, December 3rd, 2026**, gridcell
- **Thursday, December 3rd, 2026**, button, dimmed
- **Friday, December 4th, 2026**, gridcell
- **Friday, December 4th, 2026**, button, dimmed
- **Saturday, December 5th, 2026**, gridcell
- **Saturday, December 5th, 2026**, button, dimmed
- **Sunday, December 6th, 2026 Monday, December 7th, 2026 Tuesday, December 8th, 2026 Wednesday, December 9th, 2026 Today, Thursday, December 10th, 2026 Friday, December 11th, 2026 Saturday, December 12th, 2026**, row
- **Sunday, December 6th, 2026**, gridcell
- **Sunday, December 6th, 2026**, button, dimmed
- **Monday, December 7th, 2026**, gridcell
- **Monday, December 7th, 2026**, button, dimmed
- **Tuesday, December 8th, 2026**, gridcell
- **Tuesday, December 8th, 2026**, button, dimmed
- **Wednesday, December 9th, 2026**, gridcell
- **Wednesday, December 9th, 2026**, button, dimmed
- **Today, Thursday, December 10th, 2026**, gridcell
- **Today, Thursday, December 10th, 2026**, button
- **Friday, December 11th, 2026**, gridcell
- **Friday, December 11th, 2026**, button
- **Saturday, December 12th, 2026**, gridcell
- **Saturday, December 12th, 2026**, button
- **Sunday, December 13th, 2026 Monday, December 14th, 2026 Tuesday, December 15th, 2026 Wednesday, December 16th, 2026 Thursday, December 17th, 2026 Friday, December 18th, 2026 Saturday, December 19th, 2026**, row
- **Sunday, December 13th, 2026**, gridcell
- **Sunday, December 13th, 2026**, button
- **Monday, December 14th, 2026**, gridcell
- **Monday, December 14th, 2026**, button
- **Tuesday, December 15th, 2026**, gridcell
- **Tuesday, December 15th, 2026**, button
- **Wednesday, December 16th, 2026**, gridcell
- **Wednesday, December 16th, 2026**, button
- **Thursday, December 17th, 2026**, gridcell
- **Thursday, December 17th, 2026**, button
- **Friday, December 18th, 2026**, gridcell
- **Friday, December 18th, 2026**, button
- **Saturday, December 19th, 2026**, gridcell
- **Saturday, December 19th, 2026**, button
- **Sunday, December 20th, 2026 Monday, December 21st, 2026 Tuesday, December 22nd, 2026 Wednesday, December 23rd, 2026 Thursday, December 24th, 2026 Friday, December 25th, 2026 Saturday, December 26th, 2026**, row
- **Sunday, December 20th, 2026**, gridcell
- **Sunday, December 20th, 2026**, button
- **Monday, December 21st, 2026**, gridcell
- **Monday, December 21st, 2026**, button
- **Tuesday, December 22nd, 2026**, gridcell
- **Tuesday, December 22nd, 2026**, button
- **Wednesday, December 23rd, 2026**, gridcell
- **Wednesday, December 23rd, 2026**, button
- **Thursday, December 24th, 2026**, gridcell
- **Thursday, December 24th, 2026**, button
- **Friday, December 25th, 2026**, gridcell
- **Friday, December 25th, 2026**, button
- **Saturday, December 26th, 2026**, gridcell
- **Saturday, December 26th, 2026**, button
- **Sunday, December 27th, 2026 Monday, December 28th, 2026 Tuesday, December 29th, 2026 Wednesday, December 30th, 2026 Thursday, December 31st, 2026 Friday, January 1st, 2027 Saturday, January 2nd, 2027**, row
- **Sunday, December 27th, 2026**, gridcell
- **Sunday, December 27th, 2026**, button
- **Monday, December 28th, 2026**, gridcell
- **Monday, December 28th, 2026**, button
- **Tuesday, December 29th, 2026**, gridcell
- **Tuesday, December 29th, 2026**, button
- **Wednesday, December 30th, 2026**, gridcell
- **Wednesday, December 30th, 2026**, button
- **Thursday, December 31st, 2026**, gridcell
- **Thursday, December 31st, 2026**, button
- **Friday, January 1st, 2027**, gridcell
- **Friday, January 1st, 2027**, button
- **Saturday, January 2nd, 2027**, gridcell
- **Saturday, January 2nd, 2027**, button

## Prefilled (`date-time-datepicker--prefilled`)

### As rendered

- **Start date**, button

### Focus button "Start date", press Enter

- **Start date**, button, expanded
- **Start date**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **June 2026**, polite announcement
- **June 2026**, grid
- (no name), rowgroup
- **Sunday, May 31st, 2026 Monday, June 1st, 2026 Tuesday, June 2nd, 2026 Wednesday, June 3rd, 2026 Thursday, June 4th, 2026 Friday, June 5th, 2026 Saturday, June 6th, 2026**, row
- **Sunday, May 31st, 2026**, gridcell
- **Sunday, May 31st, 2026**, button
- **Monday, June 1st, 2026**, gridcell
- **Monday, June 1st, 2026**, button
- **Tuesday, June 2nd, 2026**, gridcell
- **Tuesday, June 2nd, 2026**, button
- **Wednesday, June 3rd, 2026**, gridcell
- **Wednesday, June 3rd, 2026**, button
- **Thursday, June 4th, 2026**, gridcell
- **Thursday, June 4th, 2026**, button
- **Friday, June 5th, 2026**, gridcell
- **Friday, June 5th, 2026**, button
- **Saturday, June 6th, 2026**, gridcell
- **Saturday, June 6th, 2026**, button
- **Sunday, June 7th, 2026 Monday, June 8th, 2026 Tuesday, June 9th, 2026 Wednesday, June 10th, 2026 Thursday, June 11th, 2026 Friday, June 12th, 2026 Saturday, June 13th, 2026**, row
- **Sunday, June 7th, 2026**, gridcell
- **Sunday, June 7th, 2026**, button
- **Monday, June 8th, 2026**, gridcell
- **Monday, June 8th, 2026**, button
- **Tuesday, June 9th, 2026**, gridcell
- **Tuesday, June 9th, 2026**, button
- **Wednesday, June 10th, 2026**, gridcell
- **Wednesday, June 10th, 2026**, button
- **Thursday, June 11th, 2026**, gridcell
- **Thursday, June 11th, 2026**, button
- **Friday, June 12th, 2026**, gridcell
- **Friday, June 12th, 2026**, button
- **Saturday, June 13th, 2026**, gridcell
- **Saturday, June 13th, 2026**, button
- **Sunday, June 14th, 2026 Monday, June 15th, 2026 Tuesday, June 16th, 2026 Wednesday, June 17th, 2026, selected Thursday, June 18th, 2026 Friday, June 19th, 2026 Saturday, June 20th, 2026**, row
- **Sunday, June 14th, 2026**, gridcell
- **Sunday, June 14th, 2026**, button
- **Monday, June 15th, 2026**, gridcell
- **Monday, June 15th, 2026**, button
- **Tuesday, June 16th, 2026**, gridcell
- **Tuesday, June 16th, 2026**, button
- **Wednesday, June 17th, 2026, selected**, gridcell, selected
- **Wednesday, June 17th, 2026, selected**, button
- **Thursday, June 18th, 2026**, gridcell
- **Thursday, June 18th, 2026**, button
- **Friday, June 19th, 2026**, gridcell
- **Friday, June 19th, 2026**, button
- **Saturday, June 20th, 2026**, gridcell
- **Saturday, June 20th, 2026**, button
- **Sunday, June 21st, 2026 Monday, June 22nd, 2026 Tuesday, June 23rd, 2026 Wednesday, June 24th, 2026 Thursday, June 25th, 2026 Friday, June 26th, 2026 Saturday, June 27th, 2026**, row
- **Sunday, June 21st, 2026**, gridcell
- **Sunday, June 21st, 2026**, button
- **Monday, June 22nd, 2026**, gridcell
- **Monday, June 22nd, 2026**, button
- **Tuesday, June 23rd, 2026**, gridcell
- **Tuesday, June 23rd, 2026**, button
- **Wednesday, June 24th, 2026**, gridcell
- **Wednesday, June 24th, 2026**, button
- **Thursday, June 25th, 2026**, gridcell
- **Thursday, June 25th, 2026**, button
- **Friday, June 26th, 2026**, gridcell
- **Friday, June 26th, 2026**, button
- **Saturday, June 27th, 2026**, gridcell
- **Saturday, June 27th, 2026**, button
- **Sunday, June 28th, 2026 Monday, June 29th, 2026 Tuesday, June 30th, 2026 Wednesday, July 1st, 2026 Thursday, July 2nd, 2026 Friday, July 3rd, 2026 Saturday, July 4th, 2026**, row
- **Sunday, June 28th, 2026**, gridcell
- **Sunday, June 28th, 2026**, button
- **Monday, June 29th, 2026**, gridcell
- **Monday, June 29th, 2026**, button
- **Tuesday, June 30th, 2026**, gridcell
- **Tuesday, June 30th, 2026**, button
- **Wednesday, July 1st, 2026**, gridcell
- **Wednesday, July 1st, 2026**, button
- **Thursday, July 2nd, 2026**, gridcell
- **Thursday, July 2nd, 2026**, button
- **Friday, July 3rd, 2026**, gridcell
- **Friday, July 3rd, 2026**, button
- **Saturday, July 4th, 2026**, gridcell
- **Saturday, July 4th, 2026**, button

## With clear button (`date-time-datepicker--with-clear`)

### As rendered

- **Start date**, button

### Focus button "Start date", press Enter

- **Start date**, button, expanded
- **Start date**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **December 2026**, polite announcement
- **December 2026**, grid
- (no name), rowgroup
- **Sunday, November 29th, 2026 Monday, November 30th, 2026 Tuesday, December 1st, 2026 Wednesday, December 2nd, 2026 Thursday, December 3rd, 2026 Friday, December 4th, 2026 Saturday, December 5th, 2026**, row
- **Sunday, November 29th, 2026**, gridcell
- **Sunday, November 29th, 2026**, button
- **Monday, November 30th, 2026**, gridcell
- **Monday, November 30th, 2026**, button
- **Tuesday, December 1st, 2026**, gridcell
- **Tuesday, December 1st, 2026**, button
- **Wednesday, December 2nd, 2026**, gridcell
- **Wednesday, December 2nd, 2026**, button
- **Thursday, December 3rd, 2026**, gridcell
- **Thursday, December 3rd, 2026**, button
- **Friday, December 4th, 2026**, gridcell
- **Friday, December 4th, 2026**, button
- **Saturday, December 5th, 2026**, gridcell
- **Saturday, December 5th, 2026**, button
- **Sunday, December 6th, 2026 Monday, December 7th, 2026 Tuesday, December 8th, 2026 Wednesday, December 9th, 2026 Today, Thursday, December 10th, 2026 Friday, December 11th, 2026 Saturday, December 12th, 2026**, row
- **Sunday, December 6th, 2026**, gridcell
- **Sunday, December 6th, 2026**, button
- **Monday, December 7th, 2026**, gridcell
- **Monday, December 7th, 2026**, button
- **Tuesday, December 8th, 2026**, gridcell
- **Tuesday, December 8th, 2026**, button
- **Wednesday, December 9th, 2026**, gridcell
- **Wednesday, December 9th, 2026**, button
- **Today, Thursday, December 10th, 2026**, gridcell
- **Today, Thursday, December 10th, 2026**, button
- **Friday, December 11th, 2026**, gridcell
- **Friday, December 11th, 2026**, button
- **Saturday, December 12th, 2026**, gridcell
- **Saturday, December 12th, 2026**, button
- **Sunday, December 13th, 2026 Monday, December 14th, 2026 Tuesday, December 15th, 2026 Wednesday, December 16th, 2026 Thursday, December 17th, 2026 Friday, December 18th, 2026 Saturday, December 19th, 2026**, row
- **Sunday, December 13th, 2026**, gridcell
- **Sunday, December 13th, 2026**, button
- **Monday, December 14th, 2026**, gridcell
- **Monday, December 14th, 2026**, button
- **Tuesday, December 15th, 2026**, gridcell
- **Tuesday, December 15th, 2026**, button
- **Wednesday, December 16th, 2026**, gridcell
- **Wednesday, December 16th, 2026**, button
- **Thursday, December 17th, 2026**, gridcell
- **Thursday, December 17th, 2026**, button
- **Friday, December 18th, 2026**, gridcell
- **Friday, December 18th, 2026**, button
- **Saturday, December 19th, 2026**, gridcell
- **Saturday, December 19th, 2026**, button
- **Sunday, December 20th, 2026 Monday, December 21st, 2026 Tuesday, December 22nd, 2026 Wednesday, December 23rd, 2026 Thursday, December 24th, 2026 Friday, December 25th, 2026 Saturday, December 26th, 2026**, row
- **Sunday, December 20th, 2026**, gridcell
- **Sunday, December 20th, 2026**, button
- **Monday, December 21st, 2026**, gridcell
- **Monday, December 21st, 2026**, button
- **Tuesday, December 22nd, 2026**, gridcell
- **Tuesday, December 22nd, 2026**, button
- **Wednesday, December 23rd, 2026**, gridcell
- **Wednesday, December 23rd, 2026**, button
- **Thursday, December 24th, 2026**, gridcell
- **Thursday, December 24th, 2026**, button
- **Friday, December 25th, 2026**, gridcell
- **Friday, December 25th, 2026**, button
- **Saturday, December 26th, 2026**, gridcell
- **Saturday, December 26th, 2026**, button
- **Sunday, December 27th, 2026 Monday, December 28th, 2026 Tuesday, December 29th, 2026 Wednesday, December 30th, 2026 Thursday, December 31st, 2026 Friday, January 1st, 2027 Saturday, January 2nd, 2027**, row
- **Sunday, December 27th, 2026**, gridcell
- **Sunday, December 27th, 2026**, button
- **Monday, December 28th, 2026**, gridcell
- **Monday, December 28th, 2026**, button
- **Tuesday, December 29th, 2026**, gridcell
- **Tuesday, December 29th, 2026**, button
- **Wednesday, December 30th, 2026**, gridcell
- **Wednesday, December 30th, 2026**, button
- **Thursday, December 31st, 2026**, gridcell
- **Thursday, December 31st, 2026**, button
- **Friday, January 1st, 2027**, gridcell
- **Friday, January 1st, 2027**, button
- **Saturday, January 2nd, 2027**, gridcell
- **Saturday, January 2nd, 2027**, button

## With Label (`date-time-datepicker--with-label`)

### As rendered

- "Renewal date" — plain text (no role)
- **Renewal date**, button

### Focus button "Renewal date", press Enter

- "Renewal date" — plain text (no role)
- **Renewal date**, button, expanded
- **Renewal date**, dialog
- **Navigation bar**, navigation
- **Go to the Previous Month**, button
- **Go to the Next Month**, button
- **December 2026**, polite announcement
- **December 2026**, grid
- (no name), rowgroup
- **Sunday, November 29th, 2026 Monday, November 30th, 2026 Tuesday, December 1st, 2026 Wednesday, December 2nd, 2026 Thursday, December 3rd, 2026 Friday, December 4th, 2026 Saturday, December 5th, 2026**, row
- **Sunday, November 29th, 2026**, gridcell
- **Sunday, November 29th, 2026**, button
- **Monday, November 30th, 2026**, gridcell
- **Monday, November 30th, 2026**, button
- **Tuesday, December 1st, 2026**, gridcell
- **Tuesday, December 1st, 2026**, button
- **Wednesday, December 2nd, 2026**, gridcell
- **Wednesday, December 2nd, 2026**, button
- **Thursday, December 3rd, 2026**, gridcell
- **Thursday, December 3rd, 2026**, button
- **Friday, December 4th, 2026**, gridcell
- **Friday, December 4th, 2026**, button
- **Saturday, December 5th, 2026**, gridcell
- **Saturday, December 5th, 2026**, button
- **Sunday, December 6th, 2026 Monday, December 7th, 2026 Tuesday, December 8th, 2026 Wednesday, December 9th, 2026 Today, Thursday, December 10th, 2026 Friday, December 11th, 2026 Saturday, December 12th, 2026**, row
- **Sunday, December 6th, 2026**, gridcell
- **Sunday, December 6th, 2026**, button
- **Monday, December 7th, 2026**, gridcell
- **Monday, December 7th, 2026**, button
- **Tuesday, December 8th, 2026**, gridcell
- **Tuesday, December 8th, 2026**, button
- **Wednesday, December 9th, 2026**, gridcell
- **Wednesday, December 9th, 2026**, button
- **Today, Thursday, December 10th, 2026**, gridcell
- **Today, Thursday, December 10th, 2026**, button
- **Friday, December 11th, 2026**, gridcell
- **Friday, December 11th, 2026**, button
- **Saturday, December 12th, 2026**, gridcell
- **Saturday, December 12th, 2026**, button
- **Sunday, December 13th, 2026 Monday, December 14th, 2026 Tuesday, December 15th, 2026 Wednesday, December 16th, 2026 Thursday, December 17th, 2026 Friday, December 18th, 2026 Saturday, December 19th, 2026**, row
- **Sunday, December 13th, 2026**, gridcell
- **Sunday, December 13th, 2026**, button
- **Monday, December 14th, 2026**, gridcell
- **Monday, December 14th, 2026**, button
- **Tuesday, December 15th, 2026**, gridcell
- **Tuesday, December 15th, 2026**, button
- **Wednesday, December 16th, 2026**, gridcell
- **Wednesday, December 16th, 2026**, button
- **Thursday, December 17th, 2026**, gridcell
- **Thursday, December 17th, 2026**, button
- **Friday, December 18th, 2026**, gridcell
- **Friday, December 18th, 2026**, button
- **Saturday, December 19th, 2026**, gridcell
- **Saturday, December 19th, 2026**, button
- **Sunday, December 20th, 2026 Monday, December 21st, 2026 Tuesday, December 22nd, 2026 Wednesday, December 23rd, 2026 Thursday, December 24th, 2026 Friday, December 25th, 2026 Saturday, December 26th, 2026**, row
- **Sunday, December 20th, 2026**, gridcell
- **Sunday, December 20th, 2026**, button
- **Monday, December 21st, 2026**, gridcell
- **Monday, December 21st, 2026**, button
- **Tuesday, December 22nd, 2026**, gridcell
- **Tuesday, December 22nd, 2026**, button
- **Wednesday, December 23rd, 2026**, gridcell
- **Wednesday, December 23rd, 2026**, button
- **Thursday, December 24th, 2026**, gridcell
- **Thursday, December 24th, 2026**, button
- **Friday, December 25th, 2026**, gridcell
- **Friday, December 25th, 2026**, button
- **Saturday, December 26th, 2026**, gridcell
- **Saturday, December 26th, 2026**, button
- **Sunday, December 27th, 2026 Monday, December 28th, 2026 Tuesday, December 29th, 2026 Wednesday, December 30th, 2026 Thursday, December 31st, 2026 Friday, January 1st, 2027 Saturday, January 2nd, 2027**, row
- **Sunday, December 27th, 2026**, gridcell
- **Sunday, December 27th, 2026**, button
- **Monday, December 28th, 2026**, gridcell
- **Monday, December 28th, 2026**, button
- **Tuesday, December 29th, 2026**, gridcell
- **Tuesday, December 29th, 2026**, button
- **Wednesday, December 30th, 2026**, gridcell
- **Wednesday, December 30th, 2026**, button
- **Thursday, December 31st, 2026**, gridcell
- **Thursday, December 31st, 2026**, button
- **Friday, January 1st, 2027**, gridcell
- **Friday, January 1st, 2027**, button
- **Saturday, January 2nd, 2027**, gridcell
- **Saturday, January 2nd, 2027**, button
