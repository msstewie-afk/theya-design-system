---
'@theya/shadcn': minor
---

Landing block patterns, batch 1: Patterns: Landing/Blocks/Testimonials, eight familiar SaaS testimonial schemes (wall of cards, one quote with logos, three cards, carousel, rating split, customer stories, portrait and quote, logo wall with stories). DEMO_LOGOS is exported from the landing demo data.

Landing titles: the display serif (titleFont "display-serif") sets 1.12 instead of 0.92, a HeroAccent serif on its own line 1.05 instead of 0.82, and TestimonialCase's serif quote 1.25 instead of 1.05, so descenders no longer meet the next line. Square face crops (avatar-01…10) for Avatar in the landing stories.

Batch 2: Patterns: Landing/Blocks/Pricing, seven pricing schemes (three tiers, monthly / yearly switch with four tiers, comparison table, two plans, one price, usage with a slider, tiers and questions). PricingSection: `periodSwitch={false}` hides the monthly / yearly switch for single-period plans; two plans keep a 56rem column.
