---
'@theya/shadcn': minor
---

FUME T5 (#332), Мария's decisions 30.12.2026:
- New **TabNav** / **TabNavLink**: links to separate pages that look like underline Tabs, current page with `aria-current="page"`, `asChild` for router links.
- BadgeIndicator (and Button `badge`) tone **`accent`**: the theme's `--theme-accent` / `--theme-on-accent`; looks like primary without them.
- Chip **`size="xl"`** (44px, 16px sides; weight and tracking from `--theme-chip-weight` / `--theme-chip-tracking`) and **`appearance="outlined"`** (no fill and the plain border at rest, primary border on hover, the tone's fill when selected). ToggleGroup chips get the same through `chipSize` and `chipAppearance="outlined"`.
- Filter **`appearance="chip"`**: a 44px outlined trigger (tracking and caps from `--theme-filter-tracking` / `--theme-filter-transform`) and the options as outlined chips.
Defaults are unchanged.
