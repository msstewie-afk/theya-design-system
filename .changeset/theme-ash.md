---
'@theya/tokens': minor
'@theya/shadcn': minor
---

Theme `ash` (`data-brand="ash"`, for FUME): near-monochrome warm, dark first; Bona Nova headings and Commissioner text (self-hosted, OFL, Cyrillic with Bulgarian forms); radius 0; body 15/24; labels in tracked caps. New shared role `text-on-media` / `text-subtle-on-media`: text over photos and video, the same in light and dark (ash tints it cream). Profiles can carry their own variables (`vars`, emitted as `--<theme>-<name>`, with their own contrast pairs): ash uses them for the header strips and the sample mark. The profile build now also checks the control border (`border-border`) at 3:1. The fluid display scale moves to @theya/tokens: `build/css/display.css` (`--display-*`), which display-scale.css now reads. A dark island inside a light branded page (`data-theme="dark"` on a section) now takes the theme's own dark instead of Theya's default dark.
