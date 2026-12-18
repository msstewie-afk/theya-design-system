---
'@theya/shadcn': patch
---

DataGrid: several pinned columns on one side no longer lie on top of each other — each sticks at the width of the pinned columns between it and its edge. Keyboard focus now scrolls the Table's own container sideways, so a focused cell clears the pinned columns (2.4.11); before, it scrolled the outer box, which only scrolls when the grid has a max height.
