---
'@theya/shadcn': minor
---

Catalog patterns are translated (#201): CategoryLanding, Comparison, FacetedList, ItemCard, ItemPage, Reviews and SpecSheet take their words from the locale (`t.catalog`, 5 languages) with real plural forms. `noun` accepts `two`, `few` and `title` besides `one` and `many` (new type `CountNoun`; helpers `countNoun`, `nounForm` in `lib/i18n`). `formatItemPrice` and `formatUsage` take the locale's words as an optional third argument. English wording changes in one place: the facet search placeholder says "Search 12 categories" instead of "Search 12 categorys".
