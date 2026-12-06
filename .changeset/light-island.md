---
"@theya/tokens": minor
"@theya/shadcn": minor
---

Light islands: `[data-theme="light"]` inside a dark page now resolves every token to its light value (variables.css and each theme in profiles.css), as `[data-theme="dark"]` already did for dark islands. SectionPanel `contentTheme="light"` uses it: dark text on a light picture in either site theme (ld-09, agent 3's scan 25.11: 1.0–3.4:1 in dark).
