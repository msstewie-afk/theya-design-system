---
'@theya/shadcn': minor
---

DataGrid / DataGridCell — Lumendesk notes (#164):
- First-line alignment: every cell starts at its row's first text line; one-object kinds (badge, status, usage, sparkline, checkbox, menu, fields) centre on that line. Row geometry lives in table.css (`--dt-cell-h`, `--dt-pt`), so a bare Table with DataGridCell gets it too. `custom` keeps the old centring.
- Checkbox column 56px: 20px each side of the box (header too).
- `columnSizing="content"`: columns as wide as their content, no wrapping; the primary column takes the rest and truncates.
- `density` prop: sets `data-density` on this grid only.
- `pageSizeOptions`: "Rows per page" select and "x–y of n" on the pager's line; they stay on a single page. New `dataGridText.rowsPerPage` / `range` strings in 5 locales. The pager's landmark name includes the grid's `ariaLabel`.
- Row menu trigger shows on hover, keyboard focus (`:focus-visible`) or open — no longer stuck after a mouse-opened menu closes.
- Badge cells default to md (sm geometry in compact density, where a 32px badge would cross a two-line row's edge).
