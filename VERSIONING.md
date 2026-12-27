# Versioning and updates

Products built on Theya — ours and other teams' — update it on their own schedule. This file says what Theya promises not to break, how a change that does break something reaches them, and how the people who build Theya release it. Russian: [VERSIONING.ru.md](VERSIONING.ru.md).

## What is the contract

These are public: a product may depend on them, and they change only as described below.

| Part | Where it is written down | Checked by |
| --- | --- | --- |
| Token names (CSS custom properties: `--color-…`, `--size-…`, `--typography-…`, `--display-…`) | `packages/tokens/contract/tokens.json` | `npm run contract:check` (part of the tokens build) |
| The theme file format and the `theya-theme` command | [PROFILES.md](PROFILES.md), "A theme outside Theya" | the theme build itself |
| Component names and props | `packages/theya-shadcn/spec/` | `pnpm api:check` |
| Package entry points (`@theya-ds/shadcn/ui/*`, `/blocks/*`, `/styles/*`, `@theya-ds/tokens/build/*`, `fonts/*`) | `package.json` `exports` | review at release |

Not the contract: token values (a colour may be tuned), story names, internal scripts, anything under `src/` that is not exported.

## How to read a version

| Change | Example | Safe to update? |
| --- | --- | --- |
| patch — fixes, tuned values | 0.7.1 → 0.7.2 | yes |
| minor — new tokens, components, props; something marked deprecated | 0.7 → 0.8 | yes; read the warnings |
| a removal or a change that cannot keep the old behaviour — major after 1.0, minor while 0.x | 0.8 → 0.9 with "Removed:" in the CHANGELOG, 1.x → 2.0 | read the CHANGELOG first |

While Theya is 0.x, npm treats a minor as a possible break. Theya keeps the rules above anyway; 1.0.0 marks the contract as settled.

## How something goes away

Nothing in the contract is renamed or removed in one step.

1. **Deprecate (minor).** The old name stays and points at the new one (a token keeps working as an alias; a prop keeps working and maps to the new one). The token goes into `packages/tokens/contract/deprecated.json`: `{ "--old": { "use": "--new", "since": "0.8.0", "removeIn": "1.0.0" } }`. The changeset says what replaces it.
2. **Warn.** `theya-theme` prints `token X is deprecated — use Y; it goes away in Z` for a theme file that still uses the old name, and builds it with the new one.
3. **Remove** — no earlier than the version in `removeIn`, at least one minor after the deprecation. While Theya is 0.x that release is a minor; after 1.0 it is a major ([RELEASING.md](RELEASING.md), Deprecation). `contract:check` refuses the removal before `removeIn`, and refuses a removal that was never deprecated.

## 1.0 and after (Maria, 27.12.2026)

**What 1.0 freezes.** Every component has a status in `spec/index.json` (from its guidelines):

- `stable` — its props, prop values, defaults, exports and the tokens it reads are the contract above. After 1.0 they change only in a major.
- `beta` — experimental. It may change in a minor; the changeset says what to change. A `beta` component becomes `stable` in a minor, once its API has held for a release.
- `deprecated` — see "How something goes away".

**Look versus behaviour.** Tuning how a component looks by default (sizes, spacing, radii, colours, type) is not a break: it ships in a minor, and its changeset starts with **Changed look:** so a product can check its screens. A break is a change to the API (above) or to behaviour (focus, keyboard, what an event reports, what is announced), and that is a major after 1.0.

**Support.** When a new major ships, the previous major gets critical and security fixes for 6 months, released as patches from a `release/<major>.x` branch.

**When 1.0 ships.** After the Lumendesk case runs on 0.14 without its local overrides (agent 9 confirms in issue #199). Until then: the upgrade notes in [docs/migration/](docs/migration/), and each `beta` component reviewed for promotion.

## For teams that use Theya

- Depend on a range: `"@theya-ds/tokens": "^0.8.0"`, `"@theya-ds/shadcn": "^0.8.0"`.
- Before updating, read the package CHANGELOG (`node_modules/@theya-ds/tokens/CHANGELOG.md`, or on GitHub).
- After updating, rebuild your theme (`npm run theme` if you added the script) and read its warnings.
- Need a token, a component or a rule, found a bug, have a question about your theme: open an issue on GitHub — **Issues → New issue** gives three forms. Fill every field; a request with a screenshot and your theme file is answered fastest.
- Products made by the Theya team (PlateCovery, FUME) keep their `docs/theya_requests.*.md` files; issues are for everyone else.

## For people who build Theya

Every change:

1. Ask: does it touch the contract (table above)? If not, nothing changes in how you work.
2. If it does, never rename or remove in one step: add the new thing, keep the old one as an alias, list it in `contract/deprecated.json`.
3. New public token names: run `npm run contract:update` in `packages/tokens` and commit `contract/tokens.json` with the change.
4. Changeset level by [RELEASING.md](RELEASING.md). A removal (or a change that cannot keep the old behaviour) needs Maria's yes before it is merged, whatever the level.
5. `npm run build` (tokens) and `pnpm api:check` (components) must pass.

## Releasing (agent 4)

1. **Merge only accepted work** (Maria's "принимаю"), as before.
2. **Read the changesets.** A removal or a breaking change in the batch (a `major`, or a "Removed:" line while 0.x): do not release until Maria says yes. Such changes are collected and released rarely, together, with a "what to change on your side" note.
3. **Checks before publishing,** in this order:
   - `npm run build` in `packages/tokens` (includes `contract:check`) and `pnpm api:check` in `packages/theya-shadcn`;
   - the outside-team smoke test: pack both packages, install them into an empty app, run `npx theya-theme` on a sample theme with `--out`, `--json` and `--dtcg`, and import `@theya-ds/shadcn/styles/globals.css` in a build. A failure here blocks the release.
4. **Publish** to npm (`@theya-ds/*`) with `release.yml`: Trusted Publishing, and the `publish-npm` step waits for Maria's approval in the `npm` environment; the tag and the GitHub release carry the CHANGELOG entries.
5. **Tell the products.** A minor with deprecations or any major: a short note in each product's `theya_requests` (ours) and in the GitHub release (everyone else): what is deprecated, what replaces it, when it goes away.
6. **Issues.** When Maria says "посмотрите Issues", the agent whose zone a new issue is in answers it there and, if it is accepted, puts a task on the board. Releases close the issues they resolve.
