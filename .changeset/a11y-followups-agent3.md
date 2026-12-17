---
'@theya/shadcn': patch
---

ConfirmDialog: new `focusAfterConfirm` prop — focus goes straight to the given element after a confirmed action, with no stop on a surrounding container. AccessTokens uses it, so after a revoke focus lands on the next key's Revoke button and the "Key revoked" toast is announced after the focus move (VoiceOver no longer drops it). QuotaBar: a free remainder of a larger `total` is now text — a "Free … / …" legend item and part of the bar's accessible name, in all five locales (1.4.1, 1.4.11). DataGrid: PinnedColumns story (left and right pins) for checking the reading order.

Checkbox: unchecked boxes in a table header (select all in DataGrid) take the border-secondary edge — the border-default edge was 2.60:1 on the header fill (1.4.11); now 4.06:1 in light, unchanged in dark.
