# Product UI checks

Theya describes how its parts look. These rules describe which part to use and what it goes with, in a form agents and scripts can read (issue #198). Prompted by SAP's "Evolving design systems for AI-driven UX": generated screens use correct parts in a wrong whole.

Russian version: [product-ui-checks.ru.md](./product-ui-checks.ru.md).

## Two pieces

**1. Component rules**, next to each component as `src/components/ui/<name>.rules.json` (schema: `packages/theya-shadcn/rules/component-rules.schema.json`). First set: Select, RadioGroup, Checkbox, Switch, Combobox, Button, Link, TextField.

| Field | What it holds |
|---|---|
| `role` | what the component is for, in one line |
| `useWhen` / `avoidWhen` | when to use it; when not, and what `instead` (with the rule id that catches it) |
| `combinesWith` | the parts it is built with (Field, Label, Fieldset) |
| `replaces` | what it should be used instead of (Checkbox replaces "a Switch inside a form that is saved") |
| `a11y.required` | props it can't do without (a name, a legend) and the WCAG reason |
| `layout` | sizing rules (width follows the content) |
| `rules` | ids from `rules/catalogue.json` that apply |

An agent picking a control reads the candidates' `useWhen` / `avoidWhen` before writing the screen.

**2. Combination checks**, `scripts/check-product-ui.mjs`, run on product code. It reads the TypeScript source (no browser), knows Theya components by their import, and reports file:line, the rule, why, and what to use instead.

| Rule | Catches | Instead |
|---|---|---|
| `select-short-list` | Select or Combobox with 2–4 static options (5 and more may stay a dropdown) (toolbar sort / filter / view pickers excepted) | RadioGroup |
| `switch-in-saved-form` | Switch inside a `<form>` | Checkbox |
| `link-not-button` | Button whose onClick navigates (`navigate`, `router.push`, `location`, `window.open`) | Link, or Button asChild around the router link |
| `no-custom-control` | `<input type=checkbox/radio/range>`, `<select>`, `role="switch/checkbox/combobox/…"` on plain elements, a clickable `<div>` | the Theya component |
| `field-width-fit` | Select stretched (`w-full`, `lg`, `xl`) or Combobox without `widthSize="fit"`, with up to 15 short known options | `widthSize="fit"` |
| `control-needs-name` | Checkbox or Switch with no label, aria-label, aria-labelledby or id | `label` |

## Running it

```sh
# in a product that depends on @theya/shadcn (TypeScript must be installed, as in any TSX project)
npx theya-check-ui src            # readable list
npx theya-check-ui src --json     # for agents and screen-check
npx theya-check-ui src --ci       # exit 1 when anything is found

# in this repo
pnpm --filter @theya/shadcn check:product-ui <path>
pnpm --filter @theya/shadcn test:product-ui   # fixtures: one finding per rule, none on the good form
```

## In the "Done means" gate

Add one line to a product's gate (Lumendesk `docs/directives`, PlateCovery, the taxi app):

> Before reporting a screen done: `npx theya-check-ui <changed files> --ci` passes, or each finding is answered in the report (why this case is an exception).

screen-check can add the JSON findings to its report as a "Composition" section next to the a11y and layout findings.

On Theya's own blocks (149 files) the only finding is SearchBox's own listbox, which is the component itself, not a product screen. (CancellationFlow's 5-option reason Select stays: from 5 options a dropdown is fine, Maria 27.12.)

## Notes for a Theya post

The combination mistakes agents made on Lumendesk (agent 9's findings), and the rule that now catches each:
- a search trigger hand-made to look like TextField → `no-custom-control`, plus TextField's `replaces`;
- a 3-option Select for a short exclusive choice → `select-short-list`;
- a Switch for "send invoices by email" in a form with Save → `switch-in-saved-form`;
- "Billing history" as a button calling `navigate()` → `link-not-button`;
- every dropdown stretched to the form column → `field-width-fit`.

The rule that stays prose for now: spacing between groups inside a Fieldset. It needs the rendered page, so it belongs to screen-check, not to a source check.

## Next

- More components: Fieldset (group spacing), Tabs vs ToggleGroup vs SegmentedControl, Dialog vs Drawer vs Popover, Chip vs Button.
- agent 9: run it on Lumendesk and compare the number of findings before and after the fixes (screen-check runs R, N, T).
