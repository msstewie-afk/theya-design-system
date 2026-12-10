---
'@theya/shadcn': patch
---

ProductCollage hides its cards from the keyboard and screen readers on React 18 too: `inert` goes through the shared `inertProps` helper, which React 18 renders as an attribute (a bare boolean was dropped there, and broke the React 18 type check).
