# Stats: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Bars (`patterns-landing-stats--bars`)

### As rendered

- **Find it in seconds, not minutes**, heading, level 2
- "The time it takes to get back to a page you saved last month." — plain text (no role)
- (no name), list
- **Scrolling through browser bookmarks 94 s**, list item
- **Searching your history 41 s**, list item
- **Search in Bookmarks 6 s**, list item

## Before and after (`patterns-landing-stats--before-and-after`)

### As rendered

- **What changes in a week**, region
- **What changes in a week**, heading, level 2
- **What changes in a week**, table
- (no name), rowgroup
- **Task Before With Bookmarks**, row
- **Task**, column header
- **Before**, column header
- **With Bookmarks**, column header
- **Finding a link you saved 2 min, if at all 6 s**, row
- **Finding a link you saved**, row header
- **2 min, if at all**, cell
- **6 s**, cell
- **Sorting new links Every Friday, by hand Done by your rules**, row
- **Sorting new links**, row header
- **Every Friday, by hand**, cell
- **Done by your rules**, cell
- **Duplicates in the library 1 in 7 links Merged on save**, row
- **Duplicates in the library**, row header
- **1 in 7 links**, cell
- **Merged on save**, cell
- **Sharing a reading list A doc of pasted URLs One link**, row
- **Sharing a reading list**, row header
- **A doc of pasted URLs**, cell
- **One link**, cell

## Row (`patterns-landing-stats--row`)

### As rendered

- **A library people come back to**, heading, level 2
- "links saved this year" — plain text (no role)
- "12M" — plain text (no role)
- "teams keep their links here" — plain text (no role)
- "2,000+" — plain text (no role)
- "average rating in the stores" — plain text (no role)
- "4.8" — plain text (no role)
- "to find any saved page" — plain text (no role)
- "6 s" — plain text (no role)

## Row in a dark band (`patterns-landing-stats--row-in-a-dark-band`)

### As rendered

- "links saved this year" — plain text (no role)
- "12M" — plain text (no role)
- "teams keep their links here" — plain text (no role)
- "2,000+" — plain text (no role)
- "average rating in the stores" — plain text (no role)
- "4.8" — plain text (no role)
