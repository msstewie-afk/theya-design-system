# Pagination: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-pagination--default`)

### As rendered

- **Pagination**, navigation
- (no name), list
- (no name), list item
- **Go to previous page**, link
- "Previous" — plain text (no role)
- **1**, link
- **2**, link
- **3**, link
- **More pages**, list item
- **10**, link
- **Go to next page**, link
- "Next" — plain text (no role)

## Few pages (`navigation-pagination--few-pages`)

### As rendered

- **Pagination**, navigation
- (no name), list
- (no name), list item
- **Go to previous page**, link, dimmed
- **1**, link
- **2**, link
- **3**, link
- **4**, link
- **Go to next page**, link
- "Next" — plain text (no role)

## First and last page (`navigation-pagination--first-and-last-page`)

### As rendered

- **Pagination**, navigation
- (no name), list
- (no name), list item
- **1**, link
- **2**, link
- **3**, link

## In memory pages (`navigation-pagination--in-memory-pages`)

### As rendered

- **Pagination**, navigation
- (no name), list
- (no name), list item
- **Go to previous page**, button
- **1**, button
- **2**, button
- **3**, button
- **4**, button
- **5**, button
- **Go to next page**, button
- "Page 2 of 5" — plain text (no role)

## Many pages collapsed (`navigation-pagination--many-pages-collapsed`)

### As rendered

- **Pagination**, navigation
- (no name), list
- (no name), list item
- **Go to previous page**, link
- "Previous" — plain text (no role)
- **1**, link
- **More pages**, list item
- **6**, link
- **7**, link
- **8**, link
- **24**, link
- **Go to next page**, link
- "Next" — plain text (no role)
