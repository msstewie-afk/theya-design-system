**English** · [Русский](GETTING-STARTED.ru.md)

# Getting started

How to use Theya in a React app. The smallest working example is [`apps/sandbox`](apps/sandbox): one CSS line, a few imports, nothing else.

## Requirements

- React 18.3 or 19 (a peer dependency: the app provides it).
- Tailwind CSS v4. Theya's stylesheet imports Tailwind itself and tells it to scan the components (`@source`), so the app does not configure Tailwind for Theya.
- A bundler that understands package `exports`: Vite, Next.js, or anything modern. Components carry `'use client'`, so they work in the Next.js App Router as client components.
- Node 22 and pnpm for the repository itself.

**From npm** (public, no token): the packages are published as `@theya-ds/shadcn` and `@theya-ds/tokens` (the `@theya` scope on npm belongs to someone else). Install under the `@theya` name with an alias, so imports stay `@theya/shadcn/...` as in this guide:

```bash
pnpm add @theya/shadcn@npm:@theya-ds/shadcn
```

`@theya-ds/tokens` is only needed for your own theme outside Theya (`npx theya-theme`, see [PROFILES.md](PROFILES.md)); the components' stylesheet already inlines the tokens.

**Or a packed tarball**, for a build that isn't released yet.

**An app outside the repository** installs a packed tarball. Don't point it at the package folder (`link:` or `file:` to `packages/theya-shadcn`): the app then compiles Theya's sources as they are on disk, breaks while the working copy is mid-change or its tokens aren't built, and has no version to pin. From the Theya repository:

```bash
node scripts/pack-theya.mjs --out <app>/vendor
```

The script builds the tokens, packs the package (`dist/`: JS, types and one stylesheet with the tokens and fonts inlined) and writes `theya-shadcn-<version>-<commit>.tgz` into the folder. In the app's `package.json`:

```json
{ "dependencies": { "@theya/shadcn": "file:vendor/theya-shadcn-0.1.0-abc1234.tgz" } }
```

then `pnpm install` (or `npm install`). Commit the tarball with the app. That file name is the pin: a newer Theya arrives only when you pack again and change the line. The script refuses a working copy with uncommitted changes in the packages, so the commit in the name describes what is inside (`--allow-dirty` for a throwaway build). [`apps/pilot`](apps/pilot) consumes Theya the same way.

**An app inside this repository** (`apps/*`) depends on the packages through the workspace:

```json
{ "dependencies": { "@theya/shadcn": "workspace:*" } }
```

## 1. Styles

One line in the app's CSS:

```css
@import '@theya/shadcn/styles/globals.css';
```

It brings Tailwind, the tokens (light, dark, product themes, density), the fonts (Geologica, Fira Code; Onest and Manrope load only when their theme is active) and the component styles. Without it, components render unstyled.

With Vite, add `@tailwindcss/vite` and keep a single copy of React:

```ts
// vite.config.ts
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default {
  plugins: [react(), tailwindcss()],
  resolve: { dedupe: ['react', 'react-dom'] },
};
```

With Next.js (App Router, checked with Next.js 16 and server components), the app may write no Tailwind classes of its own, but Theya's stylesheet is built by Tailwind v4, so its PostCSS plugin is needed:

```bash
pnpm add -D tailwindcss@^4 @tailwindcss/postcss@^4
```

```js
// postcss.config.mjs
export default { plugins: { '@tailwindcss/postcss': {} } };
```

Import the stylesheet in the root layout before the app's own CSS, so the app's rules win where they overlap, and set the theme before the first paint (section 4):

```tsx
// app/[locale]/layout.tsx (a server component)
import { ThemeScript } from '@theya/shadcn/ui/theme-script';
import './theya.css';   // @import '@theya/shadcn/styles/globals.css';
import './app.css';

<html lang={locale} suppressHydrationWarning>
  <head><ThemeScript defaultTheme="system" /></head>
  <body>{children}</body>
</html>
```

## 2. Components

Every component has its own import path:

```tsx
import { Button } from '@theya/shadcn/ui/button';
import { TextField } from '@theya/shadcn/ui/text-field';
import { Toaster, toast } from '@theya/shadcn/ui/sonner';
import { WorkspaceLayout } from '@theya/shadcn/blocks/workspace-layout';
```

- `ui/*` — components (Button, TextField, DataTable…);
- `blocks/*` — page patterns (layouts, settings, commerce, catalog…);
- `lib/*` — helpers: dictionaries (`lib/i18n`, `lib/locale-ru`…), `cn`.

Which component to pick and how to use it is on its Docs page in Storybook: when to use it, what to use instead, anatomy, accessibility, do / don't, props. The same, as JSON, is in `packages/theya-shadcn/spec/` (see [AI.md](AI.md)).

```tsx
import { useState } from 'react';

export function AddSite() {
  const [domain, setDomain] = useState('');
  return (
    <>
      <TextField label="Domain" placeholder="example.com" value={domain} onChange={(e) => setDomain(e.target.value)} />
      <Button onClick={() => toast.success(`${domain} added`)}>Add site</Button>
      <Toaster />
    </>
  );
}
```

Mount `<Toaster />` once, near the root; `toast()` works anywhere after that.

## 3. Page background and text

Give the page the base surface and text color, so dark mode switches everything:

```tsx
<body className="bg-[var(--color-bg-surface-bg-surface-base)] font-body text-[var(--color-text-text)]">
```

Use tokens for your own layout too: `var(--color-…)`, `var(--size-…)`. A hex color in app code doesn't follow the theme. All tokens are listed on the Design System / Foundations pages in Storybook.

## 4. Light and dark

The theme is an attribute on `<html>`:

```html
<html data-theme="dark">
```

- `ThemeToggle` (`ui/theme-toggle`) is a ready-made switch.
- `useTheme()` (`ui/use-theme`) reads and sets it from your own code: `const { resolvedTheme, setTheme } = useTheme()`.
- `setTheme` (and `ThemeToggle`) remember the choice in localStorage. Render `<ThemeScript />` (`ui/theme-script`) in the document head so it is applied before the first paint and the page doesn't flash light; put `suppressHydrationWarning` on `<html>`:

```tsx
<html lang="en" suppressHydrationWarning>
  <head><ThemeScript defaultTheme="system" /></head>
```

  `defaultTheme` is used until the reader picks one: `light` (default), `dark`, or `system`. The same script restores density chosen with `DensityToggle`. If your product keeps the choice elsewhere (a user setting), set the attribute yourself instead.

## 5. Product theme and density

Two more attributes, combinable with each other and with `data-theme`:

```html
<html data-brand="iris" data-density="compact">
```

- `data-brand`: `iris` or `lime` instead of Theya's own look; or your own theme ([PROFILES.md](PROFILES.md)). Put it on `<html>`.
- `data-density`: `compact`, `default` (no attribute) or `comfortable` — on `<html>` or on one region, such as a dense table ([DENSITY.md](DENSITY.md)). `DensityToggle` and `useDensity()` work like their theme counterparts.

## 6. Language

Components have built-in strings (screen-reader labels, placeholders, announcements). English without a provider; for another language, wrap the app once:

```tsx
import { TheyaLocaleProvider } from '@theya/shadcn/lib/i18n';
import { ruLocale } from '@theya/shadcn/lib/locale-ru';

<TheyaLocaleProvider {...ruLocale} syncDocument>
  <App />
</TheyaLocaleProvider>
```

Ready: English, Russian, German, Arabic (right-to-left), Chinese. Details and how to add a string: [LOCALIZATION.md](LOCALIZATION.md).

## 7. TypeScript

The app type-checks Theya's sources too. Add `@types/node` and `"types": ["node"]`: the components guard dev-only warnings with `process.env.NODE_ENV`, which every bundler replaces at build time.

## Checklist

- [ ] `@import '@theya/shadcn/styles/globals.css'` in the app's CSS
- [ ] Tailwind v4 plugin in the bundler (`@tailwindcss/vite`, or `@tailwindcss/postcss` with Next.js); one copy of React
- [ ] page background and text from tokens
- [ ] `<Toaster />` once, near the root (if you use toasts)
- [ ] `<ThemeScript />` in the head (or `data-theme` set from your stored choice before the first paint)
- [ ] `TheyaLocaleProvider` with `syncDocument` for a language other than English
- [ ] texts follow [WRITING.md](WRITING.md)

## Where to go next

| | |
|---|---|
| Storybook ([online](https://msstewie-afk.github.io/theya-design-system/), or locally: `cd packages/theya-shadcn && pnpm storybook`) | every component, its guidelines, props and accessibility status |
| [WRITING.md](WRITING.md) | how to write labels, errors and empty states |
| [PROFILES.md](PROFILES.md) | product themes, and how to make one |
| [DENSITY.md](DENSITY.md), [LOCALIZATION.md](LOCALIZATION.md) | density modes; languages |
| [CONTRIBUTING.md](CONTRIBUTING.md) | changing Theya itself |
