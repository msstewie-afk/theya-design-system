---
'@theya/shadcn': minor
---

Select / Combobox: `widthSize="fit"` (#172). SelectTrigger takes `fitOptions` (the option labels) and is as wide as the longest; Combobox (single mode) sizes to its longest option label or placeholder. Labels are laid out invisibly in the value's grid cell — no measuring, no width jump.
