---
'@theya/shadcn': minor
---

Chip heights follow `data-density` like Button (#165): lg = control-lg (28 / 32 / 36), md and sm 6 and 8px less, floored at 26 / 24. Button's icon–label gap follows the rendered height — 4px up to 36px, 8px from 40px — so a comfortable lg gets 8 and a compact xl gets 4; default density unchanged.
