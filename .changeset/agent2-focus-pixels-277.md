---
'@theya/shadcn': patch
---

Focus ring visible again (WCAG 2.4.7, #277). ToggleGroup's outlined item now draws its frame in the inset-shadow slot, so on the pressed item the focus ring shows with it instead of being replaced. ScrollArea draws its ring on top, inside the frame, so the overflow-hidden root no longer cuts it off.
