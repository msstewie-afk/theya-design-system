# @theya/shadcn

## 1.0.0

### Major Changes

- **Theya 1.0.** The public contract is settled (VERSIONING.md, "1.0 and after", Maria 27.12.2026): the 122 `stable` components, their props, prop values, defaults and exports, the token names in `contract/tokens.json` and the package entry points now change only in a major. The 45 `beta` components stay experimental. Look tuning ships in minors marked "Changed look:". The previous major gets critical and security fixes for 6 months after the next one. No code changes from 0.14 are needed to move to 1.0 beyond the entries below; upgrading from 0.11 is in docs/migration/0.11-to-0.14.md.

### Minor Changes

- 86026be: Machine-readable component rules and product checks (#198).
  - `*.rules.json` next to Select, RadioGroup, Checkbox, Switch, Combobox, Button, Link and TextField: the role, when to use and avoid, what it combines with and replaces, required a11y props.
  - `theya-check-ui`: a source check for product code. It catches a short Select (radios fit), a Switch in a saved form, a Button that navigates, hand-made controls, stretched short dropdowns, and unnamed checkboxes and switches.
- 1c6d65e: DataGrid for large data (#200).
  - A bounded grid now scrolls inside its own frame, so the sticky header stays on top and pinned columns stay put during horizontal scroll.
  - Pinned cells are opaque (surface plus the row's hover or selected tint) and draw their own divider.
  - When only part of the rows is in the DOM (a virtual window or one page), the table carries `aria-rowcount` and each row its `aria-rowindex`.
  - Virtualization measures the real row height once instead of recomputing all rows, and TruncatedText no longer forces a layout per mounted cell. With 100,000 rows, wheel scrolling went from about 35 to 20 ms a frame in headless Chrome.
  - New stories: "Large data → Virtualized 100k" and "Server side" (controlled sorting, filtering and paging against a simulated server).
- 3a92e3b: Status `beta` → `stable` for 11 components before 1.0 (Maria, 27.12, issue #199): Spinner, TruncatedText, AnimatedIcon and SuccessCheck (stable components already depend on them), DensityToggle, StickyActionBar, Fab, BottomNav, TextEffect, SurfaceEffect and OrbitCarousel (used in products). Their props, exports and tokens follow the stable contract in VERSIONING.md. No code change.

### Patch Changes

- a70b38c: Agent 3 #232: lime Switch off-hover track and danger thumb/check (#222, #223); primary-surface field rule reaches only overlays (#155, #162); TickerStrip primary tone is a primary surface with a currentColor focus fill (#90, #91).
- d955090: Accessibility fixes from agent 3's #233. Combobox: leaving the field without typing shows the chosen value again (#218); the keyboard-active selected row gets a start bar (#6); a cut chip label opens in full on hover and focus. Sidebar: the collapsed large rail marks the current item with a start bar again (#195). Tokens: the dark warning focus ring is back to its stronger yellow (#100); text-on-secondary and icon-on-secondary are dark ink on the light secondary fill in light theme (#193). Filled secondary Button and BadgeIndicator keep white ink through `--button-secondary-ink`. Product profiles no longer leak a light-only value into dark.
- bc5171b: Checkbox error: checked and mixed keep the danger edge in light theme too, so lime light's pale danger fill has a visible edge. Bulk bars: the select-all checkbox in DataGridToolbar (and ListView) and in SavedItems lines up with the row checkboxes below it.
- f52f9ec: Component roots carry `data-slot` with the component's kebab name (104 components), so accessibility findings on product pages can name the component they sit in. No existing slot is renamed and nothing changes visually.
- ce6d0e3: Lime review (#228). Checkbox on a primary fill (DataGridToolbar's selection bar): the tick takes the fill color on its white box, and dark ink on a light fill (lime, ash dark). Before, it was near-white in every dark theme. OptionCard: the radio dot uses icon-on-primary, so it is dark on lime. Reveal stories: "Play again" replays the entrance.
- 3c96b4f: Stories and code comments no longer name real products: OptionCard's multiple-choice example is a fictional dinner planner (Mealwise) with neutral preferences instead of health conditions.
- 1d7cd71: Iris demo pictures and films from Maria's violet textures (23.12): Storybook swaps every background, abstract and silk picture in iris; demoFilm gives iris its own films (scripts/lime-films.py --brand iris).
- 9f7cb0f: Landing at 320px: big display titles are sized by their longest word on a phone (display-fit-word, theme letterWidth), Hero statement no longer runs past the screen in a wide face, BeforeAfter's scroll box is a keyboard stop, DeviceFrame, Stamp and Flourishes stories fit.
- 40d01cc: Hero `statement`: a soft dark pool follows the eyebrow and the title, so they read over a bright picture (contrast was as low as 1.45:1), and the eyebrow takes the main text color. Landing stories: in Lime and Iris a dark scene on a light page shows the dark texture; the About and Presentational pages no longer repeat a picture; testimonials show a photo instead of initials.
- a9d5972: Landing-only display faces (Maria 24.12): new profile option headingFontLandingOnly and the font-landing utility. Landing blocks use font-landing; in iris and lime, headings elsewhere (prose, tables, app patterns, Storybook docs) take the body face. CTA App download: the cut-off person photo sits on the panel edge.
- f461181: Landing review 24.12: Daybook title on heading tokens (theme case, 3xl), one primary frame colour, no picture repeats in Daybook, Halden and Collage field (lime and iris map the extra two to their unused textures); chart bars in cards take a solid tone of the card hue instead of the ink at low alpha.
- 68ca33b: Lime typography (Maria 22.12): heading-xl and smaller in the body face (new profile option headingSmallBody); pricing cards on subgrid rows so prices, buttons and lists sit level; big headings at 85% (bigHeadingScale); demo people match their names and a small workshop; lime swaps every background and abstract demo picture for its own textures.
- 499ad48: Examples and notes no longer name real products: the ArcStage and Hero stories show an invented dinner planner.
- 2b6ac53: Storybook: the "App, restrained" landing recipe shows an invented dinner planner (Mealwise) instead of a real product.
- a19bb01: Storybook: a draft of Theya's own landing page (Patterns: Landing/Theya site): one sky in five lights, each with its theme.

## 0.14.0

### Minor Changes

- 1147944: New charts (#173): `DivergingBarChart` — two measures per period above and below one zero line, one scale, direct labels, a hidden table; `StatusStrip` — a run timeline of equal cells (ok / failed with its count / no run), read as a list. LineChart: a "Reference series" story (previous period as a neutral, dashed second series — already supported).
- 39366b7: Chip heights follow `data-density` like Button (#165): lg = control-lg (28 / 32 / 36), md and sm 6 and 8px less, floored at 26 / 24. Button's icon–label gap follows the rendered height — 4px up to 36px, 8px from 40px — so a comfortable lg gets 8 and a compact xl gets 4; default density unchanged.
- 5204fb8: DataGrid / DataGridCell — Lumendesk notes (#164):
  - First-line alignment: every cell starts at its row's first text line; one-object kinds (badge, status, usage, sparkline, checkbox, menu, fields) centre on that line. Row geometry lives in table.css (`--dt-cell-h`, `--dt-pt`), so a bare Table with DataGridCell gets it too. `custom` keeps the old centring.
  - Checkbox column 56px: 20px each side of the box (header too).
  - `columnSizing="content"`: columns as wide as their content, no wrapping; the primary column takes the rest and truncates.
  - `density` prop: sets `data-density` on this grid only.
  - `pageSizeOptions`: "Rows per page" select and "x–y of n" on the pager's line; they stay on a single page. New `dataGridText.rowsPerPage` / `range` strings in 5 locales. The pager's landmark name includes the grid's `ariaLabel`.
  - Row menu trigger shows on hover, keyboard focus (`:focus-visible`) or open — no longer stuck after a mouse-opened menu closes.
  - Badge cells default to md (sm geometry in compact density, where a 32px badge would cross a two-line row's edge).
- 899a9a3: Iris and lime get Anybody headings (Maria 19.12): iris condensed (width 75%, 600, Cyrillic from Fira Sans Extra Condensed 600); lime expanded (width 130%, 90% under 640px; 800 for the large headings, 700 middle, 600 small; Cyrillic from Unbounded). New profile fields headingStretch and headingStretchMobile; .font-heading, eyebrows and prose headings read the width.
- 7b811b1: Lime review, part 1 (Maria 20–21.12): no italic or second face in titles (profile plainAccent); extended face on big headings only (headingStretchSmall, heading-stretch-small / -wide utilities); softer lime-tinted shadows (shadow.opacity, shadow.lightness) and the base radius scale; a lime gradient canvas. Photos for every team member; a larger single-word Stamp; StatsRow columns size to their figures.
- f352adc: Lumendesk notes from agent 9 (#166, #168, #169, #171):
  - Checkbox: tick and minus drawn at stroke 2.25 (was Iconoir's 1.5).
  - EmptyState: title and description form one block (`EmptyStateText`, 4px inside), 12px to the icon and the actions.
  - ToneIcon: `surface="sunken"` for neutral-subtle backgrounds — surface-coloured square, tone in the icon.
  - Badge / Chip: icon drawing matched to the label's cap height (Badge md 14px, Chip lg 13px) and centred on the caps (within 0.5px), new "Icon sizes" stories.
- 87e9050: Select / Combobox: `widthSize="fit"` (#172). SelectTrigger takes `fitOptions` (the option labels) and is as wide as the longest; Combobox (single mode) sizes to its longest option label or placeholder. Labels are laid out invisibly in the value's grid cell — no measuring, no width jump.
- 2d863b4: Sidebar (#170): `SectionNav` — the same SidebarSection / SidebarItem as an in-page section nav, no provider, never collapsed, not tied to the rail cookie (SidebarSection / SidebarItem also work outside a provider now). `size="lg"` on Sidebar and `sidebarSize` on WorkspaceLayout: 17px labels, 24px icons, 48px rows, filled current item.
- 30d7852: ToggleGroup `appearance="chip"` (#167): items look exactly like a neutral Chip of the same size (shared `chipShapeClass`), 4px apart, solid when selected — still a radio group. Chip exports `chipShapeClass(size, pill)`.

### Patch Changes

- 1006bf2: DataGrid: controlled pagination no longer loops (#202). `onPaginationChange` is not called when the page index and size don't change; with controlled `pagination` the table doesn't auto-reset the page on data changes, and a page past the end steps back to the last page.
- 5947722: Lime contrast (#197): ToggleGroup chip on-state ink `text-on-neutral`; StatusStrip failed count `text-on-danger`; Switch thumb gets an edge in the track's ink (`icon-on-secondary` off, `icon-on-<tone>` on) — invisible where that ink is white, visible on Lime's pale fills.
- 8cc9450: Maps block "Regions shaded": the four delivery steps are a fill, a tint, an outline and a dashed outline, so the tiles pass contrast in every theme (the mixed middle step failed in ash dark).
- 0fc15b8: RadioGroup: `orientation` is layout only — all four arrows move between options in a row too; the first arrow after a programmatic focus selects the option it moves to (#203). Combobox (single): leaving the field with typed text selects the one matching option, or keeps the text and shows "Choose an option from the list" instead of silently reverting; Escape still reverts (#203). DataGrid: 4px less under the header titles, so header → first row equals row → row (#164).
- f36ab21: Components on filled status fills take the new per-status ink (#188): `text-on-<status>` / `icon-on-<status>` instead of `text-on-dark` / `icon-on-dark` (Button, Chip and filled Badge, BadgeIndicator, Tooltip tones, Timeline, Stepper, PasswordStrengthMeter, StatusTracker, shadcn `--destructive-foreground`). The tokens are white everywhere today, so nothing changes visually; a theme with light status fills (lime) can now set them dark.

  `text-on-warning` / `icon-on-warning` are dark ink in light theme (Maria, 20.12): the amber fill always took dark text; Button, Chip/Badge, BadgeIndicator and Timeline warning now read it from the token.

## 0.13.0

### Minor Changes

- 89eb183: Landing block patterns, batch 6: Patterns: Landing/Blocks/Blog (cards and filter chips, featured post and a list, text list, heading left), Newsletter (band with one field, picture and form, small bar), Video (poster and play, video library in a dialog, video in a device with a pause button) and Navigation (mega menu with a promo card, floating pill, mobile menu sheet).
- f8f5aec: Landing block patterns, batch 7: work (captioned grid, large carousel), maps (map with a list, map with an info card, regions shaded with a legend) and product page (gallery and buy box, product grid, details accordion, download options).
- eac068a: Landing: three whole site pages built from the block patterns (Patterns: Landing/Site pages): a product landing, an About page and a shop product page. DemoProductLogo takes a `name`.

### Patch Changes

- 9110cbc: ConfirmDialog: new `focusAfterConfirm` prop — focus goes straight to the given element after a confirmed action, with no stop on a surrounding container. AccessTokens uses it, so after a revoke focus lands on the next key's Revoke button and the "Key revoked" toast is announced after the focus move (VoiceOver no longer drops it). QuotaBar: a free remainder of a larger `total` is now text — a "Free … / …" legend item and part of the bar's accessible name, in all five locales (1.4.1, 1.4.11). DataGrid: PinnedColumns story (left and right pins) for checking the reading order.

  Checkbox: unchecked boxes in a table header (select all in DataGrid) take the border-secondary edge — the border-default edge was 2.60:1 on the header fill (1.4.11); now 4.06:1 in light, unchanged in dark.

- 35cf295: SiteHeader fits a 320px screen: the demo logo shows only its mark under 360px (WCAG 1.4.10). The FAQ section has keyboard play tests for its chat and accordion forms.
- 5d25df1: BulletChart with `ranges`: the value bar and the projection get a 2px surface ring, so they border the surface (4.3:1+) instead of the zones, which were under 3:1 in dark (1.88:1 on "poor").
- c9ad811: DataGrid header: the select-all checkbox (selectAll="header") lines up with the row checkboxes — no second inset in the header, and the phone "Select all" row pulls its box in like the rows. Header cells are top-aligned with a 28px first-line band, so a wrapped title keeps its first line and sort chevron on the other headers' line.
- e2b5b79: Fix: the primary-surface field rule no longer recolours text beside a Checkbox (DataGridToolbar "N selected" on its primary bar); only icons laid over a text input or textarea get the theme's own colours.
- 9ea3d11: SiteFooter newsletter: the Subscribe button stays level with the email field when an error shows; the label sits above the row, the error and the note under it, and the title on the left starts level with the label, so nothing moves when an error appears.
- 675445e: On a primary SectionPanel, fields and cards get the theme's own text, icon and border colors back (typed text was cream on a white field in ash and lime dark). FeatureCard's icon square is tinted on the outlined card, where a white square disappeared.
- 9c431c6: DataGrid: several pinned columns on one side no longer lie on top of each other — each sticks at the width of the pinned columns between it and its edge. Keyboard focus now scrolls the Table's own container sideways, so a focused cell clears the pinned columns (2.4.11); before, it scrolled the outer box, which only scrolls when the grid has a max height.
- 834abb1: TextField (and Combobox's input): the value and placeholder sit 1px higher in the same box height, so lowercase text lines up with a leading icon.
- 9f3875a: DataGridCell: the usage label is a TruncatedText — when it is cut (e.g. under wider text spacing, 1.4.12) the full text opens on hover and on keyboard focus. The cell group's name now carries only the percentage; the label is read as text after it.

## 0.12.0

### Minor Changes

- 9a53870: BadgeIndicator `tone="primary"` (light: bg-primary + text-on-primary, brand-aware (#116); dark: icon-primary fill + dark ink, like danger). StatusDot is 8px (was 7px). Dark `bg-neutral-subtler` is 5% white (new primitive `gray-a050`), so a tonal strip is lighter than a hover on it.
- e37f2f3: New `BulletChart` (target meter): value bar against a track, optional target tick, projection, 2–3 qualitative ranges and a figures row (value on top, label under it), one scale for all parts. `role="img"` with a sentence label (new locale strings `bulletChart.*`); every part ≥ 3:1 against the surface in light and dark.
- eadb5aa: LineChart for dashboards: `series[].tone` (primary · neutral · danger · warning · success · info), `band` (normal range behind the lines, in the legend), `events` (dashed vertical marker with a label), `series[].alertAbove` (part above the value in danger, 3px, end dot), `endLabels` + `series[].endLabel` (value and text at the line ends, never overlapping). The built summary names the band, events and out-of-range points (new locale strings `chartText.band / events / event / above`). SeriesKey takes an optional `color`.

### Patch Changes

- aba9783: Command: looser list — items 40px (56 with a description), 2px between items, radius lg, icon gap 12, group padding 8, heading 12 above / 8 to the first item; the input row lines up with the items (search icon at 20, text at 48). Font sizes unchanged.

## 0.11.0

### Minor Changes

- 4e4d057: Alert takes `size` — `'md'` (the default; title body-m 15px, description body-s 13px, icon 18px) or `'lg'` (title heading-xs 17px, description body-m 15px, icon 20px, padding 20/16, dismiss button md) for the main message of a wide product page. New story Large.
- 4ec6ec5: Landing block patterns, batch 5: Patterns: Landing/Blocks/Team (portrait grid, large cards, founder spotlight, avatars in a row, directory with search), About (mission and photo, values, story by year, photo collage, portrait and biography), Contact (contacts and a form, channel cards, form and FAQ, offices with people, contacts and a map, "what do you need" chips, book a call), Stats (row, tiles, numbers beside a photo, one huge number, bars and charts) and Bento (one large tile, product fragments, with numbers, alternating rows, feature cards, tabs per feature). DEMO_TEAM added to the landing demo data, with ten Unsplash portraits (team-01…10) and their face crops; five Unsplash office photos (office-01…05, brand marks blurred) replace the old office photos in about, stats, testimonials and the hero split.
- 7daaf81: Landing: data-fit="screen" makes a display section one window tall, content centred, type and padding from the -fit tokens (a sticky header subtracts itself with --site-header-height). Applied to presentational schemes (CTA statement, card on a gradient, app download; one quote; one huge number; mission and photo; portrait and biography; founder spotlight) and the split and big-type first screens. New landing flourishes (Patterns: Landing/Flourishes): SectionEdge, BackdropWord, TickerStrip, Doodle. LANDING.md section 5b.
- 4e4d057: PageHeader takes `size` — `'s'` (heading-s 20px, icon 24px; the default, so existing screens don't change), `'m'` (heading-m 24px, icon 28px) or `'l'` (heading-l 28px, icon 32px) — independent of the heading level `as`. The description follows: body-s 13px at `'s'`, body-m 15px at `'m'` and `'l'`, so the page keeps its text pair. New story Sizes.

## 0.10.0

### Minor Changes

- 2d2a63e: **Changed default:** AmbientBlobs: by default the blobs drift for 4.8 s after load and settle, so a page needs no pause (WCAG 2.2.2). The endless drift is the new `loop` prop, to use only with a visible pause wired to `paused`. Stories check that pausing stops the animation itself (animation-play-state), not only the attribute.
- cf683b4: Button `badge` takes `shape: 'square'`; a square BadgeIndicator reads its corners from the radius tokens (4 / 6 px in Theya, as before; 0 in a square theme such as ash). New story Button › IconCounter: a cart counter that disappears at 0 (FUME T3).
- 1513964: Landing block patterns, batch 3: Patterns: Landing/Blocks/CTA, seven call-to-action stories (statement on colour, card on a gradient, text and product, an email field and its answer after sending, app download with store buttons, a QR code and a product photo per theme, two ways).
- 83ad464: Landing block patterns, batch 4: Patterns: Landing/Blocks/FAQ (five schemes: heading left with the accordion right, centred in a card, category tabs, two columns, with a contact card) and Patterns: Landing/Blocks/Footer (five schemes: CTA band on top, newsletter field, giant wordmark, footer as a card, dark footer). Three transparent product photos in asset-examples/photos (CTA app download).
- 3bdeef1: Landing block patterns, batch 1: Patterns: Landing/Blocks/Testimonials, eight familiar SaaS testimonial schemes (wall of cards, one quote with logos, three cards, carousel, rating split, customer stories, portrait and quote, logo wall with stories). DEMO_LOGOS is exported from the landing demo data.

  Landing titles: the display serif (titleFont "display-serif") sets 1.12 instead of 0.92, a HeroAccent serif on its own line 1.05 instead of 0.82, and TestimonialCase's serif quote 1.25 instead of 1.05, so descenders no longer meet the next line. Square face crops (avatar-01…10) for Avatar in the landing stories.

  Batch 2: Patterns: Landing/Blocks/Pricing, seven pricing schemes (three tiers, monthly / yearly switch with four tiers, comparison table, two plans, one price, usage with a slider, tiers and questions). PricingSection: `periodSwitch={false}` hides the monthly / yearly switch for single-period plans; two plans keep a 56rem column.

- 5d407c1: Combobox `multiple`: the field stays one line high — the chips that fit, then a filled "+N" chip (tooltip and accessible name list the hidden values); one chip is always shown, truncated in a narrow field. The open list keeps selected options in place (tinted, check on the left, × hint on the right) and a row click toggles; the list is `aria-multiselectable`. New locale string `combobox.more`. With both clear and chevron buttons the field reserves room for both, so text no longer runs under the clear button.
- f1642c0: Hero patterns: eight first-screen schemes in Storybook (Patterns: Landing/Hero patterns), built from Theya blocks only. For them, Hero gets a `proof` slot under the actions (faces and a rating, a StatsRow, logos; `note` stays a one-line paragraph), and FeatureCard and MediaCard get `titleAs` (h2 when the cards sit right under the page's h1).

  Fix: `cn()` kept a heading's color class and dropped `text-display-xl` / `text-display-2xl` (or the reverse) when both were on one element. A display-size Hero title on a dark ground lost its color and showed the page's dark text; the statement layout's title lost its display size.

  Hero pattern 1 lies on the theme's gradient in gradient themes (dusk, lagoon, ochre, ember). For that: DeviceFrame `browser` keeps the theme's own colors on a gradient canvas (data-surface="card", as the phone's page screen already did), and NavigationMenuTrigger has a transparent fill instead of the page surface, so the menu bar sits on any ground.

  Landing titles (heading-3xl/2xl in data-scale="display", display-xl/2xl) take the theme's `--display-title-weight`; HeroAccent's serif line is set at regular weight, so it keeps its own color under a heavier title.

  SiteHeader `width`: `default` (container-display, 1200 px, for centred and split heroes) or `wide` (container-display-wide, 1440 px), so the bar lines up with full-width heroes — statement, wordmark, inset — and with LayoutGrid's edges.

  Wordmark refits when a theme switch swaps its face (it kept the previous face's size). Big type pattern: the silk film recolored per theme.

  StoreButtons: borderless, the stores' own marks (a filled white apple, the four-colour play triangle), type on a fixed line grid, and a new `size="xl"` (56px) for heroes.

- cf683b4: Column grid (FUME T4): tokens `--layout-grid-columns` (4 / 8 / 12), `--layout-grid-gap` (16 / 24 / 24 px), `--layout-grid-margin` (the page gutter) and `--layout-grid-max` in display.css; `LayoutGrid` / `LayoutGridItem` and the class `.layout-grid` place items by first and last column per breakpoint and can bleed to the screen edge. Opt-in: nothing changes on pages that don't use it. LANDING.md §5a.
- cf683b4: Light islands: `[data-theme="light"]` inside a dark page now resolves every token to its light value (variables.css and each theme in profiles.css), as `[data-theme="dark"]` already did for dark islands. SectionPanel `contentTheme="light"` uses it: dark text on a light picture in either site theme (ld-09, agent 3's scan 25.11: 1.0–3.4:1 in dark).
- cf683b4: MediaStage (FUME T2.5): the first screen's media field — full width, 4:5 on a phone and 21:9 from 768 px, 420 px to 78vh; a picture, a muted looping video or crossfading slides, caption on a dark scrim. Pause / Play stops all movement and is remembered; prefers-reduced-motion starts it paused; slides hold on hover and focus (WCAG 2.2.2).
- cf683b4: TeamGrid: the people behind a product or workshop — 4 : 5 portrait (or initials), name, role, a line; 2 / 3 / 4 across; with `href` the card is one link named by the person (ld-03).
- cf683b4: A theme can bring its own column grid: `grid` in the profile (and in a `theya-theme` file) sets columns and gap per breakpoint. ash has 18 columns from 1024 px and 6 from 768 px (FUME, 06.12). `LayoutGrid gap="none"` (or `data-gap="none"`) lets blocks meet edge to edge while the outer margin stays.

### Patch Changes

- cf683b4: ProductCollage hides its cards from the keyboard and screen readers on React 18 too: `inert` goes through the shared `inertProps` helper, which React 18 renders as an attribute (a bare boolean was dropped there, and broke the React 18 type check).
- cf683b4: ProductCollage reads as one image: the collage is `role="img"` named by the new `label` prop (default: the locale's "Product screenshot"; `label={false}` hides a decorative collage), and the cards inside are inert — Tab no longer stops on their buttons and a screen reader no longer reads them one by one (WCAG 1.3.1; Maria, 01.12, option A).
- cf683b4: ProductCollage: on a narrow screen a photo leads, whole, and the cards stack under it; new story OverlapThroughCorner and rules for cards over a photo (anchor + satellites through a corner, never over a face) in the guidelines and LANDING.md.
- cf683b4: FaqSection chat: the chosen question is semibold, as a chosen Toggle is, so the state does not rest on a 1.18:1 fill (WCAG 1.4.11); a hidden bold copy keeps the row height steady.
- cf683b4: SiteFooter newsletter: a refused sign-up is read out (status region) and focus returns to the email field (WCAG 4.1.3).
- cf683b4: Each package has a README on npm: how to install (with the `@theya` alias), the one stylesheet, a first component, `npx theya-theme` for your own theme, what each folder holds, and links to the guides.

## 0.9.0

### Minor Changes

- Rewritten release. Version 0.8.0 was already taken in GitHub Packages by an earlier build from the old history, so this release ships as 0.9.0; 0.7.3, 0.7.4 and that 0.8.0 should not be used.
- 58002e1: Removed the deprecated re-exports of renamed components. Import the new names instead:

  - `ui/usage-bar` (UsageBar) → `ui/quota-bar` (QuotaBar)
  - `ui/url-tabs` (UrlTabs, useUrlTabs) → `ui/route-tabs` (RouteTabs, useRouteTabs)
  - `ui/data-table` (DataTable) → `ui/data-grid` (DataGrid)
  - `ui/data-table-toolbar` (DataTableToolbar) → `ui/data-grid-toolbar` (DataGridToolbar)
  - `ui/data-table-cell` (DataTableCell) → `ui/data-grid-cell` (DataGridCell)
  - `ui/chart-range-selection` (ChartRangeSelection) → `ui/range-brush` (RangeBrush)
  - `ui/undo-toast` (undoToast) → `ui/action-toast` (actionToast)
  - `blocks/team-members` (TeamMembers) → `blocks/team-member-list` (TeamMemberList)
  - `blocks/resource-form` (ResourceForm) → `blocks/entity-form` (EntityForm)
  - `blocks/onboarding-wizard` (OnboardingWizard) → `blocks/setup-flow` (SetupFlow)
  - `blocks/notifications-inbox` (NotificationsInbox) → `blocks/notification-center` (NotificationCenter)
  - `blocks/login-form` (LoginForm) → `blocks/sign-in-form` (SignInForm)
  - `blocks/login-form-split` (LoginFormSplit) → `blocks/sign-in-form-split` (SignInFormSplit)
  - `blocks/dashboard-overview` (DashboardOverview) → `blocks/stats-overview` (StatsOverview)
  - `blocks/billing-usage` (BillingUsage) → `blocks/plan-usage` (PlanUsage)
  - `blocks/audit-log` (AuditLog) → `blocks/activity-history` (ActivityHistory)

  The locale key `undoToast` keeps its name.

## 0.7.2

### Patch Changes

- a96278a: RichTextEditor text is body-m (15px), the same size as TextArea and the fields around it; it was body-s (13px). Headings stay one step under the article scale so they fit inside a field: H2 20px, H3 17px (Мария, 2026-12-04). New `.prose[data-size='field']` rule in prose.css.

## 0.7.1

### Patch Changes

- 84529e7: The package ships `styles/tokens/display.css`. 0.7.0 imported it from `styles/globals.css` but left the file out, so apps failed to build ("Can't resolve './tokens/display.css'"). The package build now copies every token stylesheet that globals.css imports and stops if any relative `@import` in the shipped styles points at a missing file.

## 0.7.0

### Minor Changes

- dc1ff0c: Theme `ash` (`data-brand="ash"`, for FUME): near-monochrome warm, dark first; Bona Nova headings and Commissioner text (self-hosted, OFL, Cyrillic with Bulgarian forms); radius 0; body 15/24; labels in tracked caps. New shared role `text-on-media` / `text-subtle-on-media`: text over photos and video, the same in light and dark (ash tints it cream). Profiles can carry their own variables (`vars`, emitted as `--<theme>-<name>`, with their own contrast pairs): ash uses them for the header strips and the sample mark. The profile build now also checks the control border (`border-border`) at 3:1. The fluid display scale moves to @theya/tokens: `build/css/display.css` (`--display-*`), which display-scale.css now reads. A dark island inside a light branded page (`data-theme="dark"` on a section) now takes the theme's own dark instead of Theya's default dark.

### Patch Changes

- 2cd5216: Catalog demo data (`blocks/catalog/demo-data`) points its example pictures at `asset-examples/…` instead of `/asset-examples/…`, so they load when Storybook is served from a sub-path (GitHub Pages, `/theya-design-system/`). The pictures themselves are not shipped in the package; apps that use the demo data serve their own.
- fa42fb7: ListItem rows that are buttons now open the tooltip of a cut title or description on hover and on keyboard focus of the row, and the cut text no longer adds a second tab stop (WCAG 1.4.12, 1.4.13, 2.4.3). TruncatedText opens on hover of its owner control when the text itself takes no pointer events, and stays open while the pointer is on the tooltip.
- 555c956: MapView point markers use the brand's icon primary instead of its fill primary, so they keep 3:1 against the map in every brand and mode — lime light went from 1.3:1 to 12:1 (WCAG 1.4.11; Мария, 2026-11-30).
- bbb91da: Toggle and ToggleGroup items show "on" without colour too: the label turns semibold (WCAG 1.4.1; Мария, 2026-12-01). Each text label reserves its semibold width, so selecting an item doesn't shift the row; the reserve is a `::after` with empty alt text, kept out of the DOM text and the accessible name.

## 0.6.0

### Minor Changes

- e7d6b39: Heavy rounded display: `font-display-heavy` utility. The Latin face comes from the theme (`displayHeavyFont` in the profile): Bowlby One by default and in dusk, Paytone One in ember and ochre, Rammetto One in iris, Fredoka (700) in lagoon and lime. Cyrillic is always Rubik Black, one family per Latin face with `size-adjust` matched to its cap height. All OFL-1.1, self-hosted in @theya/tokens/fonts.
- b5e240f: ImageGround: a picture as a section's ground with a theme-colored tint (`primary`, `deep` — primary with black, tone in tone — `surface`, `scrim`), picture `opacity` (a veil over the panel's fill) and `flip` (x / y / both, optional mirroring in RTL). SectionPanel renders it for `image` and takes its options in `imageGround`; Hero takes it as `backdrop`. LANDING.md: adjust the ground before changing the picture.
- 26480cb: Landing `Stamp` (`blocks/landing/stamp`): a circle or rounded-square badge on a pastel accent fill with a dashed inner border and a tilt (−15…+15°), one to three lines in the heavy display face, `ring` for words around the edge, fluid sizes sm / md / lg. Decorative by default (`aria-hidden`); `label` makes it an image with that name. LANDING rule: on a phone it covers no more than one letter of a word.
- fd6e93a: Landing `Sticker` (`blocks/landing/sticker`): a tilted call to action with square corners on a pastel accent fill (pink, cream, orange, yellow), −6…+6°, straightens on hover and keyboard focus, sizes sm / md / lg (lg in the heavy display face), `asChild` for a link. LANDING rule: on a phone it never covers the words of a headline.
- 98442c5: New `MapView` (`@theya/shadcn/ui/map-view`): places on a MapLibre GL map with vector tiles (OpenFreeMap by default, no key). The base map is drawn from tokens — land, water, parks, roads and labels follow light / dark and the product theme and are recolored when either changes. Points in the primary color, clusters with a count, zoom buttons, a card over the map for the selected place (`renderCard`), and a list of the same places with address and distance next to the map (under it on a phone) — the keyboard and screen-reader path. "Find near me" sorts the list by distance and selects the nearest place. `maplibre-gl` is a new dependency, loaded on the client only; `globals.css` now imports its stylesheet (`styles/map.css`).

### Patch Changes

- fc98bdd: FacetedList shows a visible "Sort by" label before its sort select (WCAG 3.3.2; Мария, 2026-11-29, option A). The select keeps the same accessible name.
- 94d2fb1: Landing accent tokens: `--color-bg-accent-{pink,cream,orange,yellow}` with `--color-text-on-accent-*` (9.5–13.6:1), the same in light and dark. For stickers, stamps and playful cards on landing pages only. Foundations → Colors lists them; LANDING.md says where they go.
- aee76b6: Links in small text (body-s, body-xs, Link size xs / sm) and in AnnouncementBar are semibold instead of medium: one weight step was too close to tell a link from the words around it (WCAG 1.4.1; Мария, 2026-11-26). Small-text links still never underline (2026-11-07). SignUpForm's terms links drop their own font-medium.
- 7dc0040: Text over photos keeps 4.5:1 (WCAG 1.4.3; Мария's option A, 2026-11-25): LoginFormSplit's shades under the tagline and the logo / back link are denser, and its glass buttons (back link, Pause / Play) are a dark film instead of 10 % white. ColorPicker's "Change photo" uses the same dark glass. Both entries leave `contrast.known`.

## 0.5.0

### Minor Changes

- ed6e123: Landing grounds, after the PlateCovery hero test:
  - Profiles: `gradient.ink` makes a bright gradient canvas with dark ink (text, icons, borders, glass at white 20%, an ink pill for the filled button); the build checks the ink at 4.5:1 instead of white.
  - Ember: a persimmon gradient canvas with dark ink, and display type in Playfair Display 900 (`displayFont`). Landing only: product screens use neither.
  - SectionPanel: `shape="bleed"` (square, edge to edge) and `image` (a photo in place of the ground, or of the gradient mesh).
  - DeviceFrame: a page screen keeps the theme's own surface and ink when the phone lies on a gradient canvas.
  - StoreButtons: App Store / Google Play links, black two-line buttons; one store per device (iPhone and iPad → App Store, Android → Google Play, a computer → both); `badges` swaps in the official artwork.
- e964781: Landing pages, after the PlateCovery hero test:
  - Hero: `titleSize="display"` (56 → 128 px in the theme's display face), `subtitle` (one large line) and `points` (two to four short benefits as a list).
  - Hero and CtaBand `titleFont`: new values `theme` (the default, the theme's heading face) and `display-serif` (EB Garamond). Deprecated: `sans`, replace with `theme`; `serif`, replace with `display-serif`. The old values keep working and warn once in development.
  - SiteHeader without `nav`: the actions take the end corner.
  - `LANDING.md` / `LANDING.ru.md`, shipped in the package with `public/llms*.txt`: which block for which task, first-screen defaults, "not X for Y" rules. Stepper and OrbitCarousel guidelines name what to use instead on landings.
- 8d8c0e0: Landing motion, after the PlateCovery hero test:
  - Tokens: `motion.duration.journey` (1600ms, an object travelling a long path), `motion.duration.ambient` (16s, one loop of a breathing ground) and `motion.easing.travel` (even start and stop). Landing only, never for UI feedback. CSS: `--transition-duration-journey`, `--transition-duration-ambient`, `--ease-travel`.
  - AmbientBlobs: soft shapes behind a landing ground that slowly change outline and breathe, out of step; `paused` for the page's pause control (WCAG 2.2.2); still with reduced motion.
  - ArcStage: one picture at a time on an invisible quarter arc around a corner — the next comes in past the top and turns as it travels (journey duration, travel curve), the last leaves past the side; controlled `index` or `autoplay` with `paused`, stops on a hidden tab and with reduced motion (then a cross-fade in place); sizes from the stage's width.
- 704de08: Landing SaaS bricks, part 2:
  - IntegrationsSection: the services a product connects to — a card grid filtered by category (Tabs chips with panels), or a hub (the product's mark with the services on a ring).
  - BlogTeaser: the latest posts — cover, category, title (the one link), excerpt, date and reading time; three across, a swipe row on phones.
  - SiteFooter `newsletter`: a sign-up across the top of the footer with sending, error and thank-you states (the thank-you is read out).
- d5a363d: Landing SaaS bricks: PricingSection (plans with a monthly / yearly switch, counted prices, frosted cards on the gradient canvas), DeviceFrame (phone and browser frames) and ProductCollage (Theya cards floating over a photo or the theme's gradient, staggered float-in and scroll drift).
- b4e6580: TabsList `fill` (chips): the track takes the full width of its container and the chips share it equally, each centred and on one line; a chip's sides drop to 8px when the row is tight, so three short labels fit a 360px phone card without scrolling. Guidelines: on a phone, up to three chips of about ten characters; other controls go on their own row. New story "Chips fill".

### Patch Changes

- bfe8dce: Accessibility (WCAG 1.4.11) in every theme: field, checkbox and radio borders reach 3:1 in the light variant of every product theme (Iris, Lime, Ember, Dusk, Lagoon, Ochre); checked Checkbox and Switch carry the primary edge in every theme (Lime's pale fill was 1.47:1), and the checked Switch thumb an on-primary edge; Checkbox styles its states from aria-checked, so a Tooltip around it no longer makes it look unchecked (DataTableToolbar's indeterminate select-all); SavedItems' select-all bar sits on the surface.
- be2ed71: Chip `asChild` no longer crashes: the child element becomes the chip and the leading icon is rendered inside it, before its own content (Slot used to receive the icon and the child as two children). New story "As link (asChild)".
- d4f5cf8: ProductCollage on a photo: the cards turn frosted, as on the gradient canvas (no border, 5xl radius, 90% surface over a blur, a soft shadow).
- 9f7eea2: Contrast (CI scan 23.11): the SiteFooter newsletter sits on a surface panel, so the email field's border holds 3:1 (on the tinted footer it was 2.2–2.9); Dusk, Lagoon and Ochre dark `text-danger` a step lighter (#f9a3bd) — error text on a danger-tinted row was 4.45–4.57:1.
- 0b43f4e: Gradient themes, contrast (a11y scan 23.11):
  - Dusk, Lagoon, Ochre: `text-subtler` and `text-subtler-on-tonal` a step darker in light (and Lagoon's lighter in dark) — secondary text on a selected fill (OptionCard, Tabs, MegaMenu) now passes 4.5:1 (was 4.06–4.46).
  - Gradient canvas: secondary text and icons on the canvas take the full ink (white 86% failed on the lightest points); every gradient theme writes its whole ink, glass and pill set, so a theme nested in another one keeps its own; a theme without a gradient falls back to its flat primary with its on-primary ink and outline-only glass.
  - ToggleGroup on the canvas (the pricing period switch): glass when off, the filled-button pill when on.
- ed00690: WheelPicker: rows next to the selected one keep the secondary text colour without an extra 80% fade, so they read 4.5:1 in every theme (Iris dark was 4.47:1).

## 0.4.0

### Minor Changes

- c3bad02: Gradient themes (gr-01): Dusk, Lagoon and Ochre profiles with a `gradient` field (a mesh of radial spots; the build checks white text 4.5:1 on every point, bare and under glass), Schibsted Grotesk as their typeface (profile fonts now keep Geologica next in the stack, for Cyrillic). `data-canvas="gradient"` paints the canvas with grain: white text, glass buttons and `.glass` on it, 90% white cards that bring back the regular theme; `data-canvas-blooms` adds the theme's light patches on heroes. SectionPanel gets `tone="gradient"`.
- 14034d6: Landing, after the Awwwards 2026 atlas (ld-02): `text-display-2xl` (72 → 192 px), `display-caps` (line-height 0.85, −0.04em), `caption-mono`, and `font-display` with a profile `displayFont` (family, width axis, weight; Archivo with a width axis is self-hosted). New `Wordmark` (fits the full width, optional crop), Hero layouts `statement` and `wordmark` plus a `backdrop` slot, `HeroTexture` (dither, halftone, particles). Recipes story: the restrained app landing, a base for PlateCovery.

### Patch Changes

- dfead3b: Forced colors (Windows High Contrast), found by the new on-screen check `a11y-forced`: Rating keeps its filled stars (in Highlight), so the chosen value no longer looks unrated; scroll areas, resizable panels, code blocks, logs, sticky bars' regions and toasts draw their focus outline inside, where the box around them no longer cuts it off; Calendar's month and year selects show their focus on the label box.
- d07e909: Gradient themes (gr-02): headings at medium/semibold instead of bold, display S 44px; stronger tonal fills (and darker tonal text) so tonal buttons read on the 90% cards. Pill buttons (a theme with `radius.button: "max"`: Dusk, Lagoon, Ochre, Lime) get more side padding, 1/8 of the control height, through `--theme-button-pill-pad`.

## 0.3.16

### Patch Changes

- d1ac3c5: T19, the rest:

  - Ember: body S is 13/18 (was 13/16; it read cramped in descriptions), through the profile's `typography`. The default theme keeps 13/16.
  - OptionCard: title and description as on Switch — the title at body M's own 20px line (was 18.75px, `leading-tight`) and 4px to the description (was 2px), in every theme.

## 0.3.15

### Patch Changes

- 9ab81a3: Profiles can set the type step of a component part (`componentText`), through `--theme-text-<part>`. Ember sets Drawer descriptions to body M (T19: body S under a sheet title read too small); the default theme keeps body S.
- 6de68b9: Nested corners (a control inside a container is at least a step less round than it):

  - PromptArea: the send button and attachments inside the field are `md` (pressed `lg`); they were as round as the field, attachments rounder.
  - SecretField reveal and copy buttons, Password's show/hide button: `md` inside the `lg` field.
  - Alert and Stat (`variant="card"`) inside a Card: `xl`, not the card's `2xl`.
  - SurfaceEffect `beam`: the inner panel's corners are the card's minus the 1px ring (they were equal).
  - Comparison rows: `xl`, so the item icon (`lg`) sits inside them a step less round.

  StickyActionBar (`variant="bar"`): the top divider runs edge to edge instead of being inset to the side padding — the bar is a full-width strip with its own background.

- 282db79: Nested corners: a surface inside a container is at least one step less round, in every profile (Ember collapses 2xl–4xl to 12px). Message bubble and the typing bubble are `xl` (were `2xl`), an attachment inside a bubble is `lg`. Landing cards hand nested surfaces (preview frames, mini cards, the testimonial stats panel) `--landing-inner-radius` (`xl`).

## 0.3.14

### Patch Changes

- 9466788: ARIA fixes found by the new states check (`scripts/a11y-states.mjs`), which opens every popup, types into every combobox and presses Escape:

  - Combobox, Autocomplete (and TimeField, DateTimePicker, AuditLog that use them): while loading or with no match the listbox stays in the DOM, empty, so the input's `aria-controls` points at it; the loading / "no results" message is a `role="status"`. Autocomplete's listbox has a name.
  - Popover: the content is labelled by its trigger even when the trigger is a child with its own (or no) id — DatePicker, DateRangePicker, DateTimePicker calendars were named by an id that didn't exist.
  - Select: a trigger labelled by `aria-labelledby` names its list too.
  - Form: `FormControl` points `aria-describedby` at a `FormDescription` only when there is one.
  - Dropzone: with an error, the field is described by the error only (the hint it pointed at isn't rendered then).
  - Card with an action, static Chip, AvatarGroup's "+N": no `aria-label` on a plain `div` / `span` (screen readers drop it); the "+N" avatar is `role="img"`.
  - NavigationMenu: a panel is a named `role="group"`.

- 1a296b6: RichTextEditor: Escape in the link popover and the text-style menu puts focus back on the toolbar button that opened it (WAI-ARIA APG); it went to the text before. Applying a link or choosing a style still goes on in the text, and a link popover opened with ⌘K returns to the text on Escape.

## 0.3.13

### Patch Changes

- 94bdc73: Focus after a keyboard close, found by the new keyboard-model check:

  - DataTable row menu and row context menu: closing with Escape (or choosing an item with Enter) puts focus back on the trigger; it fell to the page before. A pointer close still leaves focus where the pointer went.
  - FilterField: Escape (or applying a filter) leaves focus in the field's input instead of moving it to the "Add filter" button.

## 0.3.12

### Patch Changes

- a731e6a: Drawer: 12px from the header to the first field, taken off the header (pb-1 when a body follows); the body keeps its 8px top padding so the first field's focus ring isn't clipped by the scrolling body (fixes 0.3.11).

## 0.3.11

### Patch Changes

- ee327e0: Tabs (chips): a clearer scroll button (48px fade, solid for 24px at the edge; 20px chevron, stroke 2, icon colour, 8px from the track's end), and the active tab scrolls into view, centred, on mount and when the value changes, without moving the page; reduced motion respected (T15).

  Ember radius: steps picked by eye instead of ×1.8 (sm 3, md 5, lg 6, xl 8, 2xl–4xl 12, 5xl 24) through the new profile option `radius.steps`; fields use the default lg (no longer xl). Field 6 < button 8 < card, drawer, dialog, media 12. The nested-corners rule is spelled out in Foundations (T16).

  Drawer: 16px from the header to the first field (body has no top padding right under a header), only the title makes room for the ×, data-slot on content, header, body, footer, title and description, and the first field is focused on open without scrolling the page (T17).

  TextArea: resizes by height only and never grows past its container; `resize` prop ('vertical' | 'none') (T18).

## 0.3.10

### Patch Changes

- 26a1b1d: Ember: the page surface is a step warmer, chosen in PlateCovery (light `bg-surface-page` #f8f4f0, fills on it #e3deda instead of the grey #e4e2e1).

## 0.3.9

### Patch Changes

- 36b347a: Page surface (T14). New tokens `bg-surface-page`, `bg-surface-sunken-on-page` and `bg-neutral-subtle-on-page`; `bg-surface-page` follows a theme's `bg-surface-base` unless the theme sets it. Ember tints it warm (light #f7f4f1, dark #191512). `data-surface="page"` on a page wrapper paints it and moves the fills lying on it (Tabs chips track; Progress track, Skeleton) a step off the page; inside a Card, which now sets `data-surface="card"`, they are the theme's own. Muted chip text on a page track goes to text-subtle for contrast.

## 0.3.8

### Patch Changes

- d89eda8: Tabs: the focus ring shows only after keyboard input. Radix focuses a tab on mouse down and Chrome counted that as :focus-visible; Theya now tracks input modality on <html> (`data-theya-input`, `lib/input-modality`) and draws the tab ring only when the last input wasn't a pointer (T7). Chips: the scroll button fades from the track's colour; `--tabs-track-bg` on Tabs or an ancestor recolours the track and the fade (T13).

  OptionCard: the icon and the indicator centre on the title's first line whatever its line height, with `data-slot="option-card-icon"` / `"option-card-indicator"`; the group goes to two columns by its own width (each card at least 16rem), not the window (T12).

## 0.3.7

### Patch Changes

- de0cc00: StickyActionBar: side padding and divider inset follow the bar's own width (16px, 24px from 30rem) instead of the window, so a bar in a phone frame or narrow panel keeps 16px. New `--sticky-action-bar-padding-inline` CSS variable sets both to match the page.

## 0.3.6

### Patch Changes

- 0626b72: OptionCard: multiple choice. `<OptionCardGroup type="multiple">` takes `value` / `defaultValue` / `onValueChange` as `string[]`; the group is a `role="group"` and each card a `role="checkbox"` button with `aria-checked` and a square check indicator (same card look otherwise). Tab moves between cards, Space toggles. On an OptionCard, `exclusive` makes a "None of these" that clears the others and is cleared by them, and `excludes={['less-protein']}` makes two cards mutually exclusive (from either side). `disabled` works per card or on the group. The single-choice mode is unchanged.

## 0.3.5

### Patch Changes

- 07c7866: Ember: `text-display-s` letter-spacing is +0.4px (was Theya's −1px), so Playfair Display at 40px extrabold no longer touches its letters ("Ricotta", "Soufflé"). New profile option `typography` sets a theme's own typography token values after the fonts. Ember's heading-* steps keep 0px: checked at 24–32px, nothing touches.
- 32a35ce: ListItem: new `align` prop (`start` | `center`, default `start`). `align="center"` puts the text on the middle of a tall leading visual (a 48px thumbnail, a large avatar), level with the trailing chevron; `start` keeps a small icon level with the title line. Replaces app-side `[&_[data-slot=list-item-content]]:self-center`.

## 0.3.4

### Patch Changes

- d1e4fbb: Button: new `opticalIcon` prop. A `leftIcon` / `rightIcon` is pulled toward the button's edge by the empty space around its drawing (measured per icon, stroke included), so a chevron or arrow no longer makes one side look more padded: NavArrowRight in a 24px box moves 8.5px, ArrowRight 1.5px. Icon-only buttons stay centred. Replaces app-side `-me-2` / `-ms-2` on the icon.

## 0.3.3

### Patch Changes

- dca99f4: Tabs: the trigger is a `<button type="button">` again (was `<div role="tab">`), so clicking or tapping a tab no longer shows the focus ring; Tab and arrow keys still do. Chrome matched `:focus-visible` on the focusable div after a pointer click. A disabled tab is natively `disabled` as well as `aria-disabled`.

## 0.3.2

### Patch Changes

- 2fc1be3: Editorial type styles and warm Ember shadows. New tokens `typography.display.display-s` (40/44, extrabold, −1px) and `typography.eyebrow.eyebrow-m` (15/20, semibold, 2px) / `eyebrow-s` (13/16, regular, 2px), set in the heading face (Playfair Display in Ember). Utilities: `text-display-s` (with `font-heading`), `text-eyebrow-m`, `text-eyebrow-s` (heading face, uppercase, lining figures included). New profile option `shadow` re-hues the light shadow tint; Ember uses it, so its shadows are warm instead of indigo. New primitive `size.size-minus1`.

## 0.3.1

### Patch Changes

- d30dd9d: Dialog and Drawer headers keep the title clear of the close button: with the × shown, DialogContent gives its header 56 px of end padding (like AlertDialog), and DrawerHeader has 56 px on the right. A left or right Drawer starts its header 24 px from the top (it has no drag handle); top and bottom drawers keep 12 under the handle. Stories no longer add `pt-7 pb-0` to side drawers.
- 8777515: Ember's heading face is Playfair Display (was EB Garamond), self-hosted in `@theya/tokens/fonts` (variable 400–900, normal + italic; Latin, Cyrillic, Vietnamese). `.font-heading` sets lining figures, so a serif heading face's old-style figures don't bob along the line ("10 weeks", "115 kcal"); Geologica's figures are lining already. EB Garamond stays the landing display serif.

## 0.3.0

### Minor Changes

- 1d0287e: PropertyGrid: when the grid itself is under 24rem (a phone, a slim side panel) each label sits above its control in one column; a switch keeps its label beside it.

### Patch Changes

- b4a2555: AccordionContent no longer has `role="region"` by default. In Safari, VoiceOver stopped on the region and spoke its label (the question again), so VO + Right never reached the answer. Pass `role="region"` to get it back, labelled by its trigger.
- f1c3341: ChipRemove is a 24px target around a 14px icon, as its docs say (it was the Button's 28px square with a 12px icon). A removable chip is 6px narrower and matches Figma: label, 4px gap, icon, padding. An interactive chip's own target now covers its border too, so it keeps the full 24px height next to the remove button.
- a4c69bd: Icons inside controls are hidden from screen readers (`aria-hidden`), so Safari no longer exposes a button with an icon as a group of text and image that VoiceOver steps into (VO + Space then didn't press it or speak its state). Covers the Accordion chevron, icons passed as children to Toggle, ToggleGroupItem, ToolbarButton, TabsTrigger (and its `icon`), DropdownMenu / ContextMenu / Menubar items, CommandItem and TopbarAction, the `icon` of HelpIcon and SidebarItem, and the built-in icons of Select, Filter, FilterField, NumberField, DatePicker, DateRangePicker, Calendar, DataTable sort headers and pagination, ThemeToggle and the Topbar search and menu buttons. An icon that sets its own `aria-label` or `aria-hidden` is left as it is; with `asChild` the child is the control and is never hidden.
- bcff6b3: Every field follows a profile's field radius (`--theme-radius-field`): NumberField, DatePicker / DateRangePicker, Autocomplete, TagInput, Combobox, InputOTP, TextArea, InputGroup (PhoneField), SecretField and FilterField did not, so in Ember or Lime they kept Theya's 6px next to 14px TextFields. Theya itself is unchanged.
- d503bcb: Metric: a label that starts with a space (" shared galleries") keeps it, so the value and the label no longer run together ("8shared galleries"). A flex item dropped the leading space.
- 965929f: SiteFooter: social icons are aria-hidden; the link's name comes from its aria-label ("<app> on GitHub").
- 2da2ad7: AlertDialog: the close button closes like Esc instead of being a second Cancel, so Radix focuses the footer's Cancel on open by itself again (VoiceOver in Safari read neither the dialog nor the focused button). ConfirmDialog: the type-to-confirm label keeps its original element and wraps through one inner span. Storybook: a play that clicks or types runs only in automated runs (`testOnly`), so stories open untouched for people.
- 4612370: Toggle and ToggleGroup follow a profile's field radius (`--theme-radius-field`), so in Ember a units switch under a NumberField has the same 14px corners. Theya itself is unchanged (md).
- f25c558: ToggleGroup: outlined items keep a standalone Toggle's width and label inset. The item's border is drawn as an inset shadow, and the 1px it took out of the box now comes back as padding.

## 0.2.0

### Minor Changes

- abd92ae: New `AnimatedIcon` (and named `CopyAnimated`, `BellAnimated`, `MenuAnimated`, … — 13 icons): iconoir geometry with CSS-only motion from the motion tokens. `trigger="hover"` plays when a button or link around it is hovered or keyboard-focused, `trigger="active"` switches to a second state (Copy → tick, Plus/Menu → ×, Eye → closed, Heart → filled), `trigger="loop"` for busy. prefers-reduced-motion: no motion, states still switch. CopyButton now uses `CopyAnimated`; DataTable's "loading more" uses `RefreshAnimated`.
- ee02861: Attachment and File: `upload` ('uploading' | 'paused' | 'done') and `progress` (0–100). A progress bar with "3.2 MB of 12 MB · 26%" while uploading or paused, "Completed" with a check when done; a failed upload stays `error`. Screen readers hear changes of state only (started, paused, uploaded, failed). The row keeps its height when the bar goes. A File still uploading can't be replaced by clicking it. New locale strings under `upload`.
- abd92ae: Border tokens are now one scale, named by strength. **Breaking rename:**

  | Token                           | Role                                      | Light / dark          |
  | ------------------------------- | ----------------------------------------- | --------------------- |
  | `--color-border-border`         | fields and controls (was `border-subtle`) | slate-350 / slate-400 |
  | `--color-border-border-subtle`  | cards, tables, bordered surfaces (new)    | slate-200 / slate-450 |
  | `--color-border-border-subtler` | dividers (unchanged)                      | slate-050 / slate-500 |
  | `--color-border-border-strong`  | the darkest neutral line (was `border`)   | slate-600 / slate-300 |

  Migrate in this order: `border-border` → `border-border-strong`, then `border-border-subtle` → `border-border`. `--color-border-border-default` stays as an alias of `--color-border-border`.

  Card, Table, DataTable (frame, rows, toolbar), Stat, Alert, CodeBlock, DiffViewer, Terminal, Scheduler, Kanban, Resizable, StickyActionBar, Attachment, prose tables and the card surfaces in blocks move to the new `border-subtle`, so a table no longer blends with the filter inputs above it and rows of cards stop reading as solid bands. Themes that set `border` or `border-subtler` by hand get the OKLab midpoint of their own values for `border-subtle`.

- 0cee12a: New `BottomNav` and `BottomNavItem`: the tab bar of a phone screen, 3–5 destinations, each an icon with a label (no icon-only variant). The current item gets `aria-current="page"`, a semibold label and a tonal pill behind the icon; `badge` puts a count ("99+" over 99) or a dot on the icon and adds it to the item's name ("Inbox, 3 new"). Pads for `safe-area-inset-bottom`, reserves its height as scroll padding, takes `href` or a router link via `asChild`. Strings are localized (en, ru, de, ar, zh).
- abd92ae: More card motion:
  - `CardStack` takes `layout="fan"`; `Carousel` takes `peek` (neighbours smaller, dimmer and turned at the sides, following the drag).
  - New Motion components: `OrbitCarousel` (`drum` / `wheel`), `MarqueeColumns` (vertical parallax card wall), `ProgressRing` (fills when it comes into view) and `TickerList` (rows take turns inside a card).
- abd92ae: Card motion:
  - `Card` takes `effect`: `tilt` (turns toward the cursor with a glare), `spotlight` (a primary glow follows the cursor) or `lift`. Mouse only; off with reduced motion and on disabled cards.
  - New Motion components: `SwipeDeck` (swipe cards away, with Skip / Keep buttons and arrow keys), `CardStack` (cycles cards on a timer, with Pause and Next) and `CardFan` (fans out on hover or focus).
- abd92ae: Charts: accessibility basics.

  - LineChart and AreaChart without an `ariaLabel` now announce each series' first value, last value and peak (new locale key `chart.range`, in all five locales), not only the number of points.
  - LineChart, AreaChart, BarChart and Sparkline no longer add an empty Tab stop: recharts' focusable `svg[role=application]` sat inside the chart's `role="img"`, where screen readers announce nothing. Same as DonutChart already did.
  - In Windows High Contrast the legend and tooltip color keys of LineChart, AreaChart and DonutChart stay visible (`forced-color-adjust: none`); before, they were wiped while the lines kept their colors, so series couldn't be matched to names.

- 91fb7b9: Charts readable without relying on color, and in dark:
  - `chart-01`…`chart-07` now have dark values: all seven series share one lightness, 3.6:1 on the page and 3.2:1 on cards (in dark they reused the light colors, 1.5–3:1). New primitives for them: `blue-450`, `magenta-350`, `teal-350`, `slate-375`, `red-250`, `green-450`, `purple-350`. The tokens moved from the theme-independent set to the light and dark semantic sets; their names don't change.
  - `chart-07` is purple (`purple-500` light) instead of azure: at equal lightness azure was hard to tell from blue.
  - **Breaking (primitives):** the `azure` ramp is removed; nothing else used it. Use `cyan` (the info color) or `blue` instead.
  - LineChart and AreaChart (with `series`) give every series after the first its own dash, shown in the legend and tooltip too (`seriesPatterns`, default true).
  - DonutChart: `slicePatterns` fills slices after the first with a pattern (lines, dots, grid), legend included. Off by default.
- 1d71244: CheckboxGroup: new `error` prop for group rules such as "Choose at least one" (WCAG 3.3.1). The message shows under the items with the error icon, the fieldset is described by it, and every box is marked invalid; an item's own `error` still wins.
- 6eb5b72: CompletionBurst (Motion): a "working on it" state that ends in a small celebration — the Spinner arc runs round an icon ("Preparing your plan"), then SuccessCheck draws itself while twelve short strokes burst out once ("Your plan is ready"). Driven by `status`, the label is a role="status" line; no burst or drawing with reduced motion.
- 545a0a9: DataTable: row selection works on phones too. Each stacked item gets its checkbox before the title; select-all stays above the list or in DataTableToolbar, and bulk actions that don't fit move into the overflow menu.
- abd92ae: Density and divider fixes:
  - Offset utilities (`top-*`, `bottom-*`, `start-*`, `end-*`, `left-*`, `right-*`, `inset-*`, `inset-x-*`, `inset-y-*`) follow `data-density` like padding and gap do (up to 8px unchanged). In compact / comfortable a selectable Card's checkbox or radio no longer floats off its title, and inset dividers (Card, Dialog, Drawer, StickyActionBar) keep lining up with the content padding. Default density is unchanged.
  - Lists in a bordered box (NotificationsInbox, OrderHistory, SavedItems) divide their rows with the divider level, `border-subtler`, edge to edge like table rows.
  - Pattern borders follow the border levels: dividers `border-subtler`, totals and page bands `border-subtle` (were the field border in CatalogItemPage, SiteFooter, OrderHistory, Checkout and order summaries); a CatalogFacetedList drawer footer no longer draws a second, edge-to-edge line.
  - ResourceForm renders a `select` field with up to 5 options as radios (Select's own guideline); TeamMembers' invite form does the same for up to 5 roles.
- abd92ae: Density now scales spacing. In compact and comfortable, padding, gap and margin above 8px shrink or grow by 40% of the excess, rounded to 2px (16 → 12 / 20, 24 → 18 / 30); 8px and below stay put. Covers numeric Tailwind `p-*`, `m-*`, `gap-*` utilities (incl. logical sides) and the `--size-padding-*`, `--size-gap-*`, `--size-margin-*` tokens. Default is unchanged. New token: `--size-density-density-space-delta`.
- abd92ae: Density modes: `data-density="compact" | "comfortable"` on `<html>` or on any container resizes controls one step along the size-control ramp (md…4xl), Table / DataTable rows (36/44/52px, two-line 48/56/64px) and menu, Select and Command items (4/8/12px vertical padding). Defined in `packages/tokens/src/density/*.json`, built into `build/css/density.css` and imported by `globals.css`. New `DensityToggle` (localized compact / default / comfortable switch, page-wide or controlled for one region) and `useDensity()`. Storybook has a Density toolbar switch. Default sizes are unchanged.
- af51b9e: Display scale for landing pages: `data-scale="display"` on a section makes heading-3xl / 2xl / xl and body-l fluid between a 360 px and a 1440 px window; new `text-display-xl` (56 → 128 px) and the `section-display` / `container-display` (`-narrow`, `-wide`) utilities. Outside `data-scale="display"` nothing changes. Foundations → Display scale.
- 5c7a4ec: Elevation, reworked with Maria (2.11): the scale is layered "contact + ambient" — a tight shadow at the edge, then soft wide layers, each lighter as it spreads (light: slate-tinted; dark: black with a faint light rim on md, lg, xl). Components use two steps only: `shadow-elevation-sm` for what sits in the page (cards, raised details) and `shadow-elevation-md` for what floats (tooltips, menus, popovers, dialogs, sheets, toasts, cards in motion); xs, lg and xl stay as options. New alternative scale `shadow-elevation-smooth-xs…xl` (layers doubling 1→32px at one low alpha), not used by components yet. `shadow-card` = sm, `shadow-card-hover` = md. Landing photo cards: the gradient sits only under the text; the BookmarksPreview search key lines up with the row chips.
- abd92ae: Elevation tuned (from the light-and-shadow study): light shadows are tinted toward slate-900 instead of neutral ink, and lg / xl get a 1px ambient layer because they float. Dark theme gets its own set — black at 0.32–0.6 with a faint light rim on lg / xl — where it used to reuse the light values and the shadows all but disappeared. New `--elevation-edge-up` / `shadow-elevation-edge-up` for panels pinned to the bottom edge; the bottom Drawer uses it, so its shadow falls on the page instead of past the screen edge. Values moved to `src/code/elevation.json` and `elevation.dark.json`; the DTCG export carries them in the color-light / color-dark sets.
- 5e5bd67: Input errors are identified and described in text (WCAG 3.3.1).

  - TimeField: typed text that isn't a time, or is outside `min`–`max`, used to be dropped without a word. The field now turns `aria-invalid` until a valid time is picked. New `onInvalidInput(text, message)` hands over the reason in the current locale, so it can be shown under the field. Without it the field announces the reason itself. DateTimePicker gets this through its TimeField.
  - TimeRangePicker: new `aria-invalid`, `aria-describedby` and `onInvalidInput` props, passed to both fields.
  - ColorPicker: a hex or channel value it can't read still goes back to the last good value, but a message under the fields now says what was expected. ColorField keeps the typed text, marks the field invalid and shows the reason under it. Esc or a valid color clears it.
  - DataTableCell: `errorMessage` is shown and linked by `aria-describedby` for every editable kind. Before, only `input` and `textarea` showed it, and `select` kept it off screen. A cell with a shown message grows to fit it.
  - FilterField: Apply on an empty number range marks both fields invalid and says to enter a minimum, a maximum or both. Before, nothing happened.
  - PropertyGrid: new per-row `error`. It shows under the control, marks the control `aria-invalid` and is linked by `aria-describedby`, together with the row description, which now has an id. `custom` renders receive `invalid` and `describedBy`.
  - Checkbox: `error` sets `aria-invalid`, and the description turns into danger text with the error icon.
  - FieldError: shows the error icon before the text, so the error doesn't rest on red alone.
  - New locale keys in all five locales: `timeField.invalid`, `timeField.outOfRange`, `colorPicker.invalidHex`, `colorPicker.invalidNumber`, `filterField.rangeEmpty`.

- e691c5f: Motion: ExpandingPanels — a row of tall picture panels, one open (a flex accordion). The open panel takes most of the width and shows its text; the others are strips with the title running up the side. Hover or keyboard focus opens a strip; nothing closes on leave. An accordion underneath (buttons with aria-expanded in headings, inert closed text); the row keeps its height; panels stack below 768px.
- 54aaec0: Fields share one inset, and FAB gets a square shape.

  - Fields: text, or a leading icon, starts 12px from the border on 32px and 40px fields and 16px on 48px ones; a leading icon is followed by an 8px gap. Without a trailing chevron or button the end inset equals the start one. Trailing chevrons and clear buttons stay where they were. Applies to TextField (and Password, MaskedInput, SearchBox), Select, InputGroup, Combobox, Autocomplete, TagInput, DatePicker, DateRangePicker, Filter, PhoneField and SecretField.
  - InputGroup: an addon with `divider={false}` sits on the field's background as the field's own icon, 8px before the text.
  - Fab and FabSpeedDial: new `shape="square"` — rounded corners (12px on sm, 16px on md and lg) instead of a circle.

- abd92ae: High contrast (Windows forced colors) support. The focus ring stays visible (it's an outline there, not a shadow), buttons, tabs, toggles and other fill-only controls get edges, selected / pressed / current states use the system highlight, and Switch, Slider, Progress, Meter and Radio draw their tracks, fills and dots with system colors. New `pnpm test-visual:forced` keeps visual baselines for this mode.
- 10b140a: OrbitCarousel and CardStack: the cards behind the front one are inert on React 19 too. React 19 treats `inert` as a boolean and dropped the `inert=""` these components set, so the back cards stayed focusable and were checked by axe (the cause of the failing React 19 CI job). New `lib/inert` helper (`inertProps`) sets the right value for React 18 and 19.
- e2124e1: Landing patterns (beta): DepthTunnel (saved-link cards fly toward the viewer out of the depth while the message stays in the middle) and card motion — RingCarousel (a 3D ring of cards turned by drag, arrows or keys; optional centre content for a ring around a word), FanCarousel (cards on an arc, middle one in focus, spring settle), FolderReveal (a folder link whose cards drop in on view and fan out on hover or focus) and FlipCard (turns from the edge the pointer enters, glass back, pin button for keyboard and touch). Reader-driven only; reduced motion switches states without travelling.
- a25d99e: Landing patterns (beta): landing cards — LandingCard (base: outlined / sunken / tonal pastel / inverse / primary surfaces; lift / spotlight / beam / shine / tilt hover), FeatureCard (with monday-style `expand`), MediaCard, StatCard, StoryCard, QuoteCard, LinkCard, and BentoGrid + BentoItem for mixed sizes. Whole-card links are one real link on the title.
- d7d16f5: Landing patterns (beta): FeatureSplit — one feature per section (`stacked`: title and text side by side, the visual full width below; `side`: text beside the visual, `reverse` to alternate) — and FeatureShowcase — several features in one section, picked with an Accordion that keeps one item open (its visual beside the list, inside the item on phones) or with chip tabs above one panel.
- d65c2ad: Demo cards in Motion and Landing examples no longer use photos. Cards in motion take soft tonal fills (new `lib/tonal-fills`: `TONAL_ORDER`, `tonalFill`, `tonalFillAt`), the tints LandingCard already used, now with a translucent border in their own hue instead of a shadow; Mask reveal and Masonry examples use soft gradient images (`public/asset-examples/gradients`). ExpandingPanels gains `tone` (a tonal hue) for a panel without a picture.
- 91f2d02: Landing patterns (beta): Hero (centered / split / inset, HeroAccent in another weight or the display serif, chips slot above the actions) and SectionPanel (rounded colored sheets that overlap). Display scale retuned to the references: medium weight, negative tracking, heading-3xl 44 → 96, heading-2xl 36 → 64. EB Garamond self-hosted as the landing display serif (--font-display-serif).
- c6aec9e: Landing: live charts for cards and bento tiles — GrowBars and TrendChart (scrub with the mouse), with ui ProgressRing in the bento — and MasonryDrift, a Pinterest-like wall whose columns slide past each other on scroll. FolderReveal brings a hovered card to the front; the Flip story no longer leaves its first card pinned.
- 44a8030: Landing patterns (beta): LogoStrip — a caption and a row of customer logos, as a Marquee (pause button, still under reduced motion) or a static row; logos follow the text color, so the strip works in a SectionPanel tone="inverse" band. SectionPanel gains `padding="none"` for content that brings its own spacing.
- a136b5b: Landing patterns (beta): scroll effects tied to the scroll position (scrolling back plays them backwards, nothing on a timer, plain layout under reduced motion) — CardDeck (a pinned deck: the front card falls toward the viewer, the next comes forward out of the depth, progress dots; only the front card is reachable), TiltIn (the product stands up from a 3D tilt as it scrolls in), ScrollHighlight (a statement whose words light up as it is read; dim words stay readable) and FanOut (a pile of cards deals itself out into the grid, lg and up).
- 1b685aa: Landing: ScrollMaskReveal (a capsule that opens to the full screen), HorizontalScroll (vertical scroll moves a pinned row sideways), RingCarousel `shape="wall"` (concave card wall), ParallaxLayers / ParallaxLayer (pointer parallax), and FanCarousel deals itself out the first time it scrolls in. Fix: RingCarousel and FanCarousel take the full width of a centred parent.

  FlipCard: a tinted reverse side (it read as a blank white card), and a min width so it never collapses inside a centred parent.

- 268e29c: Landing patterns (beta): scroll behaviours for cards — StickyStack (cards pile up as the page scrolls, plain position: sticky), CardRail (a Carousel row of cards with the next one peeking in, arrows at the top end) and StickySteps (a sticky heading and numbered step links beside scrolling steps, the step in view marked with aria-current="step"). Plus a RevealGroup story for cards that ease in. No scroll hijacking, nothing on a timer. StoryCard's media area gets one height so neighbouring cards line up.
- 28a46c2: Landing: closing sections — TestimonialCase (a quote in the display serif with the person, a photo and one or two results), FaqSection (`accordion`, or `chat`: a vertical tab list of questions answered as Messages after a short typing indicator; the accordion below 1024px) and CtaBand (one big line, the main action, a quiet note). Stories in Patterns: Landing/Sections; the full Landing page story now ends with stats, a customer case, the FAQ and the CTA band.
- 1ec279d: Landing patterns (beta): SiteHeader — the top bar of a landing page (logo, MegaMenu, actions), sticky, transparent over the hero and on the surface color with a hairline once the page scrolls; optional "Skip to content" link (new `siteHeader.skipToContent` string in every locale). MegaMenu gains `drawerTrigger="icon"` for an icon-only Menu button on tight phone bars.
- 5ec808e: Landing: Stats blocks — StatsRow (three or four big figures as a description list, a rule between them, two columns on a phone; values take CountUp), CompareBars (the old way and the product's way as bars as long as the amount; the figures are text, the bars aria-hidden), BeforeAfter (a real table, task by task, the "after" column on a tonal band). Stories in Patterns: Landing/Stats.
- abd92ae: New `Link` (`@theya/shadcn/ui/link`) for inline navigation text: text-link colors, underline on hover or always (`underline`, for links in running text), `size` xs–lg for a standalone link or inherited inside text, `inverse` for dark and primary surfaces, `asChild` for router links. Matches the Link component in Figma.
- abd92ae: `TheyaLocaleProvider` takes `syncDocument`: it sets `lang` (and `dir`, when given) on `<html>` and restores the previous values on unmount, so screen readers pick the right voice.
- abd92ae: Built-in strings are localizable: `TheyaLocaleProvider` (`@theya/shadcn/lib/i18n`) plus ready bundles for Russian, German, Arabic and Chinese (`lib/locale-ru`, `-de`, `-ar`, `-zh`). English stays the default and every label prop still overrides the dictionary. Dates and numbers in DatePicker, DateRangePicker, Scheduler, Meter, Price and PhoneField now follow the provider's `locale` (en-US without one) instead of the browser's; Calendar takes the provider's date-fns locale. See LOCALIZATION.md.
- e5eff93: The phone menu lives in the top end corner. SiteHeader takes a new `mobileNav` slot that renders after the actions (last in markup, so Tab order matches what you see). MegaMenu's narrow drawer and the Sidebar's phone drawer slide in from the end side. TopbarMenu goes last in the Topbar, after the actions; WorkspaceLayout and the docs follow.
- 0cee12a: Meter: `thresholds` prop. Each `{ value, label?, tone? }` draws a tick on the bar and a label under it; once the value reaches a threshold the fill takes its tone (warning by default), and the aria text names the range and the nearest thresholds ("1.1 g of 3 g, below the 2 g threshold"). Strings are localized (en, ru, de, ar, zh).
- abd92ae: Mobile (360px) fixes:
  - Opening a Select, menu or dialog no longer shifts the page: the scroll-lock compensation rule zeroed `<body>` padding (in Storybook, its 16px padded layout). Storybook now pads the story root instead; don't pad `<body>` itself in a product (see the note in globals.css).
  - Native scrollbars everywhere (tables, code, toolbars) look like ScrollArea's: thin, no track, translucent thumb — no white track under a table in the dark theme. The dark theme also sets `color-scheme: dark` for native controls.
  - DataTable: the primary column keeps at least 200px; on a narrow screen it collapsed to 0 and its avatar overlapped the next column.
  - DataTableToolbar wraps instead of scrolling sideways; ListView's filter field stays inside the bar.
  - DataTableCell badges: the measuring copy no longer widens the page.
  - ColorPicker, Card, Popover and Tooltip never exceed the screen width (Popover/Tooltip keep 8px from the edge).
  - StatusTracker failure actions stay inside the alert (long labels truncate, full text kept as the name); LoginFormSplit's form panel shrinks with the screen; NotificationsInbox keeps the unread dot on the title's line.
  - Stories: fixed-width wrappers (`w-[320px]`) and inline button rows fit a phone.
  - `PopoverContent` and `TooltipContent` default `collisionPadding` to 8.
- 8004b2f: Mobile review (Maria, 6.11):

  - Stepper and OnboardingWizard: new default `orientation="auto"` — horizontal, but vertical on phones (under 640px) with more than two steps, or whenever the steps don't fit. Pass `horizontal` for the old behaviour.
  - TabsList: when tabs don't fit, the list shows a chevron on the side that has more; it scrolls by most of a width.
  - SecretField grows when a long key wraps, with the reveal / copy buttons on the first line.
  - TagInput: danger text and placeholder color in the error state, like the other fields.
  - DashboardOverview: the attention count sits on the title line, warning icons on the reason's first line, and the healthy state is an Alert.
  - SearchNoResults / ResultList: titles centered on their icons; LoginForm: no hidden header above the fields; Comparison tray: one pick per row on phones.

- f28dc13: Mobile review 7.11: Popover / HoverCard align to the trigger's start edge and keep 16px from the screen edge, as do all menus; DropdownMenu submenus drill down in place on phones; AlertDialog and ConfirmDialog get a close button, one divider, tighter spacing without a body, and no horizontal scroll; a floating Popover inside a sheet no longer opens a second sheet (MessagePopup); Alert stacks title and description in one column; small-text links are marked by weight, never underlined; Topbar keeps its actions at full size on a phone; Dropzone tonal icon circles; Pagination fits nine items at 360px; Table captions span the width when rows stack.
- abd92ae: Phones:
  - `Popover` gets `sheet`: below 640px it opens as a bottom Drawer (`PopoverContent` takes `sheetTitle` and `sheetClassName`). Filter, DatePicker, DateRangePicker (one month), ColorField and MessagePopup use it.
  - Scheduler starts on the day view below 640px when `defaultView` isn't set.
  - Checkbox, Radio and Switch have a 24px invisible hit area; the close buttons of Alert, Attachment and Toast get a 44px tap area on phones.
- abd92ae: Tables on a phone no longer scroll sideways by default:
  - Table and DataTable take `mobileLayout`: `stack` (default) turns each row into an item below 640px — the first / primary column as its title, the other columns as label/value pairs; `paged` keeps the table but shows the first column plus `columnsPerPage` (2) others at a time, with dots and a swipe to page through (for comparisons); `scroll` keeps the old sideways scroll.
  - Table: labels come from the column headers by themselves; TableCell `label` rewords one, `label={false}` makes a full-width cell, `stackAction` pins a cell (a remove button) to the item's top end. New `stickyFirstColumn` freezes the first column while the table scrolls sideways. Stacked parts carry explicit table roles for screen readers. Layout lives in the new `styles/table.css`.
  - DataTable: labels from the new `meta.label`, else a string `header`, else the column id. With `mobileLayout="scroll"`, `meta.pin` columns stay frozen on a phone too. Virtualized and infinite tables always stay tables.
  - TeamMembers, AccessTokens, AuditLog and BillingUsage stack; BillingUsage's stats go one per row on a phone.
  - ColorPicker: opacity moved to its own row under the RGB/HSL fields, which were too narrow for three digits four to a row.
  - New strings in every locale: `table.columnPages`, `table.showColumns`.
- 8a897c9: Motion: one carousel and one card wall instead of landing copies.

  - OrbitCarousel gains `shape="wall"` (coverflow, stops at the ends) and `shape="fan"` (cards on an arc, deals itself out, a click on a side card brings it in), plus `lean`, `center` (a drum round a word), `height` and `defaultIndex`. Cards follow the finger while dragging; the carousel is described by an arrow-keys hint and announces the position with the slide name ("2 of 8: Research"), silent while autoplay runs; wall and fan show dots.
  - MarqueeColumns gains `drive="scroll"`: the columns slide through their length with the page scroll (a Pinterest-like board), open to full height on focus, one column below 640px.
  - New hook `useScrollFrame` (ui/use-scroll-frame).
  - Removed the landing-only RingCarousel, FanCarousel and MasonryDrift; the landing stories use OrbitCarousel and MarqueeColumns.

- abd92ae: Micro-interactions built into the components (from the Motion/Micro-interactions review; adapted from Kinetics, MIT). All of them are skipped with reduced motion.

  - Checkbox: the tick is drawn along its stroke.
  - Switch: the thumb stretches while pressed, then springs across.
  - Tabs: one underline glides to the active tab and takes its width.
  - CopyButton: the copy icon shrinks away as the check springs in.
  - Rating: on a pick the stars light up one after another and the picked star throws sparks.
  - SwatchPicker: the selected swatch grows a size.
  - Chip: a toggled chip pops as it switches on.
  - NumberField: the number pops on each step; the step buttons now step from a value being typed, like the arrow keys.
  - TagInput: a new tag pops in, a removed tag pops out.
  - BadgeIndicator: the count pops when it changes (the component is now a client component).
  - New SuccessCheck: a success icon that draws itself; the Toaster uses it for `toast.success`.
  - Stepper: a segment fills when its step completes and the new current step pops.
  - Skeleton: fully rounded by default with a soft sweep instead of a pulse; pass a block radius for images and cards.
  - undoToast: a bar drains over the grace window and pauses on hover.
  - Fab: lifts on hover.

- abd92ae: More motion from the Motion/Micro-interactions review (adapted from Kinetics and CSS Loaders, MIT). All of it is skipped or softened with reduced motion.

  System-wide:
  - Bloom: DropdownMenu, ContextMenu, Menubar, Select and Popover unfold from the edge next to their trigger, and their items slide in one after another (was a fade and zoom).
  - New Spinner (the CSS Loaders Meridian arc), used by Button `loading`, Combobox, Autocomplete, Command and Dropzone.
  - Form: a submit that fails validation shakes each invalid field once.

  New variants and props:
  - Tabs: `TabsList variant="chips"` — segmented tabs with a pill that springs to the hovered tab.
  - Progress: `indeterminate`, and `segments` for a known number of stages.
  - Countdown: `appearance="ring"` (with `from`), a draining ring with a check at zero.
  - Button: `success` — a tick draws itself in place of the icon.
  - BadgeIndicator: `pulse` / `pulseKey` — two rings spread three times, then rest.
  - New FabSpeedDial, HoldToTalk, WheelPicker and ChatTyping components.
  - Locales: `chat.typing`, `holdToTalk`, `speedDial` strings in all five languages.

- abd92ae: Motion presets for landing pages (new Storybook category "Motion"), ported from Kinetics (MIT, kinetics.colorion.co) onto Theya's motion tokens, no animation library:
  - `Reveal` / `RevealGroup` — content eases in when it scrolls into view (`rise`, `fade`, `scale`, `blur`), groups one child after another.
  - `CountUp` — a headline number counts up in view; screen readers get the final value.
  - `Marquee` — an endless logo / quote strip; pauses on hover, focus and its own pause button (WCAG 2.2.2); the duplicate copy is hidden and inert.
  - `TextEffect` — `split`, `scramble`, `shimmer`, `typewriter` headline effects; the plain text is always there for screen readers.
  - `SurfaceEffect` — `spotlight`, `beam`, `tilt`, `shine`, `lift` on cards; `Aurora` — a drifting brand-color field behind a hero.
  - `useInView` / `useReducedMotion` hooks. Everything is still under prefers-reduced-motion.
  - Tokens: `motion.duration.slower` (450ms, `duration-slower`) and `motion.easing.glide` (`cubic-bezier(0.16, 1, 0.3, 1)`, `ease-glide`) — for landing entrances only.
  - New strings in every locale: `marquee.pause`, `marquee.play`.
- abd92ae: Demo content reads as a generic cloud platform instead of a hosting control panel. `SearchType` in `blocks/search/types`: `'mailbox'` is replaced by `'project'` (demo index and group order follow). Catalog demo items list runtimes and frameworks as compatibility; "Malware Sweep" is now "Secret Scanner" (`secret-scanner`). Story and guideline examples no longer use WordPress, wp-cli or PHP; the fullscreen Dialog wizard moves a project to another region.
- 3e243e3: OrbitCarousel: three more shapes — `rolodex` (cards turning round a horizontal axis behind them, like a card file; ↑ / ↓), `stack` (a compact pile stepping diagonally, smaller and dimmer behind) and `cascade` (a tilted staircase in perspective). All three wrap round and share the carousel's keys, drag, announcements and reduced-motion behaviour.
- 5532488: The package can now be installed outside the monorepo. `pnpm pack` / `pnpm publish` build `dist/` (one JS + `.d.ts` file per module, each keeping its `'use client'`) and swap `exports` for `publishConfig.exports`, which point there. `@theya/shadcn/styles/globals.css` in the tarball carries the token CSS and fonts itself and tells the app's Tailwind to scan `dist/`. `tailwindcss ^4` is now a peer dependency. Inside the workspace nothing changes: `exports` still point at the sources.
- abd92ae: Product profiles: `<html data-brand="<name>">` recolors the primary (blue) ramp for a product without touching components. Profiles are `src/profiles/<name>.json` (`{ hue, chroma? }`); the build re-hues every blue step in OKLCH keeping its lightness, so contrast stays where it was, and fails if a step drops under 4.5:1 / 3:1 or the hue sits within 20° of a status color. Generated into `build/css/profiles.css`, imported by `globals.css`. Two demo profiles: `violet`, `magenta`; Storybook has a Brand toolbar switch.
- abd92ae: Full product themes: a profile in `src/profiles/<name>.json` can now set the primary fill and the text on it (`primary`, `onPrimary`), re-hue the neutral ramps (`neutral`), pin any semantic token per mode (`light.tokens`, `dark.tokens`), swap the typeface (`font`) and reshape radii (`radius`: ramp scale, one radius for all buttons / fields), with contrast and status-hue checks and an `accept` list for deliberate deviations. Two themes: `iris` (violet, Onest, tighter radii) and `lime` (lime with dark text, Manrope, pill buttons), light and dark. Manrope and Onest are self-hosted in `@theya/tokens/fonts` (loaded only where a theme uses them). Text and icons on the primary fill (Button, Chip, Avatar, Checkbox, Timeline, Sidebar mark, shadcn `--primary-foreground`) now use the on-primary token, and Button / TextField / Select read `--theme-radius-button` / `--theme-radius-field`; Theya's own look is unchanged.
- abd92ae: React 19 support: peer dependencies are now `react` / `react-dom` `^18.3.0 || ^19.0.0`. CI runs the types and every play + axe test on React 19 too (new `react-19` job), alongside the React 18 jobs.
- abd92ae: Remove props that were accepted but had no effect.

  - DataTableCell (`kind="number"`): `format` is removed; it was never applied to the field.
  - MaskedInput: `separate` is removed (also from `MaskedInputModifyResult`); it never changed how deleting works.

- abd92ae: Five patterns renamed, together with their entry points (`@theya/shadcn/blocks/…`), prop types and Storybook ids:

  - `AppShell` → `WorkspaceLayout` (`blocks/workspace-layout`; `AppShellNavItem`, `AppShellNavGroup`, `AppShellCrumb`, `AppShellProps` → `WorkspaceLayout…`)
  - `DetailScreen` → `Details` (`blocks/details`)
  - `SettingsScreen` → `Preferences` (`blocks/preferences`)
  - `ApiKeys` → `AccessTokens` (`blocks/access-tokens`; `ApiKey` type → `AccessToken`)
  - `ListScreen` → `ListView` (`blocks/list-view`)

  Behaviour, props and on-screen text are unchanged; update imports and component names.

- abd92ae: Right-to-left layouts. Components use logical utilities (ms/me, ps/pe, start/end, text-start/end, border-s/e, rounded-s/e) so they mirror under `dir="rtl"`, and `pnpm api:check` now rejects physical ones (`scripts/check-rtl.mjs`, with `--fix`). Directional icons flip; Switch, Progress and Stepper mirror; `TheyaLocaleProvider` passes `dir` to Radix (`DirectionProvider`, new dependency `@radix-ui/react-direction`), so Slider, Tabs, menus and submenus follow it; Carousel and ProductTour arrows follow the reading direction; Drawer accepts `direction="start" | "end"`. Code surfaces and Kbd stay left-to-right. Also: ProductTour no longer loses arrow keys while focus passes through `<body>` between steps, and `useRef` calls are React 19 compatible.
- abd92ae: Scheduler: below 640px the week view is a list — each day with its events as full-width rows (all-day first), "No events" on empty days, and the day heading opens the day view. The seven-column grid made events about 15px wide on a phone, under the 24px target size (WCAG 2.5.8). New locale key `scheduler.noEvents` in all five locales.

  On phones the visible range ("Oct 5 – 11, 2026") also gets its own row under the buttons instead of truncating to "Oct…".

- 152ee3b: SiteFooter: `logo` (the product mark instead of the initial-in-a-square) and `contentClassName` (e.g. `container-display`, to line the footer up with a landing page's sections). New story Patterns: Landing / Landing page — the landing blocks put together as one page template.
- 8375138: Built-in labels say what they act on (WCAG 2.4.6), so several of the same control on a page stay distinct:

  - NumberField steppers: "Decrease/Increase {label}" when the field has an aria-label.
  - TextField and Autocomplete clear buttons: "Clear {label}".
  - Sidebar item actions: "More actions for {item}"; new `actionsLabel` prop on SidebarItem.
  - DataTable row menu: "Actions for {row}" when `getRowLabel` is set.
  - CopyButton: new `subject` prop ("Copy API key" for assistive tech; the visible label stays "Copy").
  - ColorField: "Choose color for {label}", and the picker popover is named by the label.
  - Dropzone: the picker button is named "Choose files"; the status line describes it.
  - ConfirmDialog: a neutral confirm defaults to "Confirm"; "Delete" stays for `tone="danger"`.
  - Alert: "Dismiss alert". DataTableCell: "{n} items" instead of "{n} badges". Sparkline: the default name adds the range.

  New locale keys in all five languages: `numberField.decrementFor/incrementFor`, `textField.clearFor`, `sidebar.moreActionsFor`, `copyButton.copyFor`, `confirmDialog.confirmNeutral`, `dataTable.rowActionsFor`, `dropzone.choose`, `colorPicker.openFor`, `chart.spark`. The Storybook test scripts allow 30 s per story (the accessibility matrix needs more than 15 s under load).

- 3b8d06b: State shadow tokens (preparation for a Neumorphism theme). New semantic tokens `--shadow-control`, `--shadow-control-hover`, `--shadow-control-pressed`, `--shadow-field`, `--shadow-track`, `--shadow-thumb`, `--shadow-thumb-hover`, `--shadow-raised`, `--shadow-card`, `--shadow-card-hover`, with matching utilities (`shadow-control`, `shadow-field`, …). In the default theme they keep today's look: none for controls, fields and tracks; the same elevation step for thumbs, the Tabs chip pill and Card.

  Button, Toggle, ToggleGroup, pressable Chip, Tabs, every text field and picker trigger, Checkbox, Radio, OptionCard, Switch, Slider and Card now take their shadows from these tokens. A state shadow is drawn in its own box-shadow slot, so it stacks with the focus ring instead of being replaced by it: a focused Slider thumb keeps its shadow, and a focused interactive Card still lifts on hover (the `not-focus-within` guard is gone). Documented on Foundations → Elevation.

- 5e5bd67: Status messages reach screen readers without moving focus (WCAG 4.1.3).

  - New `announce(message, politeness?)` in `@theya/shadcn/lib/announce`: speaks a message through a shared, visually hidden live region. The region sits inside the top-most open dialog when there is one, so messages from inside a modal aren't hidden by it. Use it for messages whose own element mounts with the text already in it, or lives outside an open dialog.
  - Command: the `CommandEmpty` text is spoken through a status region on the menu ("No results found." used to appear silently).
  - Countdown: says when the time is up (the `completed` text, or the new `t.countdown.ended`).
  - Terminal: the connection status line is a `role="status"` region.
  - StickyActionBar: a changed `message` is announced while the bar is open (the bar mounts with it, so its own `aria-live` was never read).
  - DataTableToolbar: the selected count is announced when it changes.
  - Dropzone: upload status changes (uploading, done) are announced.
  - Patterns: NotificationsInbox (result text), PasswordReset (link sent again), OrderHistory ("Showing X of Y"), Comparison (item count, "These items match on every attribute."), FacetedList (result count, "No matches."), Cart (promo code errors).
  - New locale key `countdown.ended` in all five locales.

- e691c5f: SurfaceEffect: `effect="reveal"` (Hover Mask) — a second picture (`reveal`) shows through a circle that follows the pointer and opens to `revealSize` (default 8rem). Decorative: the revealed layer is aria-hidden; nothing on touch; no transition with reduced motion.
- abd92ae: Table and DataTable row-height custom properties renamed: `--wp-row-h` → `--dt-row-h`, `--wp-row-h-2` → `--dt-row-h-2`, `--wp-cell-h` → `--dt-cell-h`. Anything that sets or reads the old names needs the new ones. Also: code comments no longer describe components in terms of an outside reference implementation.
- daf25b2: New `ThemeScript` (`ui/theme-script`): an inline script for the document head that applies the remembered theme and density before the first paint, so a dark page no longer flashes light. `useTheme().setTheme` and `useDensity().setDensity` (ThemeToggle, DensityToggle) now remember the choice in localStorage. Avatar infers `type` from `src` / `initials` / `icon` when neither `type` nor children are given (`initials` alone used to render an empty circle), and an `iconOnly` Button renders an icon passed as children when there is no `leftIcon` (it used to render an empty button).
- abd92ae: Toggle and ToggleGroupItem: icon-only controls are now square at every size. The side padding used to win over `min-w`, so `sm` rendered 36×32 and outlined `md` 42×40. Icon-only content is detected automatically (a single icon child); the new `iconOnly` prop overrides the detection. Toggles with a text label are unchanged.
- ade9e6b: New `TruncatedText`: one line that ends in an ellipsis and shows the whole text in a tooltip while it is cut (on hover and on keyboard focus of its control; cut text with no focusable control becomes a tab stop). DataTableCell, ListItem, Select, DatePicker, DateRangePicker, Metric, Scheduler and InlineEdit use it for long user data. Short interface labels wrap instead of truncating: Table and DataTable headers, DataTableCell status and usage labels, Metric labels, Sidebar brand and section labels, Kanban column titles, Comparison item names. With text at 200% or WCAG text spacing nothing is lost any more (WCAG 1.4.4 / 1.4.12).
- b1235ea: UploadPanel (Files): files uploading in the background, in a panel in the corner — "Uploading 3 files · 45% · 7 seconds left", expand for each file with its bar, pause / resume, retry and cancel; "Uploaded 3 files" with a close button at the end. Holds no upload logic; a named region with state-only announcements. New locale strings under `uploadPanel`. Attachment's upload bar sits 8px under the meta line (4px grid).
- abd92ae: Works in React Server Components (Next.js App Router): every module that needs the browser — hooks, event handlers, context, Radix and other client libraries — now starts with `'use client'`, so server components can import Theya directly. `pnpm api:check` (and CI) fails when a client module is missing the directive.
- e56456c: Visible labels and instructions (WCAG 3.3.2):

  - New `label` prop (plus `description`, `required`, `optional` where they apply) on NumberField, Rating, WheelPicker, TagInput and DateTimePicker. DateTimePicker's label names the date field and, as "{label} time", the time field; NumberField's steppers take it ("Increase Replicas"); a click on WheelPicker's label focuses the wheel.
  - MaskedInput types `label`, `description`, `required` and `optional` (they always reached TextField).
  - ColorPicker: a visible letter before each channel field (R/G/B, H/S/L); channel names are localized (`colorPicker.channels`, `colorPicker.captions`).
  - FilterField: the number filter shows labelled Min and Max fields side by side, at the text filter's size and spacing.
  - SwatchPicker: `required` shows the red asterisk after the legend.

- abd92ae: Prop and type names now follow Theya's vocabulary (`tone` for color/meaning, `neutral` instead of `default`, size steps for spacing). Rendered output is unchanged, apart from Card's `data-tone` and DialogContent's `data-gap` values.

  - Card: `severity` → `tone`, value `default` → `neutral` (still the default)
  - Card: type `CardSeverity` → `CardTone`
  - Card: data attribute `data-severity` → `data-tone`
  - ListView: row action `destructive: true` → `tone: 'danger'` (`ListRowAction.tone` is `'neutral' | 'danger'`, default `neutral`)
  - AuditLog: category option `badge` → `tone` (`AuditCategoryMeta`)
  - BillingUsage: plan option `badge` → `tone` (`BillingPlan`)
  - TeamMembers: role option `badge` → `tone` (`TeamRoleOption`)
  - DataTableToolbar: bulk action `destructive: true` → `tone: 'danger'` (`DataTableBulkAction.tone` is now `'neutral' | 'danger'`, default `neutral`; the old `tone` field took any Button tone but never changed what was shown, so it is replaced)
  - SelectItem: status-dot prop `status` → `tone` (same values)
  - Combobox: `showTrigger` → `showChevron`
  - Combobox: `triggerLabel` → `chevronLabel`
  - FilterField: `searchTipLabel` → `searchLabel`
  - ToolbarGroup: `appearance` → `type` (`'single' | 'multiple'`, default `multiple`)
  - AlertDialog, AlertDialogHeader, AlertDialogFooter, ConfirmDialog: `gap` / `contentGap` value `default` → `md`
  - AlertDialog, AlertDialogHeader, AlertDialogFooter, ConfirmDialog: `gap` / `contentGap` value `compact` → `sm`
  - DialogContent: `gap` value `default` → `md` (still the default)
  - DialogContent: `gap` value `compact` → `sm`
  - DialogContent: data attribute `data-gap` now carries `md` / `sm` / `none`
  - MaskedInput: type `Track` → `MaskedInputTrack`
  - MaskedInput: type `Modify` → `MaskedInputModify`
  - MaskedInput: type `ModifyResult` → `MaskedInputModifyResult`

  Update the prop names and values where you use them; behaviour and on-screen text are unchanged.

- abd92ae: New `warnDeprecated(key, message)` in `@theya/shadcn/lib/deprecation`: a dev-only, once-per-key console warning for deprecated props and exports (see the deprecation policy in RELEASING.md).
- 11daeb8: WCAG 2.2 reviews of 1.3.5, 2.1.4, 2.2.1 and 3.2.2 for every component they apply to, recorded in `a11y/manual.json`, with these fixes:

  - Toasts (2.2.1): keyboard focus inside the toasts now pauses the timer, like hover (Sonner alone only paused on hover). A toast with an `action` or `cancel` stays until dismissed unless you pass a `duration`. SecretField's copy-failed toast stays when it is the only explanation.
  - Shortcuts (2.1.4): KeyboardShortcuts `hotkey` and the SearchBox block's `shortcut` accept a chord such as `"Mod+/"` (⌘ on Apple, Ctrl elsewhere), so apps can let users remap them; a bare character is still ignored while typing. New `lib/hotkey` helpers.
  - Autofill (1.3.5): Password defaults to `autoComplete="current-password"` (pass `"new-password"` when setting one). Autocomplete and Combobox take `autoComplete` (default `"off"`). PhoneField's `autoComplete` (default `"tel"`) can be overridden. InlineEdit passes `autoComplete` to its multiline field too.

### Patch Changes

- 0122931: Three accessibility decisions (Maria, 2026-10-24):

  - Current item by more than color (WCAG 1.4.1): the active SidebarItem and the current section in Preferences' nav are semibold with a 2px bar at the start edge, in the text color, besides the tinted fill.
  - Dark danger status (1.4.11): `color.bg-danger-status` in the dark theme is red-200 (#f05a7e), 4.3:1 on `bg-surface` like the other status tones; it was red-400 at 2.08:1. StatusDot, Timeline dots, BadgeIndicator and AccountMenu's attention dot use it. BadgeIndicator's danger count is dark ink on it in the dark theme (5.5:1).
  - Visible filter labels (3.3.2): AuditLog's category and date filters, OrderHistory's status select and the sort selects in Reviews and SavedItems have an inline label (Category, Date, Status, Sort by) instead of a placeholder or an aria-label only.

- abd92ae: Accessibility: browser checks for WCAG 2.5.3, 2.4.7, 1.4.12 and 1.4.4 (`pnpm a11y:auto` against a running Storybook) feed the criteria matrix. Fixes they found:
  - Toasts are Tab stops; they now show Theya's focus ring instead of Sonner's faint 2px one.
  - PromptArea scrolls instead of clipping when text spacing grows after it has sized itself (1.4.12).
- abd92ae: `spec/a11y.json` now crosses all 55 WCAG 2.2 A/AA criteria with every component: which criteria apply (read from the code), and whether each is verified, partly verified, not verified yet, or an accepted deviation. Shown on Design System / Accessibility (new "By criterion" table) and on each component's Docs page.
- 330e09f: Accessibility matrix covers the 42 patterns. `pnpm a11y` builds a row per pattern the same way as for components (axe on every story, keyboard play tests, the browser checks from `a11y-auto`, motion and forced colors), with each pattern's code-read notes from `a11y/patterns-notes.json` counted as a manual review. Design System/Accessibility shows a "By pattern" table and a Patterns column per criterion, and each pattern's Docs page shows its status.

  Found on the way:
  - Cart: "Save for later" and "Move to cart" are now named "Save for later: Pro plan" / "Move to cart: Pro plan", so the visible label starts the accessible name (WCAG 2.5.3, voice control).
  - Stepper: the step circle that repeats the step's label button for the mouse is marked `data-pointer-shortcut`, and `a11y-auto` no longer reports it as pointer-only. `a11y-auto` also skips a control that disabled itself while Tab moved through the page (Preferences' Scroll to bottom at the end of the page).

- abd92ae: Accessibility matrix: every component's Docs page now ends its Accessibility section with a WCAG 2.2 AA status (axe coverage in both themes, keyboard play tests, reduced motion, high contrast, screen-reader passes, accepted deviations), and Design System / Accessibility shows the whole table with filters. Generated into `spec/a11y.json` by `pnpm a11y` from the tests and the code plus `a11y/manual.json`; `pnpm api:check` fails when it is stale. Carousel indicators no longer animate their width under reduced motion.
- 52c9445: Contrast fixes: a paused upload's progress track (UploadPanel, Attachment) uses the subtle icon color instead of the strong neutral fill (1.6:1 → over 5:1 in both themes); SiteFooter's language Select takes the strong border on the tinted footer; DepthTunnel's avatar row is no longer faded.
- 191ee7d: Accessibility-tree fixes found by the new tree check (`pnpm a11y:tree`):

  - Decorative icons are hidden from assistive tech where the component takes consumer content: the icon in Alert, ListItem's `leading` and `trailing`, TextField's `rightIcon`, DataTableCell's primary `leading` (a bare SVG without a name gets `aria-hidden`; controls and named images are left alone). Attachment and File type icons, the Tooltip arrow and UndoToast's default trash icon are hidden too. Chrome exposed each as an unnamed image ("graphic" in NVDA).
  - ChartRangeSelection hides the Recharts plot from assistive tech; the group's name, help and live announcements carry the range.
  - Select's listbox is named after its trigger (its aria-label or Label); Combobox's listbox gets the same name as its popover.
  - TimeField without `onInvalidInput` keeps the reason it rejected a value attached to the field as its description while the field is invalid (it was only announced once).

- 1fcfe7b: Non-text contrast and state cues (WCAG 1.4.11 / 1.4.1):
  - Calendar (and DatePicker, DateRangePicker, DateTimePicker), Stepper, Scheduler: in dark theme the blue selected / current / today fill gets a 1px light primary edge, as Checkbox. Mid-range days in Calendar carry a primary line above and below.
  - Scheduler: the "now" line uses icon-danger; the phone week list shows "· Today" next to the current day.
  - Meter, ProgressRing, Sparkline (and DataTableCell kind="sparkline"): fills and strokes use icon-* tones. Meter's warning stays yellow in light theme (recorded deviation).
  - ChartRangeSelection: the selected range is outlined with border-primary at full opacity.
  - RangeField: histogram bars are border (out of range) and icon-primary (in range).
  - UsageBar: segments are separated by a 2px gap; purple 500 -> 400.
  - SwatchPicker: selection ring uses border-primary. ColorPicker / SwatchPicker: thumb and slash outline referenced a missing token (--black-a300), so it never rendered; now gray-400.
  - ProductTour: 2px primary outline around the spotlight.
  - UndoToast: drain bar at 60% of the text color (was 30%).
  - Tabs chips: the active chip is semibold.
  - RichTextEditor: a pressed format button looks like an on outlined Toggle (tonal fill, primary icon, primary outline).
  - FeedbackWidget: a picked reason chip shows a check icon.
- c05d67e: More block defaults follow the Aether demo instead of the hosting demo: AccessTokens, AuditLog (category `deploy` → `export`), ListView, TeamMembers, NotificationsInbox (object options), OnboardingWizard (creates a client portal; step id `portal`, plan id `free`), Preferences (switch ids `export-failures`, `license-expiry`), the account, catalog, commerce, search and navigation demo data, FacetedList / CategoryLanding noun ("product"), SearchBox placeholder and the Cart empty state. The search demo's `SearchType` keys are now `gallery | photo | client | license | setting | article`. Apps that pass their own data see no change.
- f67a86c: Demo defaults in blocks follow the new Aether demo (a platform for photographers) instead of the hosting demo: WorkspaceLayout (brand, menu, user), DashboardOverview (attention items, stats, storage, activity, chart title), BillingUsage, LoginForm and LoginFormSplit (app name, email placeholder), Checkout, CancellationFlow and SearchNoResults copy. Apps that pass their own data see no change.
- e36f96b: Attachment: the file-type icon now fills its box (16px in pill / row, 24px in card). The SVG kept iconoir's default 1.5em size, so in a pill it rendered 16×23 and overflowed its box, and in a card it was 22.5px instead of 24.
- 253a47a: Attachment (and File through it): a cut file name or meta line ("801 KB, PNG image") shows the whole text in a tooltip, via TruncatedText. The tooltip opens on keyboard focus of the row's link or click button; a static row with no control makes the cut text a tab stop. TruncatedText gains `side` and finds a control beside the text (`data-truncate-owner` inside a `data-truncate-scope`), not only one around it.
- 75a9429: BadgeIndicator counts reach 4.5:1 in both themes (WCAG 1.4.3). Filled success is dark ink (5.2:1, white was 3.45:1); filled warning is dark ink in the dark theme too (5.2:1, was 3.45:1). Outlined success and warning use the `-on-tonal` text, which was about 3.6:1 on the translucent tint in dark and is now 6:1 and 7:1.
- abd92ae: SurfaceEffect `beam`: the light now runs along the sides of a wide card too, not only its top and bottom edges.
- f67a86c: BottomNav: a label wraps to a second line (breaking inside a long word if needed) instead of being cut with an ellipsis, so it stays whole with 200% text or wider text spacing (WCAG 1.4.4, 1.4.12).
- 6222da8: Button: label changes ("Save changes" → "Saving…" → "Saved") are announced through the shared announcer (`announce()`), not an `aria-live` span inside the button. VoiceOver with Safari stayed silent when the live region sat in the focused button (found in the manual screen-reader pass). The first render is never announced. CopyButton's "Copied" uses the same path.
- abd92ae: Button labels now use the button typography weight token (`--typography-button-{s,m,l}-weight`, medium 375) instead of `font-normal` (275), matching the token and the Figma library. Labels render slightly bolder and up to 1px wider.
- abd92ae: CardMedia: default banner height is 180px (was 177px), on the 4px grid. Pass `height` to keep the old value.
- c41217c: Card: a selectable card with an explicit `size` now keeps the left inset for its checkbox/radio — the per-size padding used to override it, so the control overlapped the title.
- abd92ae: Catalog demo data: hardware items use the new abstract JPG pictures instead of the SVG drawings, and screenshot `alt` texts describe what the pictures actually show.
- 7240637: Catalog: an item can say what its usage count means with `usageNoun` ("38.8k subscribers", "320 renters"); the default stays "installs". Comparison names that row after the items' noun, and FacetedList's sort reads "Most popular" instead of "Most installed".
- ca1aaca: TagInput and multiple Combobox: with chips, the side padding now equals the gap above and below a chip (4px sm, 8px md from the outer edge), so chips sit evenly inside the field. Empty fields keep TextField's text inset.
- 3708e0a: Chip: the remove ✕ now takes the chip's text color (it rendered in the primary blue on every chip).
- abd92ae: CodeEditor: the editing area is an explicit tab stop (`tabindex="0"`), so accessibility checkers see its scroll box as keyboard-reachable. No change for users.
- 781b3e4: Code text renders one pixel smaller than the text around it (font-size-adjust on font-mono / font-code and Prose code): 14px in 15px body text, scaled the same way at every other size. Tune it with --font-code-adjust.
- abd92ae: The code syntax palette (Luna Pro) is now tokens instead of hand-written CSS in globals.css: `color.code.{bg,text,tag,attribute,string,number,selector,comment,invalid}` (Light in the default theme, Midnight in dark) and the fixed `color.code.*-inverse` set plus `code.border-inverse` in `src/code/color.json`. CSS variable names and values are unchanged (`--color-code-*`); the palette now also reaches the DTCG export and Figma (`code/…` in the semantic collection).
- b1cc467: Text contrast fixes found by `pnpm a11y:contrast` (WCAG 1.4.3):

  - Light code palette: `color.code.comment` #a0aab4 → #63717e (2.18:1 → 4.63:1 on `code.bg`; also the line-number gutter) and `color.code.number` #b66a1a → #a25e17 (3.83:1 → 4.68:1), darkened in-hue like `code.tag` before. The dark palette already passed.
  - WheelPicker: the dimmed rows are at 80% opacity (5.4:1), were 60% (3.25:1); the scale-down still sets them back.

- 9dd78d6: Comparison and FacetedList announce their counts 700 ms after a checkbox toggle, as DataTableToolbar does: VoiceOver in Safari dropped a count that arrived while it was still reading the checkbox.
- 2ad18f7: New `pnpm a11y:contrast` (scripts/contrast-scan.mjs): measures the contrast of every visible text run in every story, light and dark, including text axe skips (aria-hidden counts, translucent backgrounds composited down to an opaque layer). First run's fixes:

  - Card: a tone card's description is `text-subtle` in both themes (success was 4.39:1 in light).
  - Dropzone: the success state's "Uploaded on" line is `text-success-on-tonal` (was 3.59:1 in dark).

- 38f830a: CopyButton keeps one width ("Copy" and "Copied" share a grid cell), so nothing jumps and VoiceOver's cursor frame matches the button. Button no longer announces a return to its resting label ("Copied" → "Copy", "Saved" → "Save changes"), which cut off the message before it; text inside aria-hidden is left out of what Button announces.
- abd92ae: Countdown: `appearance="blocks"` at `size="lg"` uses slightly smaller tiles below the `sm` breakpoint, so four units fit a 360px phone.
- 3e9ddfb: Topbar: the search results panel now stops at the bottom of the viewport and scrolls. Its max height pointed at `--available-height`, which nothing sets, so the panel could run off-screen. `pnpm api:check` now fails on any `var(--…)` that nothing declares (`scripts/check-css-vars.mjs`).
- a6e80b2: Dark theme, second round:
  - Popovers, menus, Command, HoverCard and other `bg-surface-overlay` surfaces are now a step lighter than the page (new `slate-650`, #303150) instead of darker (slate-900), so they read as raised. Toasts use the same surface; the `dark` Toaster and tooltips (`bg-surface-overlay-dark`) stay dark.
  - Field fill (`bg-input`) is `slate-900` instead of pure black.
  - Text hierarchy is spread a little wider: `text-subtle` slate-050 → new `slate-030` (lighter), `text-subtler` slate-100 → new `slate-150` (dimmer), still at least 4.5:1 on hover fills and in menus.
  - Filled buttons no longer sink into the page when pressed: each pressed step (and success hover) is half a ramp step instead of a full one. New primitives `blue-650`, `green-650`, `green-675`, `cyan-650`, `graphite-650`, `slate-475`; danger and warning pressed take the new `red-700` and `orange-700` (see the red/orange ramp renumbering). White text contrast only goes up. Light theme unchanged.
- a3fb19f: Dark theme visual pass (hierarchy that axe can't check):
  - `bg-primary-subtle` (dark): 50% → 30% blue, hover 40%, pressed 50% — the same steps the iris and lime themes already use. Tonal primary buttons, selected table and tree rows, the active Sidebar item and primary avatars no longer look almost like filled primary.
  - `bg-secondary-hover` / `-pressed` (dark): gray-a300 / gray-a400. The unchecked Switch track now changes on hover in dark (it didn't change before).
  - New `bg-surface-sunken` (gray-010 light, slate-800 dark): a recessed track or well for raised items. The Tabs chips track, WheelPicker and Kanban columns use it, so the active chip, the WheelPicker selection and Kanban cards look raised in dark instead of sunk. In light, WheelPicker and Kanban columns go from gray-005 to gray-010 (cards stand out a little more); Tabs chips are unchanged.
  - New `text-placeholder` (slate-450 light, slate-200 dark): field placeholders. In dark they were slate-100, hard to tell from typed values. Light is unchanged.
  - New `bg-input-disabled` (gray-005 light, slate-800 dark): the fill of disabled and read-only fields. In dark a disabled field was lighter than an enabled (black) one. Light is unchanged.
  - Things that float or stick over content no longer let it show through in dark (tonal fills are translucent there): the tonal FAB (and FabSpeedDial actions), TableHead (sticky DataTable header, frozen first column) and the hover / selected fill of pinned DataTable cells now paint their tint over the opaque surface. They look the same as before.
- caba4b3: Storybook: Default stories open untouched — their interaction tests moved to "Test: interactions" stories (hidden from the Docs page). ItemPage demo gallery: distinct second image (cyan) so the thumbnails have distinct names.
- 21e6e67: New `border-subtler-on-primary`: the divider inside a primary-filled surface. Theya keeps white at 30%; a theme with a light fill and dark text on it (lime) gets white at 60%, a light line without a darker green tint. The filled Card's divider uses it: in lime it was almost invisible.
- bf7a942: Rating and NumberField read their spring easing from the `--motion-easing-spring` token instead of a copied cubic-bezier, so a theme that changes the spring now reaches them too. Docs brought in line with the code: Foundations / Focus ring (every ring is 4px; the inset ring is `focus-ring-inset`, used by Tree rows and underline Tabs), Foundations / Elevation (Card, Switch and Slider thumbs, the Tabs chip take their shadows through the state tokens), README component count, TESTING (what `pnpm api:check` checks).
- abd92ae: Closing a Drawer (and PushSheet's phone overlay) returns focus to whatever opened it. vaul keeps the panel mounted through its exit animation and then dropped focus on `<body>` (WCAG 2.4.3) — with a DrawerTrigger and without one. Found by the new mobile play tests.
- 8fb11d1: Removed demo pictures no story uses any more (the mesh and iridescent gradients, the cube renders, the product photos); the stories run on the shared silk set.
- abd92ae: Dropzone: fills its container up to 450px instead of a fixed 450px, so it fits phone screens.
- f182269: Light shadows take the page's hue (a desaturated indigo, rgba(61, 72, 143)) and are lighter, so they no longer read as grey dirt on the lavender-white surfaces. OrbitCarousel: cards away from the front fade into the page instead of being darkened with a brightness filter (fan, stack and cascade rely on scale and stacking order only).
- abd92ae: Phones: text in every editable field (input, textarea, select, contenteditable) is at least 16px below `sm`, so iOS Safari no longer zooms the page on focus. ColorPicker's "Change photo" button is visible on touch devices; the Preferences floating buttons clear the home indicator.
- abd92ae: TextField, TextArea, Select, NumberField: a fixed `widthSize` (md/lg/xl) no longer overflows a narrower container — the field shrinks to fit, e.g. on a phone.
- abd92ae: TextField, TextArea: with `labelPosition="left"` the label moves above the field below the `sm` breakpoint, where a 216px label column leaves no room for the field.
- c52d3c3: Attachment pill: the kind icon sits on the name's line, not centered on name + meta. OrbitCarousel wheel: the next cards wait above, so Next (↓), ArrowDown and a downward drag all roll the rim down. Small-text links follow the rule (no underline, even on hover; medium weight, hover is the color): SiteFooter legal links, Scheduler "more", FacetedList, SearchBox, Cart, OrderReview, OnboardingWizard. Stories: Attachment and File card grids show two tiles per row on phones, Localized labels one.
- 4c97c54: FilterField's popover is a fixed 320px for the list and every editor, so it no longer jumps between steps or grows as you type. ColorPicker's opacity field drops its "Opacity" caption and sits under the format select at the same width.
- abd92ae: Load Fira Code 500 alongside 400. Mono labels with `font-medium` (CodeBlock filename and about ten others) were fake-bolded from the regular weight.
- abd92ae: Preselected Combobox, TimeField and DateTimePicker show their value on the first render instead of a frame later. `useTheme` (and ThemeToggle) reads the current theme on the first render and follows `data-theme` changes, so several toggles on a page stay in sync.
- abd92ae: `typography.font-family.code` is now `'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace` (was `Inconsolata`, which nothing rendered: globals.css put Fira Code in front of it). `--font-code` and `--font-mono` read the token directly, so code, Figma's `font-family/code` variable and the DTCG export name the same family.
- 8aad291: - FormMessage: an error is now `role="alert"` with the error icon, like FieldError, so it is spoken when it appears as you leave a field (WCAG 4.1.3) and doesn't rest on red alone. Found by the VoiceOver dry run.
  - ChartRangeSelection: the wrapped chart's Recharts accessibility layer is turned off, so the selector is one tab stop; the inner `svg role="application"` was a second, unnamed one with different arrow keys.
- fba928c: Published to GitHub Packages as `@msstewie-afk/theya-shadcn` (private; install under the old name with `@theya/shadcn@npm:@msstewie-afk/theya-shadcn`, see RELEASING.md). Development and the main CI jobs moved to React 19; React 18.3 is still supported and checked by its own CI job.
- ce13496: 4px grid: the last off-grid spacing in components. AvatarGroup lg overlap 10 → 12px; Alert actions 10 → 12px below the text; Stat delta and PageHeader description 6 → 4px under their value / title; ListView toolbar and WorkspaceLayout sidebar footer gap 10 → 8px; ToolbarLink side padding 10 → 8px (as Button sm); DataTable row-menu note and Scheduler phone events 10 → 12px; Reviews rows, MegaMenu "All products" link, SavedItems image and the RichTextEditor toolbar 6 → 8px horizontally. Vertical paddings and component heights are unchanged.
- abd92ae: Sizes moved onto the 4px grid: Calendar day cells 34px → 32px and caption 30px → 32px; Pagination cells 30px → 32px (Button md); Dropzone max width 450px → 448px, file-row icon gap 10px → 8px, row separators 6px → 8px; FilterField inner padding 3px → 4px; DropdownMenu and Menubar shortcuts 11px → 12px (text-body-xs, as in ContextMenu).
- 5423324: The page reserves the scrollbar gutter from 640px only: phones have overlay scrollbars, and on a desktop with always-on scrollbars (Safari) a 360px frame showed a white 13px strip and lost that width.
- 5cb3e35: Text contrast in hover states, dark theme (WCAG 1.4.3). Checked by hovering every interactive element in every story:
  - Badge `neutral` and the Sidebar count badge use `text-subtle` instead of `text-subtler`; on a hovered row the stacked fills put them at 3.5–4.0:1. Light is a shade darker too, like Chip `neutral`.
  - Card with a `tone`, or selected: the description uses `text-subtle` in dark (was 3.9:1 under a hovered child). Light unchanged.
  - `text-link-on-tonal` (dark) blue-100 → blue-050: a primary Badge on a selected (primary-tinted) Card was 4.46:1, now 4.93:1.
- b4e5658: Progress, Slider and PasswordStrengthMeter fills use the icon color tokens (as Meter already does): the same colors in light, and in dark the fill now reaches 3:1 against its track (WCAG 1.4.11; the brand fill was 2.0:1, danger 1.36:1). PasswordStrengthMeter keeps the yellow warning fill in light, like Meter.
- abd92ae: - Iris radii: profiles can pin one radius step with `radius.anchor` and scale the rest from it. Iris sets fields (`lg`) to 2px: sm 1, md 1, lg 2, xl 3, 2xl 3, 3xl 4, 4xl 5, 5xl 11px (was ×0.75), so Iris reads clearly sharper than Theya and Lime.
  - Sidebar and Topbar edges use `border-subtle`, like cards.
- 352c6ec: Keyboard (WCAG 2.1.1): DataTable rows with `onRowClick` are Tab stops on desktop too and open with Enter or Space (they already were in the phone list); the pointer cursor shows only on rows a click opens. Pagination's disabled previous/next no longer show a pointer cursor. `pnpm a11y:auto` now also Tabs through every story (2.1.1, 2.1.2, 2.4.3), and Calendar, WheelPicker, Toolbar, HelpIcon, CodeEditor and KeyboardShortcuts have keyboard play tests.
- 2cf986b: Keyboard paths, found while adding keyboard play tests to every interactive component:
  - TopbarSearch: the results can now be reached from the keyboard. ArrowDown in the field moves focus to the first result, ArrowUp / ArrowDown / Home / End move between results and ArrowUp from the first one goes back; Escape or picking a result returns focus to the field. A result is any `role="option"` (with `tabIndex={-1}` and an Enter handler), `button` or link inside `children`. The field also gets `aria-label` from its placeholder, so it keeps a name once text is typed, and the ⌘K hint hides while the field has focus (it fell under 4.5:1 on the focused field in dark).
  - MessagePopup: the panel is named by its title and described by its description (it was named by the launcher button, "Open assistant").
- b7083bd: Spacing on the 4px grid: a label sits 4px above its field (was 6px; 8px in Field and FormItem) in TextField, TextArea, PhoneField, NumberField, TagInput, DateTimePicker, Rating, WheelPicker, SwatchPicker, RichTextEditor, ColorField, Field and Form. FilterField's editors: 12px padding, Min and Max 8px apart, 12px to Apply, an 8px header; the number filter is 288px wide from those sums. The spacing guide states the label rule.
- Landing a11y audit (31.10) fixes: the picture-only "Review" button in BookmarksPreview no longer looks clickable; Ring / Fan carousel stages are a named group ("Slides") with an arrow-keys hint, and the position names the slide ("2 of 8: Research"); FlipCard story copy no longer points at a glyph or hover; the live demo's result list has a fixed height so the text beside it doesn't jump; FolderReveal uses logical (RTL-safe) utilities; ParallaxLayer and CompletionBurst use motion tokens. New carousel locale strings `keysHint` and `position`.
- e2003af: Landing demo visuals: product pictures (BookmarksPreview, the feature visuals) now read as pictures — no text cursor or selection — and a working demo joins them (BookmarksLiveDemo: the search filters, the folders switch, the result count is announced). FeatureSplit gets a "Live demo" story and a guideline: a visual is a picture or a working demo, never something in between.
- 5dac7a3: A11y matrix fixes (1.11): UploadPanel (floating) and SiteHeader (sticky) reserve scroll-padding, so a Tab-focused element is never hidden under them (2.4.11); StickyStack scrolls back to a card when keyboard focus moves into it, so it is the one on top (2.4.11); Escape undoes a FlipCard hover flip (1.4.13); GrowBars and TrendChart take a `caption` that writes the numbers under the bars, so the light muted bars no longer carry the information alone (1.4.11); the Live bento story uses it.
- f9dc5ad: StickySteps and FeatureShowcase no longer spill past the screen on phones in comfortable density: their single column is `minmax(0,1fr)`, so a wide step visual cannot stretch it. The folders demo truncates long names and shortens its rule chip on phones.
- 34055a0: Landing cards part by borders, not shadows. Tonal LandingCards get a translucent border in their own hue (as tonal carousel cards already do); the beam and tilt hovers drop their shadow, beam keeps only its light edge. Demo previews, feature visuals, moving link cards, the Flip card's back (now a translucent primary rim), the folder's front and the testimonial metrics plate lose their shadows; plates over pictures take the subtle border.
- c01d26f: Landing polish: tonal cards tint their icons and links in the card's own hue; FeatureCard `expand` keeps the card's height (the description fades in instead of unfolding, so rows no longer jump); CardRail leaves room for a lifted card's top edge; demo visuals use a 10px radius inside 16px cards; the demo search field's ⌘K key sits evenly inset.
- d341115: Landing review fixes (2.11): ScrollHighlight dims unlit words to the subtle text color instead of 28% opacity, so every word keeps text contrast (10:1 and up); SiteHeader on a phone keeps the drawer button before the actions, so the visual order matches the Tab order; "Steps", "Features", "Read the story", carousel positions and the CardDeck position are localized (new `landing` locale block in en, ru, de, ar, zh).
- f357e29: OrbitCarousel's drum fits its stage to the cards that show (24px above and below) and centres the ring, so a leaning drum no longer leaves a band above the cards. StickyStack cards drop their shadow. Landing demo cards (feature visuals) sit in the flow with the small shadow and an even 16px at top and bottom.
- f641b2a: Landing cards: tonal (pastel) cards are opaque in the dark theme too — the tint is laid over the surface color. The dark tonal fills are translucent, so stacked or flying cards (CardDeck, StickyStack) showed through each other.
- 4bdb220: Landing visual review (2.11), from Maria's notes:
  - Feature visuals fill their sunken sheet, so the padding is even on all four sides (no min height with a centred visual). FeatureShowcase stacks all visuals in one cell: the sheet is as tall as the tallest and never jumps.
  - BookmarksPreview: the search field, folder list and link list share one inset (8px edges, 16px to the content).
  - OrbitCarousel: dots for every shape, above the buttons; the stage height is measured from the cards (no empty bands), and a ring round a word is wide enough to clear it. Slides keep their own height.
  - Stories open at rest (no focus ring left by the play test); demo carousels use photo cards instead of pale tints; scroll stories mark the scroll room with a hint band instead of a blank screen; the SiteHeader page story scrolls over real content.
- abd92ae: Dialog, AlertDialog and Alert descriptions, Message bubbles, Terminal output and the Preferences block use a fixed 20px line height (`--size-size20`) instead of `leading-relaxed` (1.625), matching the Figma library. Text in these places sits a little tighter.
- f69d0a1: Focus visibility in menus:
  - MenubarTrigger now shows the focus ring on keyboard focus (it had none).
  - NavigationMenuLink now shows the focus ring on keyboard focus, not just a fill.
  - The highlighted option fill in Select, Combobox, Autocomplete, Command, FilterField, Menubar, DropdownMenu and ContextMenu (1.15:1 light / 1.35:1 dark) is recorded as an accepted WCAG 1.4.11 deviation, alongside the focus-ring deviation.
- 2cb847b: ListView: Enter on "Search for …" keeps the search instead of clearing it and showing every row. FilterField has a new `searchChips` prop (default `true`); with `false`, Enter on the search row keeps the text in the field and closes the dropdown.
- 6e7a409: Accessibility follow-ups:
  - Button: `loading` now blocks the button like `softDisabled` (aria-disabled, presses ignored) instead of native `disabled`, so a focused button keeps focus while the action runs (WCAG 2.4.3). Its look is unchanged. Tests that checked a loading button with `toBeDisabled()` should check `aria-disabled="true"` instead.
  - OrbitCarousel, CardStack, TickerList, MarqueeColumns: the Pause / Play button no longer sets `aria-pressed` — its name already changes, and both together read as “Play, pressed”.
  - FacetedList: a value ticked past the first five stays in place while you're in that facet, so unticking it doesn't hide it and drop focus.
- b3c5e07: MarqueeColumns keeps each card as tall as its content: cards no longer squash to fit a scroll-driven column (cut pictures, lost padding), and cards made for grids (`h-full`) no longer stretch to the column.
- 20f09cb: ScrollMaskReveal lays a surface under its picture, so a blended picture (soft-light in the dark theme) has something to blend with.
- abd92ae: `useMediaQuery` answers correctly on the first render in the browser. PushSheet and Sidebar no longer mount their mobile Drawer for one frame on desktop (which briefly hid the page from screen readers), and DataTable and Carousel start in their final layout.
- abd92ae: Menubar: `MenubarMenu` has an explicit type, so the package's declarations build again (no runtime change).
- 91fb7b9: MessagePopup: on a phone, where the panel opens as a sheet, it is named by its title too (it was named after the launcher button).
- abd92ae: Mobile: screen-tied heights use `svh` instead of `vh` (PromptArea, Terminal, KeyboardShortcuts, MessagePopup, SearchBox), and Drawer (top / bottom) and full-screen Dialog pad for the safe area when the page sets `viewport-fit=cover`. New Foundations page "Mobile": touch targets, viewport units, overlays on a phone, safe area.
- abd92ae: Phone (below 640px) spacing around section dividers is 20px (`gap-5`, follows density) instead of 24–32px: AccessTokens, TeamMembers, CatalogItemPage, Reviews, BillingUsage, DashboardOverview, ResourceForm, Preferences and Checkout. Prose's `<hr>` gets 20px above and below on a phone (was twice the paragraph gap). Card and CardCompositions stories take the full width on a phone instead of a fixed 220–320px.
- 0e62499: Fira Code labels set in medium (CodeBlock / CodeEditor / DiffViewer filename, Terminal user@host, mono DataTableCell primary value) now render Fira's Medium face. Theya's `font-medium` is 375, below Fira Code's lightest loaded face, so the browser drew them at 400 and the bundled 500 face was never used. New `font-code-medium` utility.
- 1807a67: Nothing decorative moves on its own for more than 5 seconds (WCAG 2.2.2):
  - SurfaceEffect `beam`: the light rests on the border and runs only while the card is hovered or holds focus.
  - `Aurora`: drifts once (4.5 s) and rests, instead of drifting forever.
  - Foundations › Motion: rules for which presets belong in product UI and which only on landing pages, plus landing performance rules (transform/opacity only; no hidden-at-first hero headline).
- 58e7b1a: TextEffect: the typewriter plays through its phrases once, then rests on the last one without the caret (WCAG 2.2.2); the shimmer still loops, as an accepted deviation. CardFan: the open fan never squeezes a card's visible strip below 24px (WCAG 2.5.8). ColorPicker: the Change photo button is always visible instead of appearing on hover over the photo (WCAG 1.4.13), and the R/G/B/H/S/L and opacity fields have an even 8px side padding (it was 16px at the start).
- 5d09a72: States that were shown by color alone now have a second cue (WCAG 1.4.1):
  - Attachment / File: a selected file's edge doubles to 2px (no size shift). The click-only button carries `aria-current` when selected and there is no toggle, so File's selection reaches assistive tech.
  - ListItem: selected rows get a 2px start-edge bar and a semibold title, like the active SidebarItem.
  - DiffViewer: changed words are underlined (inserted) or struck through (deleted), not only tinted.
  - Terminal: error and warning lines show a visible ✕ / ! glyph next to the screen-reader prefix.
- 2acd1ed: OrbitCarousel announces the position and the slide name in one update ("3 of 6: Design"), never a new number with the old heading in between, and says nothing on load. CompletionBurst puts a pause between the label and the description in its status text.
- 188c9f4: Patterns: WCAG 2.2 AA code review (275 checks over 42 patterns, recorded in `a11y/manual.json`), with these fixes:

  - OrderHistory: Track progress, Invoice (PDF) and Buy again name their order for screen readers ("Buy again order TH-23990"), like Details, so several open rows stay distinct (2.4.6).
  - Comparison and PlanComparison: the "No" / "Not included" dash is `icon-subtle` (3:1 on white), was `icon-subtler` at 2.62:1 (1.4.11).
  - Comparison's sticky compare tray and PlanComparison's sticky plan cards reserve their height as scroll-padding, so a Tab-focused card or row is never hidden under them (2.4.11).
  - PaymentMethod: the expiry field shows "Month and year, MM / YY" as helper text, not only as a placeholder (3.3.2).
  - ListView: the table and its search are named from `noun` ("Users", "Search users…") instead of "List" / "Search…"; the seeded demo uses user / users (2.4.6).

  The accessibility matrix counts a manual review as axe evidence when a story switches an axe rule off with a reason (CardFan, Comparison: 2.5.8).

- 756470e: Accessibility fixes in patterns, found while writing their guidelines:
  - Focus no longer drops to the page when the control people used disappears (WCAG 2.4.3): SavedItems, OrderHistory, SearchResults, Comparison, FacetedList, Reviews, Cart, Checkout and CancellationFlow move it to the next item, the new view or the result.
  - CompletionScreen: new `focusOnMount` prop — the title takes focus when the screen appears. Checkout and CancellationFlow use it.
  - Cart announces an applied or removed promo code (4.1.3). Reviews reads “★” as “star” and keeps “Show all” out of the live count.
  - Links inside sentences are one weight step heavier (`font-semibold`) in SignUpForm, NoResults, SearchResults and LoginForm, so they don't rely on color alone (1.4.1). Link's docs now allow either `underline` or the heavier weight in running text.
  - MegaMenu: the current section is marked by a fill as well as color; drawer column titles are headings that name their lists.
  - LoginFormSplit: the carousel doesn't autoplay under reduced motion, holds on hover and focus, and has a Pause / Play button (2.2.2).
  - PasswordStrengthMeter: strength bands scale with the number of rules, so “Good” is reachable with 2–4 rules. Five rules read as before.
  - CancellationFlow no longer renders a stray “0” for `pauseMonths={0}`.
- 49d8b99: Patterns, small accessibility fixes:
  - Reviews: the rating filter reads "1 star" / "1 review" in the singular (it said "1 stars").
  - FacetedList: when focus moves to the section heading (after "Clear all" or removing the last filter chip), the heading shows as a small label with a focus ring instead of staying invisible (WCAG 2.4.7). Nothing below it shifts.
  - Cart: a held Enter or Space no longer presses the control that focus moves to. Holding Enter on Apply removed the code at once; holding it on a row's Remove removed the next rows too.
- abd92ae: Prose: code blocks (`pre`) are now keyboard-focusable, so a long line can be scrolled sideways without a mouse; focus shows the usual ring.
- 12bad30: Motion and color from tokens instead of raw values.
  - New tokens: `black-a600` and `bg-scrim-strong` (black 60%), used by ImageCropper around the crop frame (was a raw 55%).
  - ProductTour dims the page with the shared scrim token (black 40%, was a raw 50%), like Dialog.
  - Off-scale animation durations moved to the nearest motion step: Chip and BadgeIndicator pop 320 → 300ms, TagInput add 400 → 450ms and remove 180 → 200ms, Stepper pop 400 → 450ms after 300ms, NumberField pulse 350 → 300ms, Rating stars 420 → 450ms, Kanban drop 180 → 200ms (enter curve), menu Bloom 360 → 300ms, SuccessCheck tick delay = the slow step. Form's shake reads its duration from the token. Script animations read the tokens at run time, so a theme's motion reaches them.
  - `pnpm api:check` now fails on a raw ms duration, cubic-bezier, rgb/rgba color or numeric `duration:` in a component (`scripts/check-raw-values.mjs`); a deliberate exception carries `raw-ok: <reason>`. Kept on purpose: Button and Fab's 220ms press spring, stagger steps (CardFan, FabSpeedDial), Rating's 700ms spark burst, WheelPicker's 580ms drum settle, SecretField's 6s toast.
- abd92ae: File: focus moves onto the picked file again on React 19. The mount effect could run late (just before the next update) and use up the "focus the attachment" request while the picker was still on screen; it now waits until the swap has rendered. The same race made the File story flaky under load on React 18. With this, all 956 Storybook tests pass on React 18 and React 19.
- 52dd340: **Breaking (primitives):** the `red` and `orange` ramps now get darker step by step, like every other ramp. Before, 700–900 were a separate, later set: `red-700` was lighter than `red-500` and `red-600`, `orange-700` lighter than `orange-600`. Semantic tokens point at the new steps, and every semantic token keeps its color, except `red-500` (#82052f) and the old `red-800` (#8A0B32) are merged into the new `red-600` (#8A0B32, ΔE 2), so the light `text-danger`, `bg-danger-hover`, `border-danger-hover` and `chart-05` are a hair lighter.

  If you use red or orange primitives directly, rename them:

  | Was                                            | Now                                       |
  | ---------------------------------------------- | ----------------------------------------- |
  | `red-500` (#82052f)                            | `red-600` (#8A0B32)                       |
  | `red-600`                                      | `red-800`                                 |
  | `red-700`                                      | `red-500`                                 |
  | `red-800`                                      | `red-600`                                 |
  | `red-850`                                      | `red-700`                                 |
  | `red-900` (#5C0F27)                            | removed; `red-900` is now #400216         |
  | `orange-500` (#b44b00), `orange-600` (#8e2f00) | removed (unused)                          |
  | `orange-700`                                   | `orange-500`                              |
  | `orange-800`                                   | `orange-600`                              |
  | `orange-850`                                   | `orange-700`                              |
  | `orange-900`                                   | `orange-800`; `orange-900` is now #3e1c06 |

- b3faab6: Fixes from the manual 1.4.1 / 1.4.11 screenshot review:

  - Checkbox: in dark, a checked or indeterminate box gets the light primary edge (5.95:1 on the surface; the blue fill alone is 2.71:1), the error box the danger edge (3.6:1; the red fill is 1.84:1). Not on a primary surface, where the box is white.
  - Switch: the off track is `bg-secondary-strong` (4.69:1 on white, 3.01:1 on the dark surface; was 2.62 / 1.87, the white thumb on it is 4.69:1). On tracks under 3:1 get a 1px inset edge in their tone: primary and danger in dark, warning in both themes.
  - SwatchPicker and ColorPicker swatches: the inner edge is the field-border color (3:1 on the surface in both themes), so a pale swatch on white or a dark one on the dark surface keeps its shape. The translucent hairline was ~1.3:1.
  - AvatarGroup: each disc sits on an opaque surface, so the avatar underneath no longer shows through a translucent tonal fallback at the overlap.
  - BadgeIndicator: filled success in light is the solid success green with white (4.74:1), like info and danger; dark keeps the status green with dark ink.
  - Tabs (and UrlTabs): underline tabs draw the focus ring inside the tab. The list scrolls, so the outer ring was clipped to a stray vertical sliver at the tab's edge. Chips keep the outer ring.

- abd92ae: Review fixes.

  - ToggleGroupItem: its own `appearance` / `size` now win over the group's; items without them follow the group as before.
  - FilterField: operator words in chips and the value field's label ("Contains", "Is missing", …) now come from the locale dictionary, matching the operator menu.
  - ListView: the seeded Status column's loading skeleton is a status dot and word instead of a badge pill.
  - Tree: type-ahead resets after 500ms instead of 600ms, in line with WAI-ARIA practice.

- 7c0eb32: OrbitCarousel rolodex turns the way its arrows show, like the wheel: the next cards wait above, and Next (↓), ArrowDown and a downward drag bring them in. Dragging the wheel or rolodex by more than half a card now lands on the next card instead of springing back (the release read the pull after it was zeroed). AnimatedIcon States opens untouched; its interaction test moved to "Test: states".
- abd92ae: Scheduler: today's date on the primary circle (week/day header and month cell) uses `text-on-primary` (white). It used `text-on-primary-fill`, the dark blue meant for text on a white pill, which read at about 2:1 on `bg-primary`.
- abd92ae: Kanban, Comparison, Tabs, CodeBlock, DataTableToolbar, Lightbox thumbnails, ItemPage gallery: horizontal scroll areas are now positioned, so screen-reader-only text inside them no longer escapes the clip and widens the page on narrow screens.
- 51cf23d: ScrollMaskReveal: the hidden text sets `inert` through `inertProps`, so it type-checks and stays inert on React 19 (a bare `inert=""` is dropped there as falsy).
- da570ea: DatePicker / DateRangePicker: on phones the bottom sheet is titled with the field's label (e.g. "Date"), not its placeholder ("Any date"). NoResults: commas and the final period stay with their link and never start a line. BillingUsage: the "metered" badge and the invoices icon sit on the section title line.
- 844681b: Storybook demo pictures: blue silk images replace the mesh gradients (public/asset-examples/silk, wide / square / portrait, with darkened copies swapped in for the dark theme). LoginFormSplit tries the originals turned upright, unchanged in both themes.
- dede34e: - TagInput and Combobox (`heightSize="sm"`): a row of chips no longer grows the field to 34px — vertical padding is 2px in sm, so the control stays 32px and lines up with TextField / Select sm.
  - NumberField (`heightSize="sm"`): the −/+ icons are 14px as intended (a shared 16px class was overriding them).
- bf8236a: Spacing on the 4px grid: menu and list items, and panel paddings.

  - Menu and list items (DropdownMenu, ContextMenu, Menubar, Command, Select, Combobox, Autocomplete, FilterField, Filter, ListItem, NavigationMenu, Sidebar, MegaMenu, AccountMenu): side padding 10px → 12px, icon–label gap 10px → 8px. Group labels use the same 12px side padding.
  - Panels: 14px → 16px (Command input row and footer, Sidebar header and group label, Message, Chat, Toggle `lg`, Topbar gap, Terminal output) and 18px → 20px (PushSheet, NotificationsInbox, Metric).

- 90acd58: Icon-to-text gaps and small stacks on the 4px grid (rule: 4px next to a 12px icon or small text, 8px next to a 16px+ icon; 4px inside a label/value pair, 8px between list items).

  - Button: lg gap 6 → 4 (same text and icon as md); xl side padding 14 → 16 and gap 6 → 8; 2xl gap 6 → 8. Fab sm icon–label gap 6 → 4.
  - Badge: sm gap 6 → 4; md side padding 10 → 12, gap 6 → 8.
  - Toggle, Tabs, Breadcrumb, Pagination, Tree, Calendar month/year dropdowns: icon–text gap 6 → 8.
  - Message and Chat (avatar to bubble), Terminal, DataTableCell avatar cells, ColorPicker channel row: 10 → 8.
  - Small status lines (Dropzone and PromptArea errors, DataTable sort header, TeamMembers, AccessTokens, Preferences, Checkout, SpecSheet, SiteFooter, PlanComparison): 6 → 4.
  - Stacks: Sonner, ProductTour, PromptArea, Details, Scheduler day, DataTableCell skeleton 6 → 4; PasswordStrengthMeter, Kanban card, Reviews filter, AccountOverview lists 6 → 8.
  - AvatarGroup sm overlap 6 → 4. NotificationsInbox tab badge 6 → 8.

- abd92ae: Spec / llms.txt import lines now name real exports: `TextArea` (was `Textarea`), `InputOTP` (was `InputOtp`), and `KebabIconVertical, KebabIconHorizontal`, `ResizablePanelGroup, …`, `TableSkeletonRows` instead of family names that are not exported. Files that export through `export { … }` lists (Select, Popover, DropdownMenu, Form, …) now list their parts too. `build-spec` fails if an import line names something the file does not export.
- 4c51a41: SurfaceEffect: `maxTilt` sets the largest turn of the `tilt` effect (default 8°). Landing cards: hover effects tuned to read in the light theme too — the spotlight is drawn inside the card (it was hidden under the card's own fill), a primary-tinted shine instead of white, a 2px beam ring, tilt up to 14° with a shorter perspective, and lift / spotlight / tilt turn an outlined card's border primary.
- abd92ae: SwatchPicker: the selected swatch shows its ring again when tooltips are on (the default). The tooltip trigger replaced the item's `data-state`, so the ring never appeared; the style now reads `aria-checked` / `aria-pressed`.
- abd92ae: Target size (WCAG 2.5.8): axe's target-size rule now runs on every story. ColorField's color button is a 24px target in the small field too (the 20px swatch inside stays the same size and place).
- 5d0a1c9: TextField's clear button is neutral (icon-subtle), like the clear buttons of Select, Combobox and DatePicker. It used Button's default primary tone and was the only blue one.
- 84acd0e: TextArea and InlineEdit use the same 12px side inset as every other field: TextArea and the multiline InlineEdit go from 12px / 8px to 12px on both sides, and the single-line InlineEdit display from 16px / 8px to 12px on both sides, so it lines up with the TextField that replaces it while editing.
- abd92ae: ThemeToggle shows the right label and icon on the first render on a dark page (a click in that first frame used to switch to the theme that was already on). Fab with `collapseOnScroll` starts collapsed when its container is already scrolled.
- abd92ae: TimeRangePicker: the two time fields shrink to fit a narrow row instead of overflowing it.
- 7046ab5: Toaster: the action / cancel buttons (Retry, Undo …) now render as designed — primary fill with `text-on-primary`, `radius-sm`, medium weight. Sonner's own `[data-button]` styles were winning, so the action showed as a near-black pill with a 4px radius and weight 500. The ghost action of `toast.progress` keeps its transparent fill.
- abd92ae: `toast.progress` on the dark toast surface: the Progress track, the percentage and the ghost action now use their on-dark values (white-a200 track, text-subtle-on-dark, text-on-dark) instead of the light-theme ones — the light gray track on a dark toast is gone. Other toast kinds are unchanged.
- 995979e: Toaster: Theya's title, description, shadow and border styles now actually apply. Sonner's own unlayered stylesheet was beating Tailwind's utilities layer, so toasts rendered with Sonner's 15/22.5 weight-500 title, its own grey 13/18.2 description, Sonner's shadow and a 1px border on the dark surface. Now: title 15/20 semibold, description 13/16 `text-subtler` (`text-subtle-on-dark` on dark), elevation lg / xl, no border on dark.
- f3d6ccf: TopbarAction and ThemeToggle are 32px (`size-control-lg`, was 34px), the same height as the topbar Avatar, and scale with density.
- af76160: Topbar: the default search placeholder is a neutral "Search…" (ru «Поиск…», de, ar, zh), not the hosting-specific "Search sites, servers, users…". Pass `placeholder` to name what is searched.
- aee87b7: Tree: first-level rows keep their 8px start padding (the level indent used to replace it, so the selection fill started right at the chevron), and the indent is on the logical start side, so nested rows indent from the right in RTL.
- d2999f1: `TruncatedText` takes `lines={2}` (two lines, then the ellipsis). Kanban card descriptions use it, so a cut description shows in full in a tooltip.
- 32bb13e: UploadPanel and Attachment: the first upload message ("Uploading 3 files", "Uploading report.pdf") is written into the live region a moment after the region appears, so screen readers announce it (text a region is born with is ignored). An Attachment says nothing about the state it is rendered with; only changes are announced.
- f03815e: Status messages that Safari + VoiceOver didn't speak (hand check, 2026-10-29):

  - Command (and FilterField, PhoneField, which use CommandEmpty): "No results" is put into the status region once typing pauses (500 ms) instead of on the first keystroke, where VoiceOver's typing echo spoke over it and it never changed again.
  - Scheduler: the new range after Previous / Next / Today is announced through the shared announcer; `aria-live` on the heading was not read.
  - DataTableToolbar: "N selected" is announced 700 ms after the change, after VoiceOver has spoken the row checkbox.
  - `announce()` takes an optional `{ delay }` (default 100 ms).

- 5640901: Landing page, Landing sections (testimonial media), Scroll effects (Masonry, Mask reveal) and the Attachment previews use the shared blue silk pictures instead of the cube renders; the dark theme swaps in their -dark copies.
- 743366e: WCAG 2.2 reviews of 1.4.13, 2.2.2, 2.4.4, 2.4.11, 2.5.1, 2.5.7, 2.5.8 and 3.3.8, recorded in `a11y/manual.json`, with these fixes:

  - Focus Not Obscured (2.4.11): Topbar, StickyActionBar, Fab and a sticky AnnouncementBar reserve their height as `scroll-padding` on the container they sit over (new `lib/scroll-padding`), so Tab-focused content stops clear of them. DataTable's sticky header no longer hides a focused cell.
  - Card (2.4.4): a whole-card link or filter overlay without its own label is named by its CardTitle instead of the raw URL.
  - WheelPicker (2.5.7): clicking a row selects it (pointer capture used to swallow the click).
  - ImageCropper (2.5.7): a click centres the frame on that point, so the crop can be moved without dragging.
  - Lightbox (2.5.1): Previous/Next show on phones when the thumbnail strip is off.
  - DataTable / DataTableToolbar (1.4.13): Escape closes the select-all tooltip while it's hovered.
  - InputOTP (3.3.8): a code pasted with spaces or dashes ("123 456") fills the slots.
  - Guidelines: PromptArea (attach button with `onFilesAdded`), Resizable (collapse/preset buttons), ImageCropper (`controls={false}`).

- 2ef8787: WheelPicker: the focus ring shows again (WCAG 2.4.7). The top/bottom fade (`mask-image`) sat on the focusable element and clipped its box-shadow ring, so a focused wheel looked unfocused. The fade now lives on an inner layer; the look is unchanged.

## 0.1.0

### Minor Changes

- First versioned release. Everything built so far: about 130 components on Radix + Tailwind v4 with a unified prop vocabulary (`tone`, `appearance`, `size`, `heightSize`, `widthSize`); Patterns (Commerce, Catalog, Search, Account, Navigation and the app screens); use-guidelines on every component's Docs page; play and axe tests in both themes; consumable from source by `apps/*` through package exports.
