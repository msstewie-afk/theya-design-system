---
'@theya/tokens': minor
'@theya/shadcn': patch
---

One yellow for every theme: warning colours always come from Theya's yellow and orange ramps. Lime and Iris no longer set their own, Ember and Ochre no longer re-hue the dark warning to mustard, so in dark they get Theya's terracotta. The token build fails when one of Theya's themes sets its own warning colours; a product's own theme still can. StatusDot and Timeline read an optional `--status-dot-warning`: Ash light uses a darker step on its beige page (3.9:1).
