---
'@theya/shadcn': minor
---

Machine-readable component rules and product checks (#198).
- `*.rules.json` next to Select, RadioGroup, Checkbox, Switch, Combobox, Button, Link and TextField: the role, when to use and avoid, what it combines with and replaces, required a11y props.
- `theya-check-ui`: a source check for product code. It catches a short Select (radios fit), a Switch in a saved form, a Button that navigates, hand-made controls, stretched short dropdowns, and unnamed checkboxes and switches.
