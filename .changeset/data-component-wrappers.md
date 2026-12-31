---
"@theya/shadcn": patch
---

Wrapper components now name themselves with `data-component` on their root: CopyButton, ItemCard, RouteTabs, PaymentMethod, DensityToggle, KeyboardShortcuts, AccountMenu and TableSkeletonRows. Inner `data-slot` values are unchanged, so page-mode a11y findings can name the wrapper (#261).
