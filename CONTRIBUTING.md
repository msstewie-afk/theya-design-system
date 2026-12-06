**English** · [Русский](CONTRIBUTING.ru.md)

# Contributing

How to change Theya itself: add a component, fix one, change a token. To use Theya in an app, see [GETTING-STARTED.md](GETTING-STARTED.md).

## Setup

```bash
pnpm install
pnpm build:tokens
git config core.hooksPath .githooks   # the quality gate on every commit

cd packages/theya-shadcn
pnpm storybook                        # http://localhost:6008
```

Node 22, pnpm 11. Run `pnpm build:tokens` again after any change in `packages/tokens/src`.

## Where things are

| Path | What |
|---|---|
| `packages/tokens/src/primitive` | palette and scales: the only place with raw values |
| `packages/tokens/src/semantic` | semantic tokens (`color.default.json`, `color.dark.json`, sizes…): references to primitives |
| `packages/tokens/src/profiles`, `src/density` | product themes ([PROFILES.md](PROFILES.md)), density modes ([DENSITY.md](DENSITY.md)) |
| `packages/theya-shadcn/src/components/ui` | components: `<name>.tsx`, `<name>.stories.tsx`, `<name>.guidelines.tsx` |
| `packages/theya-shadcn/src/components/blocks` | page patterns, same three files |
| `packages/theya-shadcn/src/lib` | helpers and dictionaries (`locale-*.ts`) |
| `packages/theya-shadcn/spec`, `api`, `public/llms*.txt` | **generated**, never edited by hand |
| `packages/theya-shadcn/a11y/manual.json` | the hand-kept part of the accessibility matrix: screen-reader passes, accepted exceptions |

## A component is three files

1. **`<name>.tsx`** — the component.
   - `'use client'` at the top if it uses state, effects or event handlers (`pnpm api:check` checks it).
   - Colors, sizes, radii, shadows only from tokens: `bg-[var(--color-…)]`, `p-[var(--size-…)]` or the Tailwind spacing scale. No hex: the gate blocks it (a deliberate exception: `gate-allow-hex` on the same line, with a reason).
   - Every `var(--…)` must name a token or variable that exists: a typo or a removed token drops the whole declaration without any error (`check-css-vars.mjs` fails on them). Optional variables get a fallback: `var(--x, 0px)`.
   - Motion and color from tokens, not numbers: `duration-slow` or `var(--transition-duration-slow)`, not `320ms`; `ease-spring`, not `cubic-bezier(…)`; `var(--color-…)`, not `rgba(…)`. In JS (`element.animate`) read the token with `getComputedStyle`. A deliberate exception (a stagger step, a one-off effect, a timer) gets `raw-ok: <reason>` on the line or the line above (`check-raw-values.mjs` fails otherwise).
   - Logical sides: `ms/me`, `ps/pe`, `start/end`, `text-start` — not `ml/mr`, `left/right` (`check-rtl.mjs` fails on them; `--fix` converts them).
   - Built-in text (screen-reader labels, placeholders, announcements) from the dictionary, never hardcoded ([LOCALIZATION.md](LOCALIZATION.md#how-to-add-a-string)).
   - Prop names from the shared vocabulary: `appearance`, `tone`, `size`, `widthSize`… — look at a similar component first.
2. **`<name>.guidelines.tsx`** — the Docs page content: status, when to use it, when to use something else, anatomy, accessibility notes, do / don't pairs. Patterns get no do / don't pairs.
3. **`<name>.stories.tsx`** — `tags: ['autodocs']`, `parameters.guidelines`, and stories for every variant and state. Interactive components get a play test for the keyboard path (Tab, arrows, Enter, Escape) and focus management.

After adding or renaming a story, run **`pnpm api`**: the spec and the accessibility matrix are built from the stories.

## Design rules

The ones that come up most:

- **4px grid** for spacing and sizes. 2px is allowed as a half step (title → description, neighbouring toolbar buttons).
- **Padding is larger than the inner gap**: in a button the side padding is always larger than the icon–label gap; in a popover the gap between fields is smaller than its padding.
- **Icon–text gap:** 4px next to a 12px icon or small text, 8px next to a 16px+ icon.
- **Field insets:** 12px on 32 and 40px fields, 16px on 48px fields.
- **Separators** inside cards, dialogs and panels are inset to the content padding; table and list row separators run edge to edge.
- **Borders:** `border` for inputs and controls, `border-subtle` for cards and tables, `border-subtler` for dividers and row separators.
- **Links in running text** are underlined or one font weight heavier than the text around them.
- **The current item** (navigation, sections) is marked by more than color: semibold label and a 2px bar at the start edge.
- **Fewer than 5 options** — radio buttons, not a Select.
- **Field text is 16px on phones**, so iOS doesn’t zoom on focus.
- **Text** follows [WRITING.md](WRITING.md).

## Accessibility

Target: WCAG 2.2 AA, in light and dark.

- Every story runs axe in both themes in CI; a violation fails the build. Check locally: `pnpm test-storybook <file>` and `pnpm test-storybook:dark <file>`.
- A rule switched off for a story needs a reason in a comment next to it; it shows up in the matrix.
- Contrast: 4.5:1 for text, 3:1 for icons, borders of controls and status dots — in dark too. The soft focus ring is under 3:1 on purpose (an accepted exception, see Design System / Accessibility): give a control another visible focus change, such as its border or background, where you can.
- Targets at least 24×24px; motion behind `motion-safe:` / `motion-reduce:`; `forced-colors` styles where a state is shown only by color or background.
- Screen-reader passes go into `a11y/manual.json`; what to pass next and how: [docs/pipelines/screen-reader-pass.md](./docs/pipelines/screen-reader-pass.md).
- A request from a product (a T-card) follows [docs/pipelines/product-request.md](./docs/pipelines/product-request.md); all pipelines: [docs/pipelines](./docs/pipelines/README.md).

## Tokens

- A new color is a semantic token that references a primitive (`{color.blue.blue-500}`), with a value for both `color.default.json` and `color.dark.json`. Not a primitive used directly in a component.
- Before adding a token, look for an existing one: Storybook → Design System / Foundations.
- Token names are a contract with products ([VERSIONING.md](VERSIONING.md)). Never rename or remove one in a single step: keep the old name as an alias and list it in `packages/tokens/contract/deprecated.json`. A new public name: `npm run contract:update` in `packages/tokens`, commit `contract/tokens.json`. A removal needs Maria's yes.
- The Figma variables are synced from the same source ([TOKENS-EXPORT.md](TOKENS-EXPORT.md)).

## Before a commit

The pre-commit gate checks types, hex colors in components, and that `spec/` and `llms*.txt` are up to date. It doesn’t replace the tests:

- [ ] `pnpm exec tsc --noEmit -p .`
- [ ] `pnpm api` after changing stories, props or guidelines; `pnpm api:check` passes
- [ ] play + axe for the changed stories, light and dark
- [ ] a look in Storybook in both themes, at a phone width too
- [ ] a changeset for anything an app would notice: `pnpm changeset` ([RELEASING.md](RELEASING.md)); none for stories, tests and docs only. Pending changesets show up on Design System / Changelog in Storybook
- [ ] guides in both languages: every root guide `X.md` has an `X.ru.md` pair

Never use `--no-verify`. If the gate is wrong, fix the gate.

## Several agents at once

Each agent works in its own copy of the repository, never in the main checkout. Otherwise one agent’s uncommitted files end up in another’s commit.

```bash
node scripts/agents.mjs new kbd-tests    # ../theya-agents/kbd-tests on branch agent/kbd-tests
cd ../theya-agents/kbd-tests             # work and commit here; the gate runs as usual
node scripts/agents.mjs land kbd-tests   # rebase on main, regenerate spec/api/a11y, fast-forward main
node scripts/agents.mjs list             # all copies, ahead / behind main
node scripts/agents.mjs remove kbd-tests # when the branch is landed
```

- **The main checkout** (`theya-design-system`) stays on `main`, and nobody edits files in it. Branches land there, and the push to GitHub starts there.
- **A copy is a clone**, not a `git worktree`: every agent session sees this folder at a different absolute path, and a worktree stores absolute paths. A copy knows the main checkout only by the relative path `../../theya-design-system`.
- **`node_modules` is shared**: a copy links to the main checkout’s packages instead of installing them again; its own `packages/tokens` is what `@theya/tokens` resolves to. After `pnpm install` in the main checkout, run `node scripts/agents.mjs relink <name>`.
- **Generated files** (`spec/`, `api/`, `llms*.txt`, the a11y matrix) are rebuilt by `land` after the rebase, so they never need a hand-merged conflict.
- **A conflict in sources** stops `land`: resolve it in the copy (`git status`, `git rebase --continue`) and run `land` again.
- **Push to main in batches.** CI on main cancels a run in progress when a new push arrives, and a full run takes about 45 minutes. Push a finished piece of work at once, not every commit; before pushing, check that no run on main is in progress (`gh run list --branch main --limit 1`). Run types, `pnpm api:check` and the stories you touched (light, dark, 360px) first — that includes another agent's branch you merge.

## Pull requests

CI runs types, `api:check`, the sandbox build, play + axe and visual regression in both themes, React 19 and the product themes ([TESTING.md](TESTING.md#ci-github-actions)). A pull request fails on a visual change: look at the `visual-diffs` archive, and if the change is intended, say so in the description.
