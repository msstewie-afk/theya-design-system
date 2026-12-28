---
'@theya/shadcn': patch
'@theya/tokens': patch
---

A light panel on a dark page (`SectionPanel contentTheme="light"`, or any `data-theme="light"`) is light all through: buttons, chips, badges, status dots and other components follow the nearest theme, not the page's (white text on light fills, 1.18:1, is gone). New Tailwind variant `theme-dark:` in globals.css does it; use it instead of `[[data-theme=dark]_&]:`. MediaStage: the band under the caption is denser, white text keeps 4.5:1 over any picture. Iris light: the warning status dot is a step darker (3.09:1).
