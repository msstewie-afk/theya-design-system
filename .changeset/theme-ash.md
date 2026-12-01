---
'@theya/tokens': minor
'@theya/shadcn': minor
---

Theme `ash` (`data-brand="ash"`, for FUME): near-monochrome warm, dark first; Bona Nova headings and Commissioner text (self-hosted, OFL, Cyrillic with Bulgarian forms); radius 0; body 15/24; labels in tracked caps. New tokens for site chrome in every theme: `bg-surface-bar` (the bar above the header) and `bg-surface-band` (a strip that differs by fill), checked for text contrast at build. The profile build now also checks the control border (`border-border`) at 3:1. The fluid display scale moves to @theya/tokens: `build/css/display.css` (`--display-*`), which display-scale.css now reads. A dark island inside a light branded page (`data-theme="dark"` on a section) now takes the theme's own dark instead of Theya's default dark.
