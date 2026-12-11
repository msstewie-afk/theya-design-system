# @theya-ds/shadcn

Theya's React components, patterns and styles: a design system on shadcn/ui, Radix and Tailwind CSS v4, with WCAG 2.2 AA checks on every component.

- Storybook: https://msstewie-afk.github.io/theya-design-system/
- Repository and guides: https://github.com/msstewie-afk/theya-design-system

## Install

Install under the `@theya` name with an alias, so imports read `@theya/shadcn/...` as in the guides:

```bash
pnpm add @theya/shadcn@npm:@theya-ds/shadcn
```

Requirements: React 18.3 or 19, Tailwind CSS v4.

## Use

One stylesheet, before your own CSS:

```css
@import '@theya/shadcn/styles/globals.css';
```

Then components:

```tsx
import { Button } from '@theya/shadcn/ui/button';

export function Save() {
  return <Button>Save</Button>;
}
```

Light and dark, product themes (`data-brand`), density and languages: [GETTING-STARTED.md](https://github.com/msstewie-afk/theya-design-system/blob/main/GETTING-STARTED.md).

## Your own theme

[`@theya-ds/tokens`](https://www.npmjs.com/package/@theya-ds/tokens) builds a product theme outside Theya with `npx theya-theme`; see [PROFILES.md](https://github.com/msstewie-afk/theya-design-system/blob/main/PROFILES.md).

## Versions

What counts as a breaking change and how deprecations work: [VERSIONING.md](https://github.com/msstewie-afk/theya-design-system/blob/main/VERSIONING.md). Changes per version: [CHANGELOG.md](./CHANGELOG.md).

## License

Apache-2.0. Bundled fonts and other third-party parts keep their own licenses: [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md).
