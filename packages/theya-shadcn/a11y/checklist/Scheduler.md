# Scheduler: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Day (`data-scheduler--day`)

### As rendered

- **Today**, button
- **Previous day**, button
- **Next day**, button
- **Monday, October 5, 2026**, heading, level 2
- **Calendar view**, radio group
- **Day**, radio button, checked
- **Week**, radio button
- **Month**, radio button
- "Mon 5 1 AM 2 AM 3 AM 4 AM 5 AM 6 AM 7 AM 8 AM 9 AM 10 AM 11 AM 12 PM 1 PM 2 PM 3 PM 4 PM 5 PM 6 PM 7 PM 8 PM 9 PM 10 PM 11 PM" — plain text (no role)
- **Monday, October 5, 2026**, group
- **Export Golden hour proofs 9:30 AM – 10:30 AM, Monday, October 5, 2026**, button
- **Missed delivery review 10:00 AM – 11:00 AM, Monday, October 5, 2026**, button
- **Client call — Rhea Okafor 10:15 AM – 10:45 AM, Monday, October 5, 2026**, button
- **License renewal window 1:00 PM – 2:00 PM, Monday, October 5, 2026**, button

## Localized (`data-scheduler--localized`)

### As rendered

- **Today**, button
- **Previous week**, button
- **Next week**, button
- **23. Nov. – 29, 2026**, heading, level 2
- **Calendar view**, radio group
- **Day**, radio button
- **Week**, radio button, checked
- **Month**, radio button
- **Montag, 23. November 2026, today**, button
- **Dienstag, 24. November 2026**, button
- **Mittwoch, 25. November 2026**, button
- **Donnerstag, 26. November 2026**, button
- **Freitag, 27. November 2026**, button
- **Samstag, 28. November 2026**, button
- **Sonntag, 29. November 2026**, button
- "All day" — plain text (no role)
- **Othrys Lodge location shoot, all day**, button
- "01 Uhr 02 Uhr 03 Uhr 04 Uhr 05 Uhr 06 Uhr 07 Uhr 08 Uhr 09 Uhr 10 Uhr 11 Uhr 12 Uhr 13 Uhr 14 Uhr 15 Uhr 16 Uhr 17 Uhr 18 Uhr 19 Uhr 20 Uhr 21 Uhr 22 Uhr 23 Uhr" — plain text (no role)
- **Montag, 23. November 2026**, group
- **Export Golden hour proofs 9:30 – 10:30, Montag, 23. November 2026**, button
- **Missed delivery review 10:00 – 11:00, Montag, 23. November 2026**, button
- **Client call — Rhea Okafor 10:15 – 10:45, Montag, 23. November 2026**, button
- **License renewal window 13:00 – 14:00, Montag, 23. November 2026**, button
- **Dienstag, 24. November 2026**, group
- **Mittwoch, 25. November 2026**, group
- **Archive sync to Mnemosyne 2:00 – 4:00, Mittwoch, 25. November 2026**, button
- **Weekly planning 10:00 – 11:00, Mittwoch, 25. November 2026**, button
- **Donnerstag, 26. November 2026**, group
- **Deliver Moonrise over Othrys 9:00 – 10:00, Donnerstag, 26. November 2026**, button
- **Freitag, 27. November 2026**, group
- **Retro 16:00 – 17:00, Freitag, 27. November 2026**, button
- **Samstag, 28. November 2026**, group
- **Sonntag, 29. November 2026**, group

## Month (`data-scheduler--month`)

### As rendered

- **Today**, button
- **Previous day**, button
- **Next day**, button
- **Tuesday, October 20, 2026**, heading, level 2
- **Calendar view**, radio group
- **Day**, radio button, checked
- **Week**, radio button
- **Month**, radio button
- "Tue 20 1 AM 2 AM 3 AM 4 AM 5 AM 6 AM 7 AM 8 AM 9 AM 10 AM 11 AM 12 PM 1 PM 2 PM 3 PM 4 PM 5 PM 6 PM 7 PM 8 PM 9 PM 10 PM 11 PM" — plain text (no role)
- **Tuesday, October 20, 2026**, group
- **Quarterly planning 10:00 AM – 12:00 PM, Tuesday, October 20, 2026**, button
- **Team lunch 12:30 PM – 1:30 PM, Tuesday, October 20, 2026**, button
- **License audit 2:00 PM – 4:00 PM, Tuesday, October 20, 2026**, button
- **Docs sprint 4:00 PM – 5:00 PM, Tuesday, October 20, 2026**, button
- **Tuesday, October 20, 2026**, polite announcement

## Read-only (`data-scheduler--read-only`)

### As rendered

- **Today**, button
- **Previous week**, button
- **Next week**, button
- **Oct 5 – 11, 2026**, heading, level 2
- **Calendar view**, radio group
- **Week**, radio button, checked
- **Month**, radio button
- "Mon 5 Tue 6 Wed 7 Thu 8 Fri 9 Sat 10 Sun 11 All day" — plain text (no role)
- **Othrys Lodge location shoot, all day**, button
- "1 AM 2 AM 3 AM 4 AM 5 AM 6 AM 7 AM 8 AM 9 AM 10 AM 11 AM 12 PM 1 PM 2 PM 3 PM 4 PM 5 PM 6 PM 7 PM 8 PM 9 PM 10 PM 11 PM" — plain text (no role)
- **Monday, October 5, 2026**, group
- **Export Golden hour proofs 9:30 AM – 10:30 AM, Monday, October 5, 2026**, button
- **Missed delivery review 10:00 AM – 11:00 AM, Monday, October 5, 2026**, button
- **Client call — Rhea Okafor 10:15 AM – 10:45 AM, Monday, October 5, 2026**, button
- **License renewal window 1:00 PM – 2:00 PM, Monday, October 5, 2026**, button
- **Tuesday, October 6, 2026**, group
- **Wednesday, October 7, 2026**, group
- **Archive sync to Mnemosyne 2:00 AM – 4:00 AM, Wednesday, October 7, 2026**, button
- **Weekly planning 10:00 AM – 11:00 AM, Wednesday, October 7, 2026**, button
- **Thursday, October 8, 2026**, group
- **Deliver Moonrise over Othrys 9:00 AM – 10:00 AM, Thursday, October 8, 2026**, button
- **Friday, October 9, 2026**, group
- **Retro 4:00 PM – 5:00 PM, Friday, October 9, 2026**, button
- **Saturday, October 10, 2026**, group
- **Sunday, October 11, 2026**, group

## Week (`data-scheduler--week`)

### As rendered

- **Today**, button
- **Previous week**, button
- **Next week**, button
- **Oct 5 – 11, 2026**, heading, level 2
- **Calendar view**, radio group
- **Day**, radio button
- **Week**, radio button, checked
- **Month**, radio button
- **Monday, October 5, 2026, today**, button
- **Tuesday, October 6, 2026**, button
- **Wednesday, October 7, 2026**, button
- **Thursday, October 8, 2026**, button
- **Friday, October 9, 2026**, button
- **Saturday, October 10, 2026**, button
- **Sunday, October 11, 2026**, button
- "All day" — plain text (no role)
- **Othrys Lodge location shoot, all day**, button
- "1 AM 2 AM 3 AM 4 AM 5 AM 6 AM 7 AM 8 AM 9 AM 10 AM 11 AM 12 PM 1 PM 2 PM 3 PM 4 PM 5 PM 6 PM 7 PM 8 PM 9 PM 10 PM 11 PM" — plain text (no role)
- **Monday, October 5, 2026**, group
- **Missed delivery review 10:00 AM – 11:00 AM, Monday, October 5, 2026**, button
- **Client call — Rhea Okafor 10:15 AM – 10:45 AM, Monday, October 5, 2026**, button
- **Export Golden hour proofs 10:30 AM – 11:30 AM, Monday, October 5, 2026**, button
- **License renewal window 1:00 PM – 2:00 PM, Monday, October 5, 2026**, button
- **Tuesday, October 6, 2026**, group
- **New event 5:00 PM – 6:00 PM, Tuesday, October 6, 2026**, button
- **Wednesday, October 7, 2026**, group
- **Archive sync to Mnemosyne 2:00 AM – 4:00 AM, Wednesday, October 7, 2026**, button
- **Weekly planning 10:00 AM – 11:00 AM, Wednesday, October 7, 2026**, button
- **Thursday, October 8, 2026**, group
- **Deliver Moonrise over Othrys 9:00 AM – 10:00 AM, Thursday, October 8, 2026**, button
- **Friday, October 9, 2026**, group
- **Retro 4:00 PM – 5:00 PM, Friday, October 9, 2026**, button
- **Saturday, October 10, 2026**, group
- **Sunday, October 11, 2026**, group
- "Created at 10/6/2026, 5:00:00 PM" — plain text (no role)
- **Oct 5 – 11, 2026**, polite announcement
