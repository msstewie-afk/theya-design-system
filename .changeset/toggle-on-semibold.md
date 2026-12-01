---
'@theya/shadcn': patch
---

Toggle and ToggleGroup items show "on" without colour too: the label turns semibold (WCAG 1.4.1; Мария, 2026-12-01). Each text label reserves its semibold width, so selecting an item doesn't shift the row; the reserve is a `::after` with empty alt text, kept out of the DOM text and the accessible name.
