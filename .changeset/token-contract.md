---
"@theya/tokens": minor
---

Token names are now a checked contract (VERSIONING.md): `contract/tokens.json` lists every public name, `contract/deprecated.json` the ones on their way out. `theya-theme` warns when your theme file uses a deprecated token and builds it with the replacement.
