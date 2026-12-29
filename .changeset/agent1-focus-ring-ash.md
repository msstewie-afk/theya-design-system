---
'@theya/tokens': minor
'@theya/shadcn': minor
---

Themes can draw a solid focus ring: `focusRing: { width, gap }` in the profile replaces the soft 4px halo with a line and a gap, and the build checks every ring at 3:1 on every surface and tonal fill. Themes without it look the same.

**Changed look in Ash** (FUME T5): solid 2px focus ring in the text colour; selected and hovered borders, radio dot and tab line in the text colour instead of grey; fields, menus and tooltips on the page colour; body-s line height 18px; landing titles at weight 400. `--ash-accent` and `--ash-on-accent` take the place of `--ash-sample`. Theme values for menus and toasts (`--overlay-border`, `--overlay-shadow`, `--toast-bg`, `--toast-text`, `--toast-border`) are set and wait for the components to read them.
