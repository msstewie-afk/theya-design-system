---
'@theya/shadcn': minor
---

DataGrid for large data (#200).
- A bounded grid now scrolls inside its own frame, so the sticky header stays on top and pinned columns stay put during horizontal scroll.
- Pinned cells are opaque (surface plus the row's hover or selected tint) and draw their own divider.
- When only part of the rows is in the DOM (a virtual window or one page), the table carries `aria-rowcount` and each row its `aria-rowindex`.
- Virtualization measures the real row height once instead of recomputing all rows, and TruncatedText no longer forces a layout per mounted cell. With 100,000 rows, wheel scrolling went from about 35 to 20 ms a frame in headless Chrome.
- New stories: "Large data → Virtualized 100k" and "Server side" (controlled sorting, filtering and paging against a simulated server).
