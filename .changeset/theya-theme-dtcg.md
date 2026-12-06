---
'@theya/tokens': minor
---

`theya-theme --dtcg <dir>`: a product theme as design tokens on top of Theya's — W3C DTCG 2025.10 (`dir/dtcg`) and Tokens Studio / Style Dictionary 4 string values (`dir/tokens-studio`), with a manifest of the Theya sets to load underneath. A theme's own `vars` become `<theme>.<name>` colors in `brand-<theme>-own-light` / `-dark` sets; Theya's own themes export them too (ash).
