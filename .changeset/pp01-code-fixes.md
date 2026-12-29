---
"@theya/shadcn": patch
---

Found by the Figma ↔ code geometry pass (pp-01):
- SecretField: one line is 40px again (was 42px; the inner heights didn't subtract the border).
- NavigationMenu: a link placed straight in the bar now looks like the other items (trigger height, inset, medium weight, body-m line height); no className needed.
- CommandShortcut: `text-body-xs leading-none`, the same as DropdownMenuShortcut (was a raw 11px with wide tracking).
