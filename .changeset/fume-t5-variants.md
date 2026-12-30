---
'@theya/shadcn': minor
---

FUME T5 (#332), Мария's decisions 30.12.2026:
- New **TabNav** / **TabNavLink**: links to separate pages that look like underline Tabs, current page with `aria-current="page"`, `asChild` for router links.
- BadgeIndicator (and Button `badge`) tone **`accent`**: the theme's `--theme-accent` / `--theme-on-accent`; looks like primary without them.
- Chip **`size="xl"`** (44px, 16px sides; weight and tracking from `--theme-chip-weight` / `--theme-chip-tracking`) and **`appearance="outlined"`** (no fill and the plain border at rest, primary border on hover, the tone's fill when selected). ToggleGroup chips get the same through `chipSize` and `chipAppearance="outlined"`.
- Filter **`appearance="chip"`**: a 44px outlined trigger (tracking and caps from `--theme-filter-tracking` / `--theme-filter-transform`) and the options as outlined chips.
Defaults are unchanged.

FUME T5.6 (mockup of 30.12.2026):
- Chip `size="xl"` and Filter `appearance="chip"` use body M (weight / tracking still from the theme).
- Filter `appearance="chip"`: the count is text after the name ("Size · 1") and the border no longer changes with a selection; the panel fits its options (up to 3 a row, 4 as 2 × 2, equal columns, 12px inset, 8px gaps), its end edge goes to the trigger's end when the start alignment would overflow, and on a phone it spans the page instead of opening a sheet. Options inside the panel have the weak `border-subtler` border and a hover fill (`--theme-chip-hover-bg`). New `selectionMode="single"` (radio group, picking closes, trigger shows the choice) and `clearable`.
- Combobox `heightSize="lg"` (48px; rows from 44px that wrap; list up to 320px), option `description` and `group`, and `footerAction` (an action row reached with the arrow keys).
- PhoneField `heightSize="lg"` (48px) and `country` (one country: no picker, the calling code as plain text).
