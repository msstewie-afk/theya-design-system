---
'@theya/shadcn': minor
---

LineChart for dashboards: `series[].tone` (primary · neutral · danger · warning · success · info), `band` (normal range behind the lines, in the legend), `events` (dashed vertical marker with a label), `series[].alertAbove` (part above the value in danger, 3px, end dot), `endLabels` + `series[].endLabel` (value and text at the line ends, never overlapping). The built summary names the band, events and out-of-range points (new locale strings `chartText.band / events / event / above`). SeriesKey takes an optional `color`.
