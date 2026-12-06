# @theya-ds/tokens

Theya's design tokens: CSS variables (light, dark, product themes, density, display scale), JSON and W3C DTCG files, self-hosted fonts, values for native apps, and the `theya-theme` command that builds your own product theme on top of Theya.

- Repository and guides: https://github.com/msstewie-afk/theya-design-system
- Components that use these tokens: [`@theya-ds/shadcn`](https://www.npmjs.com/package/@theya-ds/shadcn) (its stylesheet already includes them, so a React app needs only that package)

## Install

```bash
pnpm add -D @theya-ds/tokens
```

## Your own theme

Write a theme file (format: [PROFILES.md](https://github.com/msstewie-afk/theya-design-system/blob/main/PROFILES.md)) and build it:

```bash
npx theya-theme ./theme/brand.json --out ./src/theme/brand.css
```

The build checks contrast and stops, writing nothing, when a pair fails. Options:

- `--json <file>`: the theme's values as JSON, including values for native apps;
- `--dtcg <dir>`: the theme as design tokens (W3C DTCG and Tokens Studio);
- `--name <name>`: the `data-brand` name.

Load the CSS after Theya's styles and set `<html data-brand="<name>">`.

## What's inside

| Folder | Contents |
|---|---|
| `build/css` | CSS variables: `variables.css`, `variables-dark.css`, `profiles.css`, `density.css`, `display.css` |
| `build/dtcg`, `build/tokens-studio` | the same tokens as design-token files |
| `build/mobile` | values for native apps |
| `fonts` | web fonts (`fonts.css`); `fonts/native`: TTF files for native apps |
| `contract` | the public token names and deprecations |

## Versions

Token names are a checked contract: [VERSIONING.md](https://github.com/msstewie-afk/theya-design-system/blob/main/VERSIONING.md). Changes per version: [CHANGELOG.md](./CHANGELOG.md).

## License

Apache-2.0. Fonts keep their own licenses (SIL OFL 1.1), in each font's folder.
