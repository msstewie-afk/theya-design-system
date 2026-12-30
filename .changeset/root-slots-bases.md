---
"@theya/shadcn": patch
---

Tabs, ToggleGroup, DialogContent and DropdownMenuTrigger now put a `data-slot` on their root (`tabs`, `toggle-group`, `dialog-content`, `dropdown-menu-trigger`), so page-mode a11y findings can name them. With `asChild`, Tabs and DropdownMenuTrigger add no slot, so the child (Button, Link, Fab…) keeps its own. Tabs and DropdownMenuTrigger are now `forwardRef` wrappers around the Radix parts; props and refs are unchanged.
