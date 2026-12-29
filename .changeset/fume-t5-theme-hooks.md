---
'@theya/shadcn': minor
---

Theme hooks for product profiles (FUME T5, #332): overlay border and shadow (`--overlay-border`, `--overlay-shadow` via the new `shadow-overlay` utility), toast colours (`--toast-bg/-text/-border`), Button 2xl padding and caps (`--theme-button-2xl-pad`, `--theme-button-2xl-transform`), DropdownMenu item height, inset and list padding (`--theme-menu-item-h`, `--theme-menu-item-px`, `--theme-menu-pad`), Accordion trigger type and padding (`--theme-accordion-*`), TextField lg inset and 16px phone text (`--theme-field-lg-px`, `--theme-field-size-phone`), NumberField stepper divider (`--theme-stepper-divider`), Tabs weight and indicator colour (`--theme-tabs-weight`, `--theme-tabs-indicator`). New NumberField `heightSize="lg"` (48px). Every hook falls back to today's value, so default themes don't change.
