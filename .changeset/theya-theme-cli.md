---
'@theya/tokens': minor
---

`theya-theme`: a product builds its own theme outside Theya — `npx theya-theme ./theme/brand.json --out ./src/theme/brand.css` — from the same JSON as Theya's profiles, against the installed tokens, with the same contrast checks (it fails and writes nothing on a broken pair). `--name`, `--json` for the values as data. A font Theya does not ship is allowed; the app loads it. See PROFILES.md, "A theme outside Theya".
