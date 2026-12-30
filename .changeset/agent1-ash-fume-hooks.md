---
'@theya/tokens': minor
---

Ash matches FUME's controls (T5, #339): Button 2xl in 12 / 16 tracked caps with 28px sides, menu rows 44px, Accordion titles in tracked caps, 16px sides in large fields and 16px text on phones, no lines in NumberField, regular tab labels with an ember line. Profiles can set these hooks through `componentVars`. The large FAB uses the same type as Button 2xl, so in ash its label is 12px too.

Ash dark: the filled primary Button takes a muted `#bbaa95` (Maria 30.12) through `--button-primary-bg`, `-hover`, `-pressed` and `--button-primary-ink`; checkboxes, radios and selected chips keep the cream primary. Light ash is unchanged.

Ash, mockup of 30.12 (T5.6): body-m line height 20px (was 24), menus and open lists take the border of a field (`#80725f` dark, `#7f7262` light), 8px above and below a menu's rows, chip and filter chip text in body-m with no tracking, the theme accent for Badge `accent`, and a progress fill for toasts that passes 3:1.
