# Theya

A React design system built on [shadcn/ui](https://ui.shadcn.com) — Radix primitives and Tailwind CSS v4 — with its own tokens, guidelines and tests.

- **167 components** in 18 categories — 122 `stable` (their API changes only in a major) and 45 `beta` (experimental) — plus **42 product page patterns** (app, commerce, account, catalog, search, navigation) and **49 landing patterns**
- **Tokens** from a primitive → semantic pipeline, exported to CSS, JS, Tailwind and W3C Design Tokens
- **Theming** with one attribute each: light/dark, seven brand themes, three density modes
- **Accessibility** checked on every story in both themes, with a WCAG 2.2 AA matrix per component
- **Five languages** for the components' built-in strings, including right-to-left Arabic
- **Machine-readable docs** for coding agents: JSON spec, `llms.txt` and an MCP server

**Storybook:** [msstewie-afk.github.io/theya-design-system](https://msstewie-afk.github.io/theya-design-system/), every component with its guidelines, updated after each green build of `main`.

Designed and built by Maria Matsko as a personal project.

## What's in the repo

| Package | What it is |
|---|---|
| [`packages/tokens`](packages/tokens) | Design tokens (Style Dictionary v4): primitive palette and scales, semantic layer, light and dark themes, brand profiles, density |
| [`packages/theya-shadcn`](packages/theya-shadcn) | `@theya/shadcn`: components, patterns, styles, Storybook, tests, generated spec and API report |
| [`apps/sandbox`](apps/sandbox) | A small Vite app that uses the package from source, to check it works outside Storybook |

## Getting started

Requires Node 22 and pnpm (CI uses pnpm 11).

```bash
pnpm install
pnpm build:tokens
git config core.hooksPath .githooks   # quality gate on every commit

cd packages/theya-shadcn
pnpm storybook                        # http://localhost:6008
```

Use it in an app (see `apps/sandbox`):

```css
/* Tailwind, tokens, fonts and component styles in one import */
@import '@theya/shadcn/styles/globals.css';
```

```tsx
import { Button } from '@theya/shadcn/ui/button';
import { TextField } from '@theya/shadcn/ui/text-field';
import { WorkspaceLayout } from '@theya/shadcn/blocks/workspace-layout';
```

From npm (public): the packages are `@theya-ds/shadcn` and `@theya-ds/tokens`, installed under the `@theya` name so the imports above stay as they are:

```
pnpm add @theya/shadcn@npm:@theya-ds/shadcn
```

Apps in `apps/*` take them from source through the pnpm workspace. Step by step, with theme, language and a checklist: [GETTING-STARTED.md](GETTING-STARTED.md).


## Using Theya in your product

- **Your own theme** without changing Theya: `npx theya-theme my-theme.json --out my-theme.css` — [PROFILES.md](PROFILES.md#a-theme-outside-theya-theya-theme).
- **Updates:** what Theya promises not to break, and how renamed or removed things reach you — [VERSIONING.md](VERSIONING.md). Pin a range (`^1.0.0`) and read the CHANGELOG before updating; upgrading from 0.11: [docs/migration/0.11-to-0.14.md](docs/migration/0.11-to-0.14.md).
- **Need something, found a bug, have a question:** [open an issue](https://github.com/msstewie-afk/theya-design-system/issues/new/choose) — three short forms.

## Foundations

**Tokens.** Every semantic token is a reference to a primitive (`{color.blue.blue-500}`), never a copied value. One source builds CSS custom properties, JS/TS, a Tailwind theme, and W3C DTCG / Tokens Studio files for Figma Variables. A build check confirms that every DTCG value matches its CSS counterpart.

**Theming.** Everything switches by attribute, with no component changes. `data-theme` and `data-density` work on `<html>` or any container; `data-brand` works on `<html>` only (shadcn variables, typeface and radii are computed at the root — [PROFILES.md](PROFILES.md#limitations)):

```html
<html data-theme="dark" data-brand="iris" data-density="compact">
```

- `data-theme` — light or dark
- `data-brand` — Theya's own themes (Iris, Lime, Ember, Ash and others): primary color, neutrals, surfaces, typeface and radii, separately tuned for light and dark.
- Your own theme for your product, built in your repository without changing Theya: `npx theya-theme ./theme/brand.json --out ./src/theme/brand.css` (CSS, plus `--json` and `--dtcg` for mobile, Figma and Style Dictionary) — [A theme outside Theya](PROFILES.md#a-theme-outside-theya-theya-theme)
- `data-density` — compact, default or comfortable: controls, table rows, menu items and spacing ([DENSITY.md](DENSITY.md))

**Components.** Actions, text input, selection, date and time, files, form structure, search and filter, navigation, menus, overlays, status and feedback, labels, data, charts, code, AI and chat, layout, motion. Each component ships with guidelines — when to use it, when to use something else instead, anatomy, accessibility notes and do/don't pairs — shown on its Docs page in Storybook.

## Accessibility

- Every one of the 1,500+ stories runs axe in light and dark themes; play tests cover keyboard paths and focus management.
- An accessibility matrix maps the 55 WCAG 2.2 AA criteria to each component: automated coverage, keyboard tests, reduced motion, High Contrast mode, screen-reader checks and accepted exceptions. It is generated from the tests and code, not written by hand, and shown on each component's Docs page.
- Reduced motion and High Contrast: motion has `prefers-reduced-motion` fallbacks, components that need it have `forced-colors` styles, and visual tests have a separate High Contrast run.

## Localization

Built-in strings (screen-reader labels, placeholders, announcements) come from a dictionary: English, Russian, German, Arabic (right-to-left) and Chinese, plus a pseudo-locale for catching hard-coded and truncated text. Details in [LOCALIZATION.md](LOCALIZATION.md).

## For coding agents

Generated from the sources on every change. `spec/` and the MCP server are in this repository; the npm package ships `llms.txt` / `llms-full.txt` and the `theya-check-ui` command:

- `spec/` — one JSON record per component: import path, guidelines, props with types and defaults, do/don't examples, story links
- `public/llms.txt` and `llms-full.txt`
- an MCP server (`packages/theya-shadcn/mcp/server.mjs`, zero dependencies) that lets an agent find the right component, read its guidelines and props, and look up tokens; wired up in `.mcp.json`

More in [AI.md](AI.md).

## Quality

- **Pre-commit gate** (`.githooks/pre-commit`): type check, no raw hex colors in components, generated spec up to date
- **Tests** ([TESTING.md](TESTING.md)): play + axe in both themes and in each product theme, visual regression in both themes and at phone widths, React 18 and 19
- **CI** (GitHub Actions): checks and the main Storybook tests on every push; brand, phone, contrast and full accessibility runs on pull requests, nightly and by hand
- **Public API report** (`packages/theya-shadcn/api/`): every exported type and default, so API changes show up in review
- **Versioning** with Changesets, 0.x semver ([RELEASING.md](RELEASING.md)); released and pending changes on Design System / Changelog in Storybook

## Docs

| Guide | Topic | Русский |
|---|---|---|
| [GETTING-STARTED.md](GETTING-STARTED.md) | Using Theya in an app: styles, imports, theme, language | [GETTING-STARTED.ru.md](GETTING-STARTED.ru.md) |
| [WRITING.md](WRITING.md) | Interface text: buttons, fields, errors, dialogs, empty states | [WRITING.ru.md](WRITING.ru.md) |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Changing Theya: component files, design rules, checks before a commit | [CONTRIBUTING.ru.md](CONTRIBUTING.ru.md) |
| [TESTING.md](TESTING.md) | Running behaviour, accessibility and visual tests | [TESTING.ru.md](TESTING.ru.md) |
| [PROFILES.md](PROFILES.md) | Brand themes, and your own theme outside Theya (`theya-theme`) | [PROFILES.ru.md](PROFILES.ru.md) |
| [DENSITY.md](DENSITY.md) | Density modes | [DENSITY.ru.md](DENSITY.ru.md) |
| [LOCALIZATION.md](LOCALIZATION.md) | Built-in strings and locales | [LOCALIZATION.ru.md](LOCALIZATION.ru.md) |
| [TOKENS-EXPORT.md](TOKENS-EXPORT.md) | DTCG and Tokens Studio export | [TOKENS-EXPORT.ru.md](TOKENS-EXPORT.ru.md) |
| [AI.md](AI.md) | Spec, llms.txt and the MCP server | [AI.ru.md](AI.ru.md) |
| [RELEASING.md](RELEASING.md) | Versioning and changelogs | [RELEASING.ru.md](RELEASING.ru.md) |
| [VERSIONING.md](VERSIONING.md) | The contract with products, deprecations, releasing, issues | [VERSIONING.ru.md](VERSIONING.ru.md) |

Every guide is in English and Russian.

## License

Licensed under the [Apache License 2.0](LICENSE) — see [NOTICE](NOTICE) for attribution. Parts adapted from open-source projects keep their own licenses ([third-party notices](packages/theya-shadcn/THIRD-PARTY-NOTICES.md)).
