---
'@theya/shadcn': patch
---

DataGrid: controlled pagination no longer loops (#202). `onPaginationChange` is not called when the page index and size don't change; with controlled `pagination` the table doesn't auto-reset the page on data changes, and a page past the end steps back to the last page.
