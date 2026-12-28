---
'@theya/shadcn': minor
---

Locale formats in the ready-made patterns (#201): money, counts, ratings and dates in Catalog, Commerce, Account, ActivityHistory, PricingSection and BlogTeaser follow the provider's `locale` instead of always `en-US` (English output is unchanged). `formatItemPrice`, `formatInstalls` and `formatUsage` take an optional `locale`; new `formatRating`. TruncatedText takes its direction from the text, so an English title on an Arabic page is cut at its end, not its start, and still aligns with the page. Scheduler: the event count of a month cell is translated (new `scheduler.eventCount` in 5 locales).
