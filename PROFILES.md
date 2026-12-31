**English** · [Русский](PROFILES.ru.md)

# Product profiles and themes

A profile recolors Theya for a product with a single attribute, with no changes to components:

```html
<html data-brand="lime">                    <!-- light -->
<html data-brand="lime" data-theme="dark">  <!-- dark -->
```

Without `data-brand`, you get the regular blue Theya. In Storybook, you switch the profile with the **Brand** button in the toolbar.

Profiles live in `packages/tokens/src/profiles/<name>.json` and come in two kinds.

| Kind | What it changes | Ready-made |
|---|---|---|
| simple | only the hue of the primary color | — (format below, for quick experiments) |
| full theme | primary color, text on it, neutral and secondary colors, surfaces, text and links — separately for the light and dark theme; typeface and radii | `iris`, `lime`, `ember`, `ash`, `dusk`, `lagoon`, `ochre` |

| Theme | Colors | Typeface | Radii |
|---|---|---|---|
| `iris` | violet primary `#743de4`, indigo links, cool near-gray neutrals, blue-black dark theme | Onest | sharp: fields 2px, everything else in the same proportion (buttons 3, cards 3, dialogs 4) |
| `lime` | lime primary `#9fe870` with dark green text, greenish neutrals, near-black green dark theme | Manrope | ×1.5, pill buttons, fields 12px |
| `ember` | warm orange primary `#c2410c`, warm off-white page with white cards, warm near-black dark theme; for landings, a bright persimmon gradient canvas with dark ink (`gradient.ink`) | Geologica, Playfair Display headings (lining figures); display type Playfair Display 900 | ×1.8: cards 18px, fields 14px |
| `ash` | near-monochrome warm, dark first: warm black page and cream text, light «rough paper» with near-black text; no coloured accent (primary = text colour, status gap accepted); controls bordered at 3:1, dividers quiet; cream text on photos (`text-on-media`); header strips and the sample mark as theme-own vars (`--ash-bar`, `--ash-band`, `--ash-accent`) | Commissioner (body 400/500, 15/20), Bona Nova headings (400 and italic only), labels in tracked caps 0.2em | square: 0 everywhere, round stays round |
| `dusk` | gradient theme (gr-01): mesh canvas after the Quizy reference — gray lilac, vivid coral, plum; flat gray-periwinkle primary `#64668f` | Schibsted Grotesk (Cyrillic falls back to Geologica) | cards 32px on the canvas, pill buttons |
| `lagoon` | gradient theme: deep teal and sea green with a vivid green spot, a lime bloom on heroes; flat teal primary `#1f6b63` | Schibsted Grotesk | same as `dusk` |
| `ochre` | gradient theme: gray mauve, vivid orange, deep brown, sand bloom on heroes; flat burnt-orange primary `#9a4a12` | Schibsted Grotesk | same as `dusk` |

## Simple profile

```json
{ "hue": 300, "chroma": 1, "description": "Product X" }
```

- `hue` — hue in OKLCH, 0–360;
- `chroma` — chroma (saturation) multiplier (default 1).

## Full theme

```json
{
  "description": "…",
  "primary": "#9fe870",
  "onPrimary": "#163300",
  "neutral": { "hue": 140, "chroma": 0.1 },
  "light": { "tokens": { "text-text": "#0e0f0c", "bg-neutral-bg-neutral-subtle": "#ecefec" } },
  "dark":  { "tokens": { "bg-surface-bg-surface-base": "#121512", "text-text-link": "#9fe870" } },
  "accept": ["primary hue vs success"],
  "font": "Manrope",
  "radius": { "scale": 1.5, "button": "max", "field": "xl" }
}
```

| Field | What it does |
|---|---|
| `primary` | the primary fill color (buttons, selected day, checkbox), exactly the same in both themes. Hover and pressed use the same color, 0.05 and 0.10 darker in L. You can override it for one theme: `dark.primary` |
| `onPrimary` | text and icons on this fill. If not set: white when it gives 4.5:1, otherwise the darkest step of the scale. For a light fill (as in `lime`), it must be dark |
| `neutral` | recolors the neutral scales (slate, gray, graphite and their transparent versions): `hue` is the hue, `chroma` is the chroma multiplier (Theya's neutrals are lavender; 0.1–0.2 makes them almost gray). Secondary buttons, borders, text and dark surfaces depend on them |
| `light.tokens`, `dark.tokens` | exact values for individual semantic tokens (name without `--color-`). They are applied last, so they win over everything generated. This is how you set surfaces, text color and links — the things that are specific to the product |
| `accept` | deliberate exceptions to the checks (see below) — the build prints them but does not fail |
| `headingFont` | a second typeface for headings, `text-display-s` and the eyebrow styles; body, buttons and UI text keep `font` (or Geologica). It must be listed in `HEADING_STACKS` in `scripts/build-profiles.mjs` with its fallbacks, and loaded in `fonts.css`; available: `EB Garamond`, `Playfair Display`. Heading weights go back to nominal, as with `font` |
| `componentVars` | sizes and type a component lets a theme set, the same in both modes: `--theme-menu-item-h`, `--theme-accordion-size`, `--theme-tabs-weight`… (ash, for FUME). Colours a component lets a theme set go in `light.componentVars` / `dark.componentVars` |
| `focusRing` | `{ "width": 2, "gap": 2 }`: a solid focus line with a gap instead of Theya's soft 4px halo (Maria 29.12.2026: ash, for FUME; every other theme keeps the halo). Set the five `focus-focus-ring…` tokens in `light.tokens` / `dark.tokens`; the gap is painted in the page colour, or in the primary fill for the ring on it, so the ring also stands apart from a filled button. The build fails if a ring is under 3:1 on any surface or tonal fill. See Design System → Focus ring |
| `shadow` | `{ "hue"?: 60, "chroma"?: 0.6 }`: re-hues the light shadow tint (Theya's indigo slate, `rgba(61, 72, 143, a)`) for a warm or tinted theme. Lightness and every alpha stay, so shadows are as strong; `hue` defaults to `neutral.hue`, `chroma` multiplies the tint's chroma. Dark shadows are black and stay so. Ember: `{ "chroma": 0.6 }` |
| `typography` | the theme's own values for typography tokens, keyed by the name after `--typography-`: `{ "display-display-s-letter-spacing": "0.4px" }`. Applied after `font` / `headingFont`. For a face that needs other spacing than Geologica: Ember's Playfair Display touched its letters at display-s's −1px |
| `vars` | the theme's own variables, for roles one product needs and Theya's shared semantics does not carry (Maria, 02.12.2026): values in `light.vars` / `dark.vars`, emitted as `--<theme>-<name>` (`--ash-bar`); `vars.contrast` lists their text pairs `[fg, bg, floor]` — each a var name or a Theya color token — and the build fails under the floor. A role every product would need goes into the shared semantics instead (like `text-on-media`) |
| `grid` | the theme's own column grid, per breakpoint (`sm` from 0, `md` from 768 px, `lg` from 1024 px): `{ "lg": { "columns": 18 }, "md": { "columns": 6, "gap": 24 } }`. What it leaves out keeps Theya's 4 / 8 / 12 and 16 / 24 / 24 px. For a product whose layout needs another count (ash: 18, FUME 06.12); such a grid does not nest with 12, so it stays in the theme. Read by `LayoutGrid` / `.layout-grid` (LANDING.md §5a) |
| `light.status`, `dark.status` | re-hue one status family in one theme: `{ "success": { "hue": 160 } }` changes every success token (fills, text, icons, borders, tonal and transparent backgrounds) to that hue and keeps each token's lightness. **Not for warning in Theya's own themes**: they all use one yellow, Theya's (Мария 28.12.2026), and the build fails on a theme that sets its own; a theme may only take another step of Theya's yellow and orange ramps through `tokens`, as dark `ember` and `ochre` do. The build then checks the re-hued status's own text, icon and border contrast |
| `font` | the theme typeface instead of Geologica (for headings and body text). The typeface must be loaded in `packages/tokens/fonts/fonts.css` — Manrope and Onest are already there; the browser downloads it only when the theme is active. Font weights go back to nominal (400/500/600/700): in Theya they are shifted by −125 because Geologica looks bolder |
| `fontCyrillic` | a face for Cyrillic when `font` has none, set between `font` and Geologica in the stack: `"Manrope"` (dusk, lagoon, ochre under Schibsted Grotesk; Maria 06.12). Without it Cyrillic falls back to Geologica |
| `serifFont` | the serif italic of HeroAccent's serif line (`--font-display-serif`), Latin only; Cyrillic falls through to EB Garamond, Theya's shared serif. One of Instrument Serif (dusk), Newsreader (lagoon), Fraunces (ochre), DM Serif Display (ember), Cormorant Garamond (ash), Crimson Pro (iris), Literata (lime), EB Garamond (the base theme). Maria 12.12 |
| `displayTitleWeight` | weight of landing titles: heading-3xl/2xl inside `data-scale="display"` and display-xl/2xl (`--display-title-weight`; medium without it). A raw weight of the theme's heading face, inside its loaded range: ember 800 (Playfair Display), ash 700 (Bona Nova Bold). HeroAccent's serif line stays regular. Maria 12.12 |
| `radius.scale` | multiplier for the sm…5xl radius scale, rounded to whole px (`max` stays a pill) |
| `radius.anchor` | instead of `scale`: one step gets the given value, and the rest scale by the same factor. `{ "lg": 2 }` — fields 2px, the whole scale ×⅓ (this is how `iris` does it) |
| `radius.steps` | steps set to px outright, after any scale: `{ "sm": 3, "md": 5, "lg": 6, "xl": 8, "2xl": 12, "3xl": 12, "4xl": 12, "5xl": 24 }` (how `ember` does it). Keep the order: a nested element is at least a step less round than its container |
| `componentText` | the type step a component part uses in this theme: `{ "drawer-description": "body-m" }` (how `ember` does it; body-xs … body-xl). Sets `--theme-text-<part>`; parts that read it: `drawer-description` (default body-s) |
| `radius.button`, `radius.field` | one radius for all Button sizes and for TextField + Select: a scale step (`xl`, `max`) or px |
| `gradient` | the gradient canvas (gr-01): `{ "base": "#6d5578", "spots": [{ "color": "#cb4338", "at": "26% 50%", "size": "34% 48%" }, …] }` — a base color and soft radial spots, like mesh points (the first spot is on top). The build checks white text 4.5:1 on the base and on every spot, bare and under glass, so darken a point in OKLCH (keep its chroma) until it passes. `"bloom": true` marks a light patch (Dusk's bottom left corner): not checked, drawn only with `data-canvas-blooms` (landing heroes), where only cards lie. `"ink": "#2a1306"` makes a bright canvas with dark ink (ember): text, icons and borders on it take that color, glass is white 20% without dimming, the filled button is an ink pill with white text, and the build checks the ink instead of white |
| `displayFont` | a second family for display type only (ld-02): `{ "family": "Archivo", "stretch": 75, "weight": 700 }` → `--font-display`, `--display-stretch`, `--display-weight`, read by the `font-display` utility (Wordmark, Hero statement). The family must be in `fonts/fonts.css`; Archivo (width axis 62–125%) is. Without it, display type uses the heading face |

## Page surface

`data-surface="page"` on a page wrapper (not on `<html>`) paints it `bg-surface-page` and moves the fills that lie directly on it a step off the page: `bg-surface-sunken` (Tabs chips track) goes to `bg-surface-sunken-on-page`, `bg-neutral-subtle` (Progress track, Skeleton) to `bg-neutral-subtle-on-page`. Inside a Card (`data-surface="card"`, which Card sets; set it on any white container of your own) the fills are the theme's own again. `bg-surface-page` follows the theme's `bg-surface-base` unless the theme sets it: Ember tints it warm (light `#f8f4f0` with fills on it `#e3deda`, dark `#191512`, with `bg-surface-sunken-on-page` `#100d0b` in dark).

## Gradient canvas

`data-canvas="gradient"` on a screen, hero or section (or `SectionPanel tone="gradient"`, which also turns on the blooms) paints the theme's `gradient` with a grain overlay. A theme without one gets its flat primary fill.

- **Directly on the canvas** everything is white: text, icons, borders, the focus ring, Progress and Slider tracks. Buttons: filled is a white pill with dark text, tonal and outlined are glass (blur, backdrop brightness 0.85, white 12%), ghost is white text. `.glass` gives any container the same glass.
- **White cards** (Card, or any container with `data-surface="card"`) bring the theme's own values back: inside a card it is the regular light theme, with the flat primary. On the canvas a card has the largest radius, 90% white over a blur and a shadow tinted with the canvas's darkest color. 90% is the limit: lower, text-subtler over the darkest canvas color falls under 4.5:1.
- **Text only where it passes**: on the base and the spots, never on a bloom. The canvas is single-mode: it looks the same in the dark theme.
- **Narrow canvases** (under 640px, app screens) draw the mesh about square and show its left part, so spots don't stretch into vertical streaks.

The canvas lives in `packages/theya-shadcn/src/styles/gradient-canvas.css`; the story is Design System → Gradient canvas (Presets shows all three themes).

## How colors are built (OKLCH)

Each scale (primary and neutrals) is converted to OKLCH. The lightness **L** of each step stays the same as in Theya; only the hue **H** and chroma **C** change. Colors outside sRGB are brought back into it by reducing chroma. As a result, each step stays in its place on the scale and contrast barely changes — unlike HSL, where the "same" lightness looks very different for yellow and blue.

- The primary scale takes its hue from `primary`, and chroma is adjusted so that step 500 matches it. Links, icons, borders and tonal backgrounds are derived from this scale.
- All semantic tokens that reference the recolored scales (light, dark and code tokens) get new values. Primitives (`--color-blue-*`, `--color-slate-*`…) are overridden too — several components use them directly.

## Build-time checks

The build fails if, in any theme:

- **contrast** dropped below the threshold where Theya was above it:
  - 4.5:1 — text (regular, subtle, subtler, links) on surfaces, and text on the primary fill;
  - 3:1 — icons, the primary border, and the fill itself against the page background;
- the **hue** of the primary color is closer than 20° to a status color (success, warning, danger, info), in either theme, as the theme finally sets the status (after `status`). Otherwise the primary button reads as a status: for example, an orange profile (38°) collides with the dark warning (47°). Theya's statuses sit at about 10–13° (danger), 47° (dark warning) and 84° (light warning), so no orange passes in dark as is: dark `ember` and `ochre` take Theya's amber (84°) for the warning fill, with dark ink; `ash` lists `primary hue vs warning` in `accept`, because its primary is near-black or cream;
- `tokens` lists a token that does not exist.

You can allow an exception with `accept`. `lime` has two, both inherent to the color itself:

- `primary hue vs success` — the primary color is green, 18° from success;
- `light: bg-primary-bg-primary on bg-surface-bg-surface-base` — the lime fill on white is 1.47:1. The button is defined by the dark text on it (9.45:1), but an on Switch or a checked Checkbox differs from the off state mainly by color. This is the same kind of accepted exception as the focus ring in the WCAG audit.

## Make your own theme

1. **Copy a theme.** `cp packages/tokens/src/profiles/iris.json packages/tokens/src/profiles/<name>.json`. The name becomes the attribute value: lowercase letters, digits and hyphens. Don't name a theme after a real product.
2. **Set the primary color.** `primary` — one hex. Pick a hue at least 20° from the status colors (success, warning, danger, info), or the primary button will read as a status. Leave `onPrimary` out first: the build picks white or the darkest step.
3. **Tune the neutrals.** `neutral.hue` near the primary hue makes the grays feel related; `chroma` 0.1–0.2 is almost gray, 1 keeps Theya's tint.
4. **Build:** `cd packages/tokens && npm run build`. The build checks contrast and hue (see “Build-time checks”), lists what fails and stops.
5. **Fix what the build reports**, in this order:
   - text or icons on the fill fail → set `onPrimary`;
   - links or text on surfaces fail in one theme → give exact values in `light.tokens` / `dark.tokens` (`text-text-link`, `text-text-subtle`…);
   - the fill is too light against the page (a pale or yellow primary) → darken `primary` or set `dark.primary`; accept the exception only if it is the point of the color, and say why in `description`.
6. **Surfaces and text** (optional): the product's own page background, text color and links in `light.tokens` / `dark.tokens`. Keep the order of surfaces: in dark, raised layers (cards, menus, dialogs) are lighter than the page.
7. **Typeface and radii** (optional): `font` (add the `@font-face` to `packages/tokens/fonts/fonts.css` if it isn’t there; the font must cover Cyrillic) and `radius`.
8. **Add it to the Storybook toolbar:** a `{ value: '<name>', title: '<Name>' }` item under `brand` in `packages/theya-shadcn/.storybook/preview.ts`.
9. **Check it** (next section), then add a changeset: `pnpm changeset`.

Figma gets the theme by itself: the DTCG export adds `brand-<name>` sets and modes ([TOKENS-EXPORT.md](TOKENS-EXPORT.md)).

## Checking a theme

The build checks contrast of token pairs. What it can’t see — how components actually look — is checked in Storybook:

1. **By eye.** Brand → your theme, then light and dark. Go through Foundations / Colors, Button, TextField, Select, Checkbox, Switch, Tabs, Card, Table, Dialog, Toast. Look for: the primary button vs a status badge, the selected state vs hover, raised surfaces in dark, focus rings.
2. **Axe and play tests in the theme**, both themes (from `packages/theya-shadcn`, with Storybook running or a static build served on port 6008):

   ```bash
   THEYA_BRAND=<name> pnpm test-storybook
   THEYA_BRAND=<name> pnpm test-storybook:dark
   ```

   A failure here that doesn’t happen without `THEYA_BRAND` belongs to the theme: usually a pair that needs an exact value in `light.tokens` / `dark.tokens`.
3. **Visual baselines** (optional): add `THEYA_VISUAL=1`; the theme gets its own folder in `__visual__/<name>-light` and `<name>-dark`.

CI runs step 2 for all seven themes (`iris`, `lime`, `ember`, `ash`, `dusk`, `lagoon`, `ochre`) in both themes on every pull request, nightly and by hand. A new theme is added to the `brand` matrix in `.github/workflows/ci.yml`.

## Limitations

- `data-brand` goes on `<html>`: shadcn variables (`--primary` and others) are computed at the root, so a profile on a nested element will not recolor them.
- A profile does not change chart colors (`--color-bg-chart-*`). Status colors change only through `status`, one family at a time, by hue.
- A theme does not set density — that is a separate layer (`data-density`, see DENSITY.md), and you can combine it with any theme.
- The typeface and radii, like the shadcn variables, work when `data-brand` is on `<html>`.

## A theme outside Theya (`theya-theme`)

A product can build its own theme in its own repository, from the same JSON, with the same checks, without adding it to Theya (Maria, 06.12.2026). The command ships with `@theya/tokens`:

```
npx theya-theme ./theme/brand.json --out ./src/theme/brand.css
```

- The theme name (`data-brand`) is the file name, or `--name brand`; lowercase letters, digits and dashes. Pick a name Theya does not ship, so the two never clash.
- The format is this file's: `primary`, `neutral`, `light` / `dark` (`tokens`, `vars`), `font`, `headingFont`, `radius`, `typography`, `accept`, `vars.contrast`.
- The command fails, and writes nothing, when the theme breaks a check (text 4.5:1, controls and borders 3:1, the primary's distance from status colours) — read the list it prints, fix the colours or `accept` a deviation with a reason.
- A `font` or `headingFont` Theya does not ship is allowed: the app loads its `@font-face` itself.
- Load the CSS after Theya's styles and set `<html data-brand="brand">` (plus `data-theme="dark"` for dark).
- `--json theme.vars.json` writes the same values as data (CSS var → value, light and dark), for a non-web client.
- `--dtcg ./tokens` writes the theme as design tokens on top of Theya's: `tokens/dtcg/` (W3C Design Tokens 2025.10) and `tokens/tokens-studio/` (string values, for Tokens Studio, Figma and Style Dictionary 4), sets `brand-<theme>`, `-light`, `-dark` and `-own-light` / `-own-dark` (the theme's own `vars` as `<theme>.<name>` colors); `manifest.json` says which sets to load from `@theya/tokens/build/…` underneath. Checked: the taxi sample through Style Dictionary 4 gives a Compose `Theme.kt` with the theme's primary and its own colors.
- Rebuild the theme after you update `@theya/tokens`: it is built against the tokens you have installed.

### Fonts in a native app

Native apps (React Native, iOS, Android) need static `.ttf` files, one per weight and style; the web's variable `.woff2` files do not work there. They ship in `@theya/tokens/fonts/native/`:

| Family | Faces |
| --- | --- |
| Geologica (Theya's default) | ExtraLight, Light, Regular, Medium, SemiBold, Bold, ExtraBold, Black |
| Commissioner, Manrope, Onest | Regular, Medium, SemiBold, Bold |
| Schibsted Grotesk | Regular, Medium, SemiBold, Bold, Italic, Bold Italic — no Cyrillic: use Geologica for Cyrillic text, as the web does |
| Playfair Display | Regular, Medium, SemiBold, Bold, Italic |
| Bona Nova | Regular, Italic, Bold |

- Latin and Cyrillic, with every OpenType feature (Bulgarian letter forms included).
- **The file name is the PostScript name** (`Geologica-Medium.ttf` → `Geologica-Medium`), so one value works as `fontFamily` on both platforms. In React Native, pick the face by `fontFamily` (`'Geologica-Medium'`), not by `fontWeight`.
- `fonts/native/manifest.json` maps each family to its faces: `weight` is the role (400 Regular … 700 Bold), `axisWeight` the weight the web draws it at. Geologica's Regular is drawn at 275, the value in `--typography-weight-regular`; the file is still "Regular". So a weight token from `theme.vars.json` finds its file through `axisWeight`.
- Each family folder has its `OFL.txt`; keep it with the fonts in the app.
- Landing display faces (Archivo, Bodoni Moda, Bowlby One and others) are web only.
- Theya maintainers: `python3 scripts/native-fonts.py` in `packages/tokens` rebuilds the folder from google/fonts.

### Values for a native app

`theya-theme --json` adds a `mobile` block to the theme file; Theya's default theme has the same in `@theya/tokens/build/mobile/mobile.json`, and the static values are the DTCG set `mobile`. 1 here = 1 pt on iOS = 1 dp on Android.

| Value | What to do with it |
| --- | --- |
| `touchTarget` — `ios` 44, `android` 48, `min` 48 | Every tappable thing is at least this big. One codebase for both platforms: `min`. A smaller visible control (an icon button of 32) keeps its size and gets `hitSlop` up to 48 (8 on each side). |
| `screenMargin` 16 | Content padding = max(the device's safe-area inset, 16) — the notch, rounded corners and the home indicator come from the device. |
| `bottomBarExtra` 8 | Bottom bar padding = the device's bottom inset + 8. |
| `fontScaleMax` — `body` 2, `heading` 1.5 | Text follows the system font size: body, labels and buttons up to 200% (WCAG 1.4.4), headings and display sizes up to 150% (React Native: `maxFontSizeMultiplier`). Controls have no fixed height, so they grow with their text. |
| `elevation.light` / `.dark` — `xs` … `xl` | Each shadow level three ways: `ios` (one shadow: color, opacity, radius, offset — iOS draws one per view, so the web's layers are folded into one), `android` (`elevation` 1, 2, 4, 8, 12 dp and the theme's shadow color, Android 9+), and `boxShadow` (the web value; React Native 0.76+ on the New Architecture takes it as is). |
