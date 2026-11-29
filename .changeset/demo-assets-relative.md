---
'@theya/shadcn': patch
---

Catalog demo data (`blocks/catalog/demo-data`) points its example pictures at `asset-examples/…` instead of `/asset-examples/…`, so they load when Storybook is served from a sub-path (GitHub Pages, `/theya-design-system/`). The pictures themselves are not shipped in the package; apps that use the demo data serve their own.
