---
'@theya/shadcn': patch
---

The package ships `styles/tokens/display.css`. 0.7.0 imported it from `styles/globals.css` but left the file out, so apps failed to build ("Can't resolve './tokens/display.css'"). The package build now copies every token stylesheet that globals.css imports and stops if any relative `@import` in the shipped styles points at a missing file.
