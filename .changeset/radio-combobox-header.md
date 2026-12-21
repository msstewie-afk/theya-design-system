---
'@theya/shadcn': patch
---

RadioGroup: `orientation` is layout only — all four arrows move between options in a row too; the first arrow after a programmatic focus selects the option it moves to (#203). Combobox (single): leaving the field with typed text selects the one matching option, or keeps the text and shows "Choose an option from the list" instead of silently reverting; Escape still reverts (#203). DataGrid: 4px less under the header titles, so header → first row equals row → row (#164).
