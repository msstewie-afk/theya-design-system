**English** · [Русский](TESTING.ru.md)

# Tests

Run all commands from `packages/theya-shadcn`, with Storybook running (`pnpm storybook`, port 6008).

## Behavior and accessibility

```
pnpm test-storybook        # light theme
pnpm test-storybook:dark   # dark theme
```

Each story: render, play test (if any), axe check. A single file: `pnpm test-storybook src/components/ui/button.stories.tsx`.

At phone width: `THEYA_VIEWPORT=360 pnpm test-storybook` (and `:dark`; 375 for an iPhone). Besides play and axe, a story fails if the page scrolls sideways. Stories tagged `desktop-play` are skipped.

In a product theme: `THEYA_BRAND=iris pnpm test-storybook` (and `:dark`). Details and how to check your own theme: [PROFILES.md](PROFILES.md#checking-a-theme).

Accessibility checks axe doesn't cover, all against the running Storybook; they write the files the accessibility matrix reads (`a11y/tree.json` with `a11y/tree/*.yml`, `a11y/auto.json`, `a11y/states.json` with `a11y/checklist/*.md`), so run them after changing what a component exposes and commit the result:

```
pnpm a11y:tree   # accessibility tree of every story: names (4.1.2), unnamed images (1.1.1), table headers, radio groups and field labels (1.3.1), errors tied to their fields (3.3.1)
pnpm a11y:auto   # label in name (2.5.3), focus visible (2.4.7), focus not hidden under a sticky or fixed box (2.4.11), text spacing (1.4.12), 200% text (1.4.4), Tab order (2.1.1, 2.1.2, 2.4.3)
                 # a11y:auto also lists, as advisory warnings that never fail (CI annotations, `advisory` in a11y/auto.json): axe's experimental rules p-as-heading, td-has-header, table-fake-caption, label-content-name-mismatch, css-orientation-lock
pnpm a11y:states   # every popup, combobox, tab list, radio group and open dialog driven through its APG keyboard pattern (2.1.1, 2.4.3), with ARIA states checked after each step — open, after typing a value with no match, after Escape (4.1.2); typing in a field and toggling a checkbox or switch — nothing navigates, opens or takes focus (3.2.2); tooltips and hover cards on focus and on hover — Escape closes them, the pointer can move onto them, they don't close by themselves (1.4.13); aria-expanded against what's shown, IDREFs, popup names, aria-haspopup, names and focus on elements without a role, tab stops inside aria-hidden, nested controls. Writes a11y/checklist/<Component>.md for the screen-reader pass
pnpm a11y:forced   # every story with forced-colors: active (Windows High Contrast), from screenshots: controls that become one flat color, focus that doesn't show, CSS mask icons that vanish, checked that looks like unchecked
pnpm a11y:calibrate   # the four scripts against src/test/a11y-fixtures.stories.tsx and the W3C ACT Rules test cases (src/test/a11y-act.stories.tsx): each known defect must be caught, the clean and passed cases must report nothing
```

A change in `a11y/tree/*.yml` in a diff is a change in what a screen reader gets.

Which WCAG 2.2 criterion each tool checks, and which still need a person: [docs/a11y-coverage.md](docs/a11y-coverage.md) (generated with `pnpm api`).

When you add a rule, add a fixture with the defect it catches (and, if the rule could misfire, a clean one) and run `pnpm a11y:calibrate`. On another design system's Storybook the scripts run with `--group title` (stories grouped by title instead of Theya's spec).

With a real screen reader (manual, WCAG 4.1.3, and spot checks of the rest): [packages/theya-shadcn/a11y/screen-reader-checklist.md](packages/theya-shadcn/a11y/screen-reader-checklist.md); the automated VoiceOver run is in [packages/theya-shadcn/a11y/voiceover](packages/theya-shadcn/a11y/voiceover/README.md).

## Visual regression

A screenshot of each story, taken after its play test, is compared with a baseline.

```
pnpm test-visual           # light theme
pnpm test-visual:dark      # dark theme
```

- Baselines live in `packages/theya-shadcn/__visual__/<theme>/` and are not committed to git: font rendering differs between machines, so you can only compare on the machine where the baselines were taken.
- The first run on a new machine takes the baselines; later runs compare against them.
- A failed snapshot: the image in `__visual__/<theme>/__diff__/` — baseline on the left, new snapshot on the right, changes in red in the middle.
- If the change is intended, update the baselines for those stories with the `-u` flag:
  ```
  pnpm test-visual src/components/ui/button.stories.tsx -u
  pnpm test-visual:dark src/components/ui/button.stories.tsx -u
  ```
- The threshold is 50 pixels: anti-aliasing noise passes, a recolored border on a small button does not.

What the test does on its own so snapshots do not "drift":
- `prefers-reduced-motion`, CSS animations are stopped, the caret in fields is hidden;
- it waits for fonts and for all started image loads (including the Avatar preload);
- `Math.random` and `crypto.getRandomValues` return the same sequence before each story.

If a story has something that changes by itself (a live timer), cover it with a mask — the layout is checked, the content is not:

```ts
parameters: { visual: { mask: ['[role="timer"]'] } }
```

To exclude a story from the visual check entirely: `parameters: { visual: { disable: true } }`.

## High contrast mode (forced colors)

In Windows High Contrast, the browser replaces all colors with a few system colors and removes shadows and fills. The rules for this mode live in `src/styles/forced-colors.css` and in the `forced-colors:` classes on Switch, Slider, Progress, Meter and Radio. It has a separate set of baselines (`__visual__/light-forced/`):

```
pnpm test-visual:forced
```

To check by eye — in Chrome DevTools: Rendering → Emulate CSS media feature forced-colors → active.

## CI (GitHub Actions)

The `.github/workflows/ci.yml` workflow runs on every push to `main`, on every pull request, nightly (02:17 UTC) and by hand. A push to `main` runs steps 1–3 and the accessibility tree and auto checks; steps 4–5, the browser and page accessibility checks and the contrast scan run on pull requests, nightly and by hand (`if: github.event_name != 'push'`). If you push again while a run is in progress, the old run is cancelled.

1. **checks** (a few minutes):
   - no primitive removed: every step listed in `packages/tokens/primitives.lock.json` is still in `src/primitive` (ramps keep all their steps, used or not; new steps: `node scripts/check-primitives.mjs --update`);
   - types;
   - `pnpm api:check`: the API spec, the API report and the accessibility matrix are up to date; client modules have `'use client'`; components use logical sides only (RTL); every `var(--…)` points at something declared; motion and color come from tokens, not raw ms / cubic-bezier / rgba;
   - a build of the `apps/sandbox` sandbox against the package.
2. **storybook (1/4 … 4/4)** (runs after checks, on four machines; `test-storybook --shard` gives each a quarter of the story files, so all stories of a component stay on one machine): a static Storybook, and on it
   - play tests and axe in the light and dark theme;
   - visual regression in both themes.

   Then **visual-baselines** (on `main` only) gathers the four machines' snapshots into one commit in the `visual-baselines` branch (below).
3. **react-18 (1/2, 2/2)** (after checks, in parallel with storybook, on two machines): the same code, but React 18.3 is forced across the whole repository (the package supports 18 and 19; development and the other checks run on 19). It checks that no React 19 is left, then runs types, play tests and axe in the light theme. Visual regression is not needed here — the look does not depend on the React version.
4. **brands** (after checks, in parallel; not on push): one job per product theme — `iris`, `lime`, `ember`, `ash`, `dusk`, `lagoon`, `ochre`. Play tests and axe in its light and dark variants, without visual regression.
5. **phone (360)** (after checks, in parallel; not on push): play tests and axe at 360px wide in both themes, and no sideways scrolling.
6. **accessibility checks** (after checks, in parallel, on 4 machines — `--shard 1/4…4/4`, every 4th component each): `a11y-tree` and `a11y-auto` on every story in CI mode — nothing is written, any finding fails the job and is listed in the run summary.

CI has its own visual regression baselines. A Linux runner takes them, and they are kept in git, in the `visual-baselines` branch (`light/`, `dark/`, one PNG per story id) — not on `main`, and never edited by hand.

- **On `main`** (push, the nightly run, a manual run) CI records instead of comparing: what is on `main` is the accepted look. A visual change never turns `main` red and needs no re-run. Changed, new and removed snapshots go into one commit in `visual-baselines`, named after the `main` commit that caused them (`visual: N change(s) from <sha>`). That commit is the review: GitHub shows each PNG before / after (side by side, swipe, onion skin). The run summary ("Visual changes: N") links to it and lists the stories; the `visual-changes` archive has the same before / after images. Look at it after any push that changed the look — and after one that wasn't meant to.
- **To reject a change**, fix the code on `main`; the next run records the corrected look as a new commit. Every earlier look stays in the branch history.
- **On a pull request** CI compares with `visual-baselines` and fails on a change. The `visual-diffs` archive contains "baseline | diff | new snapshot" images. If the change is intended, merging it makes it the baseline.
- The first run (no `visual-baselines` branch yet) records all baselines and creates the branch.

**`api:check` failed.** The public API changed. Locally:

```
cd packages/theya-shadcn && pnpm api
```

Then commit `api/` together with a changeset entry (see RELEASING.md).

