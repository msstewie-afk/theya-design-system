---
'@theya/tokens': minor
'@theya/shadcn': patch
---

One yellow for every theme: warning colours always come from Theya's yellow and orange ramps. Lime and Iris no longer set their own, Ember and Ochre no longer re-hue the dark warning to mustard: warning tints, text and dots are Theya's terracotta, and the filled warning (Button, Switch, solid Chip, the Alert stripe) is the light theme's amber with dark ink, because terracotta is the colour of their primary. The token build fails when one of Theya's themes sets a warning colour outside those ramps; a product's own theme still can. StatusDot and Timeline read an optional `--status-dot-warning`: Ash light uses a darker step on its beige page (3.9:1).
