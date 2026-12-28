# @theya/tokens

## 1.0.0

### Major Changes

- **Theya 1.0.** The public contract is settled (VERSIONING.md, "1.0 and after", Maria 27.12.2026): the 122 `stable` components, their props, prop values, defaults and exports, the token names in `contract/tokens.json` and the package entry points now change only in a major. The 45 `beta` components stay experimental. Look tuning ships in minors marked "Changed look:". The previous major gets critical and security fixes for 6 months after the next one. No code changes from 0.14 are needed to move to 1.0 beyond the entries below; upgrading from 0.11 is in docs/migration/0.11-to-0.14.md.

### Minor Changes

- d955090: Accessibility fixes from agent 3's #233. Combobox: leaving the field without typing shows the chosen value again (#218); the keyboard-active selected row gets a start bar (#6); a cut chip label opens in full on hover and focus. Sidebar: the collapsed large rail marks the current item with a start bar again (#195). Tokens: the dark warning focus ring is back to its stronger yellow (#100); text-on-secondary and icon-on-secondary are dark ink on the light secondary fill in light theme (#193). Filled secondary Button and BadgeIndicator keep white ink through `--button-secondary-ink`. Product profiles no longer leak a light-only value into dark.

### Patch Changes

- a70b38c: Agent 3 #232: lime Switch off-hover track and danger thumb/check (#222, #223); primary-surface field rule reaches only overlays (#155, #162); TickerStrip primary tone is a primary surface with a currentColor focus fill (#90, #91).
- be67a4f: Figma export: THEIA holds Theya only (modes `default` and `dark`). Brands reach Figma through `npm run figma:product -- <brand>`, into the product's own file.
- ce6d0e3: Lime review (#228). Checkbox on a primary fill (DataGridToolbar's selection bar): the tick takes the fill color on its white box, and dark ink on a light fill (lime, ash dark). Before, it was near-white in every dark theme. OptionCard: the radio dot uses icon-on-primary, so it is dark on lime. Reveal stories: "Play again" replays the entrance.
- 833ba6c: `figma:product`: size and typography variables take THEIA's exact names, so Figma can match them in Swap library.
- 6b1b135: `figma:product` also writes THEIA's text styles and all typography variables, so a product's headings do not stay with THEIA after Swap library.
- 3d1f7f4: `npm run figma:product -- <brand>` exports one brand theme for a product's own Figma file: THEIA's variable names with the brand's values, light and dark, plus the elevation styles.
- 1884919: Iris capitals titles (bigHeadingCaps) at line-height 1 (Maria 23.12).
- a98ca96: Iris (Maria 23.12): big titles in capitals with 0.03em tracking (new profile option bigHeadingCaps); heading-xl and smaller in the body face (headingSmallBody), as in lime. Status palette tuned to the violet primary (success #0f7f62, warning #f2c230, danger #c81e5a, info #2f5fd0; secondary as Theya).
- 9f7cb0f: Landing at 320px: big display titles are sized by their longest word on a phone (display-fit-word, theme letterWidth), Hero statement no longer runs past the screen in a wide face, BeforeAfter's scroll box is a keyboard stop, DeviceFrame, Stamp and Flourishes stories fit.
- a9d5972: Landing-only display faces (Maria 24.12): new profile option headingFontLandingOnly and the font-landing utility. Landing blocks use font-landing; in iris and lime, headings elsewhere (prose, tables, app patterns, Storybook docs) take the body face. CTA App download: the cut-off person photo sits on the panel edge.
- c3cd265: Lime light bg-secondary (and hover, pressed) lighter, so text-on-secondary (#19273a) reads at 4.5:1 or more (agent 2 #241).
- 396b061: Lime surfaces (Maria 24.12): page and cards and fields no longer one value. Light: page #f4f6f2 under white cards and fields, field border #8a8d89 (3:1 on both). Dark: page #121512, cards #1a1d19, fields #0c0e0b, sunken #151714 (on page #0d0f0c).
- 68ca33b: Lime typography (Maria 22.12): heading-xl and smaller in the body face (new profile option headingSmallBody); pricing cards on subgrid rows so prices, buttons and lists sit level; big headings at 85% (bigHeadingScale); demo people match their names and a small workshop; lime swaps every background and abstract demo picture for its own textures.
- 499ad48: Examples and notes no longer name real products: the ArcStage and Hero stories show an invented dinner planner.

## 0.12.0

### Minor Changes

- 899a9a3: Iris and lime get Anybody headings (Maria 19.12): iris condensed (width 75%, 600, Cyrillic from Fira Sans Extra Condensed 600); lime expanded (width 130%, 90% under 640px; 800 for the large headings, 700 middle, 600 small; Cyrillic from Unbounded). New profile fields headingStretch and headingStretchMobile; .font-heading, eyebrows and prose headings read the width.
- 7b811b1: Lime review, part 1 (Maria 20–21.12): no italic or second face in titles (profile plainAccent); extended face on big headings only (headingStretchSmall, heading-stretch-small / -wide utilities); softer lime-tinted shadows (shadow.opacity, shadow.lightness) and the base radius scale; a lime gradient canvas. Photos for every team member; a larger single-word Stamp; StatsRow columns size to their figures.
- ee0f766: Lime: light, bright status fills with dark text, like its lime primary — success mint, warning warm yellow, danger coral, info sky blue — and a cool blue-grey secondary, in light and dark (Maria 20.12). Needs components on text-on-<status> (agent 2).
- aff0c6f: New tokens for text and icons on a filled status surface: text-on-success, -warning, -danger, -info, -secondary, -neutral and icon-on-* (white everywhere, like text-on-dark). A theme with light status fills can set them dark (lime, next).

### Patch Changes

- 8dd4e92: Profiles can set a component's own local variables (componentVars, per mode, --switch-* for now). Lime light and dark and Ash dark set the Switch thumb, check and off-track colours agent 2 measured (#210), for Switch #205.

## 0.11.1

### Patch Changes

- adb9be3: `bg-neutral-strong` / `-hover` / `-pressed` move onto the gray ramp (they were graphite, off-ramp and warm next to slate): light gray-500 / 600 / 700, dark gray-400 / 500 / 600. White on the base fill 6.17:1 light, 5.21:1 dark.

## 0.11.0

### Minor Changes

- 9a53870: BadgeIndicator `tone="primary"` (light: bg-primary + white; dark: icon-primary fill + dark ink, like danger). StatusDot is 8px (was 7px). Dark `bg-neutral-subtler` is 5% white (new primitive `gray-a050`), so a tonal strip is lighter than a hover on it.
- eba7367: New Yellow ramp, light steps 400–800 (Мария, 15.12.2026): yellow-400 #de7c00, 500 #c86f00, 600 #a65700, 700 #7b3d00, 800 #552600; 005–300 and 900 unchanged. Light `bg-warning-status` → yellow-400 (3.00:1 on white, was 1.89:1). Light icon-warning / border-warning are brighter, bg-warning-hover / -pressed turn orange.

## 0.10.1

### Patch Changes

- 58078fd: Dark theme: the warning group is orange throughout (Мария, 15.12.2026). `text-warning-on-dark` orange-100 → orange-200, `bg-warning-on-dark` yellow-100 → orange-100, `focus-ring-warning` yellow-a400 → orange-a400. Light theme unchanged.

## 0.10.0

### Minor Changes

- 7daaf81: Display scale past 1440 px: every --display-* value (sizes, line-heights, gutter, section padding, containers, layout-grid max) keeps growing in proportion up to 1920 px, so a large monitor shows the 1440 composition scaled up. New --display-*-fit twins (type and section padding) for one-screen sections: scaled by window height against 900 px, never below the phone value.

## 0.9.0

### Minor Changes

- e9a26ff: Profiles take `fontCyrillic`: a face for Cyrillic when the theme font has none, placed before Geologica in the stack. Dusk, Lagoon and Ochre (Schibsted Grotesk) now set Cyrillic in Manrope; the native font manifest says the same.
- cf683b4: Column grid (FUME T4): tokens `--layout-grid-columns` (4 / 8 / 12), `--layout-grid-gap` (16 / 24 / 24 px), `--layout-grid-margin` (the page gutter) and `--layout-grid-max` in display.css; `LayoutGrid` / `LayoutGridItem` and the class `.layout-grid` place items by first and last column per breakpoint and can bleed to the screen edge. Opt-in: nothing changes on pages that don't use it. LANDING.md §5a.
- cf683b4: Light islands: `[data-theme="light"]` inside a dark page now resolves every token to its light value (variables.css and each theme in profiles.css), as `[data-theme="dark"]` already did for dark islands. SectionPanel `contentTheme="light"` uses it: dark text on a light picture in either site theme (ld-09, agent 3's scan 25.11: 1.0–3.4:1 in dark).
- cf683b4: Values for native apps: touch targets (44 iOS / 48 Android), screen margin, system font scale limits (body 200%, headings 150%), and each elevation level as an iOS shadow, an Android elevation and a `boxShadow`. In `build/mobile/mobile.json`, the DTCG set `mobile`, and a `mobile` block in `theya-theme --json`. PROFILES.md, "Values for a native app".
- cf683b4: Static `.ttf` fonts for native apps in `fonts/native/` (Geologica, Commissioner, Manrope, Onest, Schibsted Grotesk, Playfair Display, Bona Nova), with `manifest.json`. React Native: use the file name as `fontFamily`. PROFILES.md, "Fonts in a native app".
- cf683b4: A theme can bring its own column grid: `grid` in the profile (and in a `theya-theme` file) sets columns and gap per breakpoint. ash has 18 columns from 1024 px and 6 from 768 px (FUME, 06.12). `LayoutGrid gap="none"` (or `data-gap="none"`) lets blocks meet edge to edge while the outer margin stays.
- 13a48d4: Two profile fields for landing type (Maria 12.12). `serifFont`: each theme's own serif italic for HeroAccent's serif line — Instrument Serif (dusk), Newsreader (lagoon), Fraunces (ochre), DM Serif Display (ember), Cormorant Garamond (ash), Crimson Pro (iris), Literata (lime); Latin only, Cyrillic falls through to EB Garamond. `displayTitleWeight`: a heavier landing title, ember 800 and ash 700. New fonts in `fonts/` (OFL-1.1, Fontsource), and Bona Nova Bold (700).
- cf683b4: `theya-theme`: a product builds its own theme outside Theya — `npx theya-theme ./theme/brand.json --out ./src/theme/brand.css` — from the same JSON as Theya's profiles, against the installed tokens, with the same contrast checks (it fails and writes nothing on a broken pair). `--name`, `--json` for the values as data. A font Theya does not ship is allowed; the app loads it. See PROFILES.md, "A theme outside Theya".
- cf683b4: `theya-theme --dtcg <dir>`: a product theme as design tokens on top of Theya's — W3C DTCG 2025.10 (`dir/dtcg`) and Tokens Studio / Style Dictionary 4 string values (`dir/tokens-studio`), with a manifest of the Theya sets to load underneath. A theme's own `vars` become `<theme>.<name>` colors in `brand-<theme>-own-light` / `-dark` sets; Theya's own themes export them too (ash).
- cf683b4: Token names are now a checked contract (VERSIONING.md): `contract/tokens.json` lists every public name, `contract/deprecated.json` the ones on their way out. `theya-theme` warns when your theme file uses a deprecated token and builds it with the replacement.

### Patch Changes

- 88381c4: Display scale line-heights raised (display-xl 128 → 148 px, heading-3xl 100 → 112, heading-2xl 68 → 76 at 1440; 64 / 52 / 44 at 360): the gap from a descender to the capital of the next line was 0–3 px in lime and down to −4 px in ash; now at least 0.1em in every theme.
- cf683b4: Each package has a README on npm: how to install (with the `@theya` alias), the one stylesheet, a first component, `npx theya-theme` for your own theme, what each folder holds, and links to the guides.

## 0.7.1

### Patch Changes

- 0b1bc43: Theme ash, light: placeholder text #685d51 (was the re-hued default #6a6561), so it reaches 4.5:1 on the sunken surface #e4dccd (was 4.22:1).

## 0.7.0

### Minor Changes

- dc1ff0c: Theme `ash` (`data-brand="ash"`, for FUME): near-monochrome warm, dark first; Bona Nova headings and Commissioner text (self-hosted, OFL, Cyrillic with Bulgarian forms); radius 0; body 15/24; labels in tracked caps. New shared role `text-on-media` / `text-subtle-on-media`: text over photos and video, the same in light and dark (ash tints it cream). Profiles can carry their own variables (`vars`, emitted as `--<theme>-<name>`, with their own contrast pairs): ash uses them for the header strips and the sample mark. The profile build now also checks the control border (`border-border`) at 3:1. The fluid display scale moves to @theya/tokens: `build/css/display.css` (`--display-*`), which display-scale.css now reads. A dark island inside a light branded page (`data-theme="dark"` on a section) now takes the theme's own dark instead of Theya's default dark.

## 0.6.0

### Minor Changes

- e7d6b39: Heavy rounded display: `font-display-heavy` utility. The Latin face comes from the theme (`displayHeavyFont` in the profile): Bowlby One by default and in dusk, Paytone One in ember and ochre, Rammetto One in iris, Fredoka (700) in lagoon and lime. Cyrillic is always Rubik Black, one family per Latin face with `size-adjust` matched to its cap height. All OFL-1.1, self-hosted in @theya/tokens/fonts.
- 94d2fb1: Landing accent tokens: `--color-bg-accent-{pink,cream,orange,yellow}` with `--color-text-on-accent-*` (9.5–13.6:1), the same in light and dark. For stickers, stamps and playful cards on landing pages only. Foundations → Colors lists them; LANDING.md says where they go.

## 0.5.0

### Minor Changes

- ed6e123: Landing grounds, after the PlateCovery hero test:
  - Profiles: `gradient.ink` makes a bright gradient canvas with dark ink (text, icons, borders, glass at white 20%, an ink pill for the filled button); the build checks the ink at 4.5:1 instead of white.
  - Ember: a persimmon gradient canvas with dark ink, and display type in Playfair Display 900 (`displayFont`). Landing only: product screens use neither.
  - SectionPanel: `shape="bleed"` (square, edge to edge) and `image` (a photo in place of the ground, or of the gradient mesh).
  - DeviceFrame: a page screen keeps the theme's own surface and ink when the phone lies on a gradient canvas.
  - StoreButtons: App Store / Google Play links, black two-line buttons; one store per device (iPhone and iPad → App Store, Android → Google Play, a computer → both); `badges` swaps in the official artwork.
- 8d8c0e0: Landing motion, after the PlateCovery hero test:
  - Tokens: `motion.duration.journey` (1600ms, an object travelling a long path), `motion.duration.ambient` (16s, one loop of a breathing ground) and `motion.easing.travel` (even start and stop). Landing only, never for UI feedback. CSS: `--transition-duration-journey`, `--transition-duration-ambient`, `--ease-travel`.
  - AmbientBlobs: soft shapes behind a landing ground that slowly change outline and breathe, out of step; `paused` for the page's pause control (WCAG 2.2.2); still with reduced motion.
  - ArcStage: one picture at a time on an invisible quarter arc around a corner — the next comes in past the top and turns as it travels (journey duration, travel curve), the last leaves past the side; controlled `index` or `autoplay` with `paused`, stops on a hidden tab and with reduced motion (then a cross-fade in place); sizes from the stage's width.
- 2c6bbd2: New color primitives: `violet` (a blue-violet between blue and purple) and `olive` (between green and yellow), 12 steps each; alpha ramps `-a100…a900` for violet, olive, purple, magenta, teal and azure. Nothing removed or changed.

### Patch Changes

- bfe8dce: Accessibility (WCAG 1.4.11) in every theme: field, checkbox and radio borders reach 3:1 in the light variant of every product theme (Iris, Lime, Ember, Dusk, Lagoon, Ochre); checked Checkbox and Switch carry the primary edge in every theme (Lime's pale fill was 1.47:1), and the checked Switch thumb an on-primary edge; Checkbox styles its states from aria-checked, so a Tooltip around it no longer makes it look unchecked (DataTableToolbar's indeterminate select-all); SavedItems' select-all bar sits on the surface.
- 9f7eea2: Contrast (CI scan 23.11): the SiteFooter newsletter sits on a surface panel, so the email field's border holds 3:1 (on the tinted footer it was 2.2–2.9); Dusk, Lagoon and Ochre dark `text-danger` a step lighter (#f9a3bd) — error text on a danger-tinted row was 4.45–4.57:1.
- 0b43f4e: Gradient themes, contrast (a11y scan 23.11):
  - Dusk, Lagoon, Ochre: `text-subtler` and `text-subtler-on-tonal` a step darker in light (and Lagoon's lighter in dark) — secondary text on a selected fill (OptionCard, Tabs, MegaMenu) now passes 4.5:1 (was 4.06–4.46).
  - Gradient canvas: secondary text and icons on the canvas take the full ink (white 86% failed on the lightest points); every gradient theme writes its whole ink, glass and pill set, so a theme nested in another one keeps its own; a theme without a gradient falls back to its flat primary with its on-primary ink and outline-only glass.
  - ToggleGroup on the canvas (the pricing period switch): glass when off, the filled-button pill when on.

## 0.4.0

### Minor Changes

- c3bad02: Gradient themes (gr-01): Dusk, Lagoon and Ochre profiles with a `gradient` field (a mesh of radial spots; the build checks white text 4.5:1 on every point, bare and under glass), Schibsted Grotesk as their typeface (profile fonts now keep Geologica next in the stack, for Cyrillic). `data-canvas="gradient"` paints the canvas with grain: white text, glass buttons and `.glass` on it, 90% white cards that bring back the regular theme; `data-canvas-blooms` adds the theme's light patches on heroes. SectionPanel gets `tone="gradient"`.
- 14034d6: Landing, after the Awwwards 2026 atlas (ld-02): `text-display-2xl` (72 → 192 px), `display-caps` (line-height 0.85, −0.04em), `caption-mono`, and `font-display` with a profile `displayFont` (family, width axis, weight; Archivo with a width axis is self-hosted). New `Wordmark` (fits the full width, optional crop), Hero layouts `statement` and `wordmark` plus a `backdrop` slot, `HeroTexture` (dither, halftone, particles). Recipes story: the restrained app landing, a base for PlateCovery.

### Patch Changes

- d07e909: Gradient themes (gr-02): headings at medium/semibold instead of bold, display S 44px; stronger tonal fills (and darker tonal text) so tonal buttons read on the 90% cards. Pill buttons (a theme with `radius.button: "max"`: Dusk, Lagoon, Ochre, Lime) get more side padding, 1/8 of the control height, through `--theme-button-pill-pad`.

## 0.3.8

### Patch Changes

- d1ac3c5: T19, the rest:

  - Ember: body S is 13/18 (was 13/16; it read cramped in descriptions), through the profile's `typography`. The default theme keeps 13/16.
  - OptionCard: title and description as on Switch — the title at body M's own 20px line (was 18.75px, `leading-tight`) and 4px to the description (was 2px), in every theme.

## 0.3.7

### Patch Changes

- 9ab81a3: Profiles can set the type step of a component part (`componentText`), through `--theme-text-<part>`. Ember sets Drawer descriptions to body M (T19: body S under a sheet title read too small); the default theme keeps body S.

## 0.3.6

### Patch Changes

- ee327e0: Tabs (chips): a clearer scroll button (48px fade, solid for 24px at the edge; 20px chevron, stroke 2, icon colour, 8px from the track's end), and the active tab scrolls into view, centred, on mount and when the value changes, without moving the page; reduced motion respected (T15).

  Ember radius: steps picked by eye instead of ×1.8 (sm 3, md 5, lg 6, xl 8, 2xl–4xl 12, 5xl 24) through the new profile option `radius.steps`; fields use the default lg (no longer xl). Field 6 < button 8 < card, drawer, dialog, media 12. The nested-corners rule is spelled out in Foundations (T16).

  Drawer: 16px from the header to the first field (body has no top padding right under a header), only the title makes room for the ×, data-slot on content, header, body, footer, title and description, and the first field is focused on open without scrolling the page (T17).

  TextArea: resizes by height only and never grows past its container; `resize` prop ('vertical' | 'none') (T18).

## 0.3.5

### Patch Changes

- 26a1b1d: Ember: the page surface is a step warmer, chosen in PlateCovery (light `bg-surface-page` #f8f4f0, fills on it #e3deda instead of the grey #e4e2e1).

## 0.3.4

### Patch Changes

- 36b347a: Page surface (T14). New tokens `bg-surface-page`, `bg-surface-sunken-on-page` and `bg-neutral-subtle-on-page`; `bg-surface-page` follows a theme's `bg-surface-base` unless the theme sets it. Ember tints it warm (light #f7f4f1, dark #191512). `data-surface="page"` on a page wrapper paints it and moves the fills lying on it (Tabs chips track; Progress track, Skeleton) a step off the page; inside a Card, which now sets `data-surface="card"`, they are the theme's own. Muted chip text on a page track goes to text-subtle for contrast.

## 0.3.3

### Patch Changes

- 07c7866: Ember: `text-display-s` letter-spacing is +0.4px (was Theya's −1px), so Playfair Display at 40px extrabold no longer touches its letters ("Ricotta", "Soufflé"). New profile option `typography` sets a theme's own typography token values after the fonts. Ember's heading-* steps keep 0px: checked at 24–32px, nothing touches.

## 0.3.2

### Patch Changes

- 2fc1be3: Editorial type styles and warm Ember shadows. New tokens `typography.display.display-s` (40/44, extrabold, −1px) and `typography.eyebrow.eyebrow-m` (15/20, semibold, 2px) / `eyebrow-s` (13/16, regular, 2px), set in the heading face (Playfair Display in Ember). Utilities: `text-display-s` (with `font-heading`), `text-eyebrow-m`, `text-eyebrow-s` (heading face, uppercase, lining figures included). New profile option `shadow` re-hues the light shadow tint; Ember uses it, so its shadows are warm instead of indigo. New primitive `size.size-minus1`.

## 0.3.1

### Patch Changes

- 8777515: Ember's heading face is Playfair Display (was EB Garamond), self-hosted in `@theya/tokens/fonts` (variable 400–900, normal + italic; Latin, Cyrillic, Vietnamese). `.font-heading` sets lining figures, so a serif heading face's old-style figures don't bob along the line ("10 weeks", "115 kcal"); Geologica's figures are lining already. EB Garamond stays the landing display serif.

## 0.3.0

### Minor Changes

- d5788c2: Primitives: the azure ramp is back (its 26.10 values) and red and orange get an 850 step again, between 800 and 900 so the ramps keep getting darker in order (red-850 #52041f, orange-850 #4d250c). Primitives stay in the palette whether or not a token uses them now.

### Patch Changes

- 4a4b822: CI check: no primitive step can disappear from the palette without editing primitives.lock.json on purpose (`node scripts/check-primitives.mjs`, `--update` to add new steps).
- 70cc203: Profiles with `headingFont`: heading weights stay inside the face's loaded range (EB Garamond 400–800). Ember's 3xl heading now says 400 instead of inheriting Geologica's 100, which the browser already rendered as 400.

## 0.2.0

### Minor Changes

- abd92ae: Border tokens are now one scale, named by strength. **Breaking rename:**

  | Token                           | Role                                      | Light / dark          |
  | ------------------------------- | ----------------------------------------- | --------------------- |
  | `--color-border-border`         | fields and controls (was `border-subtle`) | slate-350 / slate-400 |
  | `--color-border-border-subtle`  | cards, tables, bordered surfaces (new)    | slate-200 / slate-450 |
  | `--color-border-border-subtler` | dividers (unchanged)                      | slate-050 / slate-500 |
  | `--color-border-border-strong`  | the darkest neutral line (was `border`)   | slate-600 / slate-300 |

  Migrate in this order: `border-border` → `border-border-strong`, then `border-border-subtle` → `border-border`. `--color-border-border-default` stays as an alias of `--color-border-border`.

  Card, Table, DataTable (frame, rows, toolbar), Stat, Alert, CodeBlock, DiffViewer, Terminal, Scheduler, Kanban, Resizable, StickyActionBar, Attachment, prose tables and the card surfaces in blocks move to the new `border-subtle`, so a table no longer blends with the filter inputs above it and rows of cards stop reading as solid bands. Themes that set `border` or `border-subtler` by hand get the OKLab midpoint of their own values for `border-subtle`.

- 91fb7b9: Charts readable without relying on color, and in dark:
  - `chart-01`…`chart-07` now have dark values: all seven series share one lightness, 3.6:1 on the page and 3.2:1 on cards (in dark they reused the light colors, 1.5–3:1). New primitives for them: `blue-450`, `magenta-350`, `teal-350`, `slate-375`, `red-250`, `green-450`, `purple-350`. The tokens moved from the theme-independent set to the light and dark semantic sets; their names don't change.
  - `chart-07` is purple (`purple-500` light) instead of azure: at equal lightness azure was hard to tell from blue.
  - **Breaking (primitives):** the `azure` ramp is removed; nothing else used it. Use `cyan` (the info color) or `blue` instead.
  - LineChart and AreaChart (with `series`) give every series after the first its own dash, shown in the legend and tooltip too (`seriesPatterns`, default true).
  - DonutChart: `slicePatterns` fills slices after the first with a pattern (lines, dots, grid), legend included. Off by default.
- abd92ae: The code syntax palette (Luna Pro) is now tokens instead of hand-written CSS in globals.css: `color.code.{bg,text,tag,attribute,string,number,selector,comment,invalid}` (Light in the default theme, Midnight in dark) and the fixed `color.code.*-inverse` set plus `code.border-inverse` in `src/code/color.json`. CSS variable names and values are unchanged (`--color-code-*`); the palette now also reaches the DTCG export and Figma (`code/…` in the semantic collection).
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
- abd92ae: Density now scales spacing. In compact and comfortable, padding, gap and margin above 8px shrink or grow by 40% of the excess, rounded to 2px (16 → 12 / 20, 24 → 18 / 30); 8px and below stay put. Covers numeric Tailwind `p-*`, `m-*`, `gap-*` utilities (incl. logical sides) and the `--size-padding-*`, `--size-gap-*`, `--size-margin-*` tokens. Default is unchanged. New token: `--size-density-density-space-delta`.
- abd92ae: Density modes: `data-density="compact" | "comfortable"` on `<html>` or on any container resizes controls one step along the size-control ramp (md…4xl), Table / DataTable rows (36/44/52px, two-line 48/56/64px) and menu, Select and Command items (4/8/12px vertical padding). Defined in `packages/tokens/src/density/*.json`, built into `build/css/density.css` and imported by `globals.css`. New `DensityToggle` (localized compact / default / comfortable switch, page-wide or controlled for one region) and `useDensity()`. Storybook has a Density toolbar switch. Default sizes are unchanged.
- 21e6e67: New `border-subtler-on-primary`: the divider inside a primary-filled surface. Theya keeps white at 30%; a theme with a light fill and dark text on it (lime) gets white at 60%, a light line without a darker green tint. The filled Card's divider uses it: in lime it was almost invisible.
- de0f66e: Removed `bg-surface-backdrop` (`--color-bg-surface-bg-surface-backdrop`). Nothing used it, and its values disagreed between themes (70% light, 10% dark). For a dimmed backdrop behind a dialog or drawer use `bg-scrim`, as the components do.
- 96de15a: Removed two unused surface tokens: `bg-surface-overlay-dark-pressed` (`--color-bg-surface-bg-surface-overlay-dark-pressed`) and `surface-overhead-dark-subtle` (`--color-bg-surface-surface-overhead-dark-subtle`). No component used them; the Toaster uses `bg-surface-overlay` (default) and `bg-surface-overlay-dark` (`dark`), which stay.
- 5c7a4ec: Elevation, reworked with Maria (2.11): the scale is layered "contact + ambient" — a tight shadow at the edge, then soft wide layers, each lighter as it spreads (light: slate-tinted; dark: black with a faint light rim on md, lg, xl). Components use two steps only: `shadow-elevation-sm` for what sits in the page (cards, raised details) and `shadow-elevation-md` for what floats (tooltips, menus, popovers, dialogs, sheets, toasts, cards in motion); xs, lg and xl stay as options. New alternative scale `shadow-elevation-smooth-xs…xl` (layers doubling 1→32px at one low alpha), not used by components yet. `shadow-card` = sm, `shadow-card-hover` = md. Landing photo cards: the gradient sits only under the text; the BookmarksPreview search key lines up with the row chips.
- abd92ae: Elevation tuned (from the light-and-shadow study): light shadows are tinted toward slate-900 instead of neutral ink, and lg / xl get a 1px ambient layer because they float. Dark theme gets its own set — black at 0.32–0.6 with a faint light rim on lg / xl — where it used to reuse the light values and the shadows all but disappeared. New `--elevation-edge-up` / `shadow-elevation-edge-up` for panels pinned to the bottom edge; the bottom Drawer uses it, so its shadow falls on the page instead of past the screen edge. Values moved to `src/code/elevation.json` and `elevation.dark.json`; the DTCG export carries them in the color-light / color-dark sets.
- abd92ae: - Iris radii: profiles can pin one radius step with `radius.anchor` and scale the rest from it. Iris sets fields (`lg`) to 2px: sm 1, md 1, lg 2, xl 3, 2xl 3, 3xl 4, 4xl 5, 5xl 11px (was ×0.75), so Iris reads clearly sharper than Theya and Lime.
  - Sidebar and Topbar edges use `border-subtle`, like cards.
- abd92ae: Motion presets for landing pages (new Storybook category "Motion"), ported from Kinetics (MIT, kinetics.colorion.co) onto Theya's motion tokens, no animation library:
  - `Reveal` / `RevealGroup` — content eases in when it scrolls into view (`rise`, `fade`, `scale`, `blur`), groups one child after another.
  - `CountUp` — a headline number counts up in view; screen readers get the final value.
  - `Marquee` — an endless logo / quote strip; pauses on hover, focus and its own pause button (WCAG 2.2.2); the duplicate copy is hidden and inert.
  - `TextEffect` — `split`, `scramble`, `shimmer`, `typewriter` headline effects; the plain text is always there for screen readers.
  - `SurfaceEffect` — `spotlight`, `beam`, `tilt`, `shine`, `lift` on cards; `Aurora` — a drifting brand-color field behind a hero.
  - `useInView` / `useReducedMotion` hooks. Everything is still under prefers-reduced-motion.
  - Tokens: `motion.duration.slower` (450ms, `duration-slower`) and `motion.easing.glide` (`cubic-bezier(0.16, 1, 0.3, 1)`, `ease-glide`) — for landing entrances only.
  - New strings in every locale: `marquee.pause`, `marquee.play`.
- abd92ae: Product profiles: `<html data-brand="<name>">` recolors the primary (blue) ramp for a product without touching components. Profiles are `src/profiles/<name>.json` (`{ hue, chroma? }`); the build re-hues every blue step in OKLCH keeping its lightness, so contrast stays where it was, and fails if a step drops under 4.5:1 / 3:1 or the hue sits within 20° of a status color. Generated into `build/css/profiles.css`, imported by `globals.css`. Two demo profiles: `violet`, `magenta`; Storybook has a Brand toolbar switch.
- abd92ae: Full product themes: a profile in `src/profiles/<name>.json` can now set the primary fill and the text on it (`primary`, `onPrimary`), re-hue the neutral ramps (`neutral`), pin any semantic token per mode (`light.tokens`, `dark.tokens`), swap the typeface (`font`) and reshape radii (`radius`: ramp scale, one radius for all buttons / fields), with contrast and status-hue checks and an `accept` list for deliberate deviations. Two themes: `iris` (violet, Onest, tighter radii) and `lime` (lime with dark text, Manrope, pill buttons), light and dark. Manrope and Onest are self-hosted in `@theya/tokens/fonts` (loaded only where a theme uses them). Text and icons on the primary fill (Button, Chip, Avatar, Checkbox, Timeline, Sidebar mark, shadcn `--primary-foreground`) now use the on-primary token, and Button / TextField / Select read `--theme-radius-button` / `--theme-radius-field`; Theya's own look is unchanged.
- 84806cf: Profiles: `headingFont` sets a second typeface for headings only (EB Garamond available), and `light.status` / `dark.status` re-hue one status family in one theme, keeping each token's lightness. The primary-vs-status hue check now reads each theme's final status colors. New theme `ember`: warm orange primary, warm off-white page, EB Garamond headings, radii ×1.8, and in dark an amber warning so it doesn't read as the primary.
- 12bad30: Motion and color from tokens instead of raw values.
  - New tokens: `black-a600` and `bg-scrim-strong` (black 60%), used by ImageCropper around the crop frame (was a raw 55%).
  - ProductTour dims the page with the shared scrim token (black 40%, was a raw 50%), like Dialog.
  - Off-scale animation durations moved to the nearest motion step: Chip and BadgeIndicator pop 320 → 300ms, TagInput add 400 → 450ms and remove 180 → 200ms, Stepper pop 400 → 450ms after 300ms, NumberField pulse 350 → 300ms, Rating stars 420 → 450ms, Kanban drop 180 → 200ms (enter curve), menu Bloom 360 → 300ms, SuccessCheck tick delay = the slow step. Form's shake reads its duration from the token. Script animations read the tokens at run time, so a theme's motion reaches them.
  - `pnpm api:check` now fails on a raw ms duration, cubic-bezier, rgb/rgba color or numeric `duration:` in a component (`scripts/check-raw-values.mjs`); a deliberate exception carries `raw-ok: <reason>`. Kept on purpose: Button and Fab's 220ms press spring, stagger steps (CardFan, FabSpeedDial), Rating's 700ms spark burst, WheelPicker's 580ms drum settle, SecretField's 6s toast.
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

- fd20fbf: Spacing tokens off the 4px grid, cleaned up. Removed, unused since the spacing pass: `size.margin.margin-3xs` (3px), `size.padding.padding-15xs` (6px), `size.padding.padding-s` (10px), `size.gap.gap-3xs` (3px), `size.gap.gap-s` (10px). Renamed `size.padding.padding2xl` to `size.padding.padding-2xl` (CSS `--size-padding-padding-2xl`), like every other step. `size.margin.margin-s` (10px) stays, documented as the one deliberate off-grid value: a field's chevron inset and a multiline field's vertical padding.
- 3b8d06b: State shadow tokens (preparation for a Neumorphism theme). New semantic tokens `--shadow-control`, `--shadow-control-hover`, `--shadow-control-pressed`, `--shadow-field`, `--shadow-track`, `--shadow-thumb`, `--shadow-thumb-hover`, `--shadow-raised`, `--shadow-card`, `--shadow-card-hover`, with matching utilities (`shadow-control`, `shadow-field`, …). In the default theme they keep today's look: none for controls, fields and tracks; the same elevation step for thumbs, the Tabs chip pill and Card.

  Button, Toggle, ToggleGroup, pressable Chip, Tabs, every text field and picker trigger, Checkbox, Radio, OptionCard, Switch, Slider and Card now take their shadows from these tokens. A state shadow is drawn in its own box-shadow slot, so it stacks with the focus ring instead of being replaced by it: a focused Slider thumb keeps its shadow, and a focused interactive Card still lifts on hover (the `not-focus-within` guard is gone). Documented on Foundations → Elevation.

- abd92ae: Removed the `violet` and `magenta` demo profiles; the shipped themes are `iris` and `lime`. The simple `{ hue, chroma }` profile format still works for quick trials.
- abd92ae: DTCG / Tokens Studio export now includes the themes and density spacing. New sets `brand-iris`, `brand-iris-light`, `brand-iris-dark` (and the same for `lime`) carry the re-hued ramps, typeface, weights, radii and the semantic colors that differ from the aliases; the Tokens Studio "theme" group gains `iris-light`, `iris-dark`, `lime-light`, `lime-dark`. `density-compact` / `density-comfortable` now carry padding, gap and margin too (same rule as the CSS, shared in `scripts/lib/density-spacing.mjs`). `scripts/check-dtcg.mjs` runs after the export and fails if any value resolved through the sets differs from the CSS build. Also fixes theme CSS: headings built from the extralight weight (heading-3xl) now get 200 in Iris and Lime, like the extralight token itself. See TOKENS-EXPORT.md.
- abd92ae: W3C Design Tokens (DTCG 2025.10) export: `npm run build` now also writes `build/dtcg/*.tokens.json` (primitive, base, shared / light / dark colors, density modes, with aliases kept and `$type` on every token) and `build/tokens-studio/` (the same sets with string values plus `$metadata.json` and `$themes.json`), so Figma Variables, Tokens Studio and other platforms read the same source as the CSS. The build fails on an alias that does not resolve, points at another type, or loops. `--color-brand-brand` was emitted as `[object Object]`; it is now `#384859`.
- abd92ae: Darker yellow primitives lean toward orange so they don't go muddy: yellow-400 `#c7860d`, 500 `#b36d00`, 600 `#8e4e00`, 700 `#582800`, 800 `#3b1700`, 900 `#1e0800` (005–300 unchanged). Every light-theme warning pair stays AA: text-warning on bg-warning / hover / pressed 10.2 / 6.3 / 4.7:1, icon-warning on white and on the subtle fill 6.5 / 5.2:1, border-warning 6.5:1, border-rating 4.1:1. yellow-500 is a step lighter than first drafted (`#a96300`) so text on the pressed warning fill keeps 4.5:1. 800 and 900 keep an OKLCH hue near 50° so the darkest steps stay brown-orange instead of drifting back to olive.

### Patch Changes

- 0122931: Three accessibility decisions (Maria, 2026-10-24):

  - Current item by more than color (WCAG 1.4.1): the active SidebarItem and the current section in Preferences' nav are semibold with a 2px bar at the start edge, in the text color, besides the tinted fill.
  - Dark danger status (1.4.11): `color.bg-danger-status` in the dark theme is red-200 (#f05a7e), 4.3:1 on `bg-surface` like the other status tones; it was red-400 at 2.08:1. StatusDot, Timeline dots, BadgeIndicator and AccountMenu's attention dot use it. BadgeIndicator's danger count is dark ink on it in the dark theme (5.5:1).
  - Visible filter labels (3.3.2): AuditLog's category and date filters, OrderHistory's status select and the sort selects in Reviews and SavedItems have an inline label (Category, Date, Status, Sort by) instead of a placeholder or an aria-label only.

- b1cc467: Text contrast fixes found by `pnpm a11y:contrast` (WCAG 1.4.3):

  - Light code palette: `color.code.comment` #a0aab4 → #63717e (2.18:1 → 4.63:1 on `code.bg`; also the line-number gutter) and `color.code.number` #b66a1a → #a25e17 (3.83:1 → 4.68:1), darkened in-hue like `code.tag` before. The dark palette already passed.
  - WheelPicker: the dimmed rows are at 80% opacity (5.4:1), were 60% (3.25:1); the scale-down still sets them back.

- f182269: Light shadows take the page's hue (a desaturated indigo, rgba(61, 72, 143)) and are lighter, so they no longer read as grey dirt on the lavender-white surfaces. OrbitCarousel: cards away from the front fade into the page instead of being darkened with a brightness filter (fan, stack and cascade rely on scale and stacking order only).
- abd92ae: `typography.font-family.code` is now `'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace` (was `Inconsolata`, which nothing rendered: globals.css put Fira Code in front of it). `--font-code` and `--font-mono` read the token directly, so code, Figma's `font-family/code` variable and the DTCG export name the same family.
- 5cb3e35: Text contrast in hover states, dark theme (WCAG 1.4.3). Checked by hovering every interactive element in every story:
  - Badge `neutral` and the Sidebar count badge use `text-subtle` instead of `text-subtler`; on a hovered row the stacked fills put them at 3.5–4.0:1. Light is a shade darker too, like Chip `neutral`.
  - Card with a `tone`, or selected: the description uses `text-subtle` in dark (was 3.9:1 under a hovered child). Light unchanged.
  - `text-link-on-tonal` (dark) blue-100 → blue-050: a primary Badge on a selected (primary-tinted) Card was 4.46:1, now 4.93:1.
- b656d36: Lime theme, found by the new per-theme axe run:
  - Text and borders on the lime fill (a filled Card, the DataTable bulk bar) now come from the dark ink, not white: `text-subtle-on-primary`, `border-on-primary` and `focus-ring-on-primary` are the ink at 80%, 60% and 30% over the fill, the same weights as Theya's white ones. The card description was 1.4:1, now 5.7:1. Every theme with dark text on its primary fill gets the same, and the build checks `text-subtle-on-primary` at 4.5:1.
  - Dark `text-subtler`: #a0a3a0 → #acafac. Secondary text on a highlighted Command item was 4.0:1, now 4.6:1.

## 0.1.0

### Minor Changes

- First versioned release. Primitive and semantic layers in Style Dictionary, light and dark themes, cyan info ramp, Geologica as the system typeface, motion, elevation and z-index scales.
