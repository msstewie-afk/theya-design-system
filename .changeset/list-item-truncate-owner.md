---
'@theya/shadcn': patch
---

ListItem rows that are buttons now open the tooltip of a cut title or description on hover and on keyboard focus of the row, and the cut text no longer adds a second tab stop (WCAG 1.4.12, 1.4.13, 2.4.3). TruncatedText opens on hover of its owner control when the text itself takes no pointer events, and stays open while the pointer is on the tooltip.
