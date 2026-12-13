---
'@theya/shadcn': minor
---

Hero patterns: eight first-screen schemes in Storybook (Patterns: Landing/Hero patterns), built from Theya blocks only. For them, Hero gets a `proof` slot under the actions (faces and a rating, a StatsRow, logos; `note` stays a one-line paragraph), and FeatureCard and MediaCard get `titleAs` (h2 when the cards sit right under the page's h1).

Fix: `cn()` kept a heading's color class and dropped `text-display-xl` / `text-display-2xl` (or the reverse) when both were on one element. A display-size Hero title on a dark ground lost its color and showed the page's dark text; the statement layout's title lost its display size.

Hero pattern 1 lies on the theme's gradient in gradient themes (dusk, lagoon, ochre, ember). For that: DeviceFrame `browser` keeps the theme's own colors on a gradient canvas (data-surface="card", as the phone's page screen already did), and NavigationMenuTrigger has a transparent fill instead of the page surface, so the menu bar sits on any ground.

Landing titles (heading-3xl/2xl in data-scale="display", display-xl/2xl) take the theme's `--display-title-weight`; HeroAccent's serif line is set at regular weight, so it keeps its own color under a heavier title.

SiteHeader `width`: `default` (container-display, 1200 px, for centred and split heroes) or `wide` (container-display-wide, 1440 px), so the bar lines up with full-width heroes — statement, wordmark, inset — and with LayoutGrid's edges.

Wordmark refits when a theme switch swaps its face (it kept the previous face's size). Big type pattern: the silk film recolored per theme.

StoreButtons: borderless, the stores' own marks (a filled white apple, the four-colour play triangle), type on a fixed line grid, and a new `size="xl"` (56px) for heroes.
