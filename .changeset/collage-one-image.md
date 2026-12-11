---
'@theya/shadcn': patch
---

ProductCollage reads as one image: the collage is `role="img"` named by the new `label` prop (default: the locale's "Product screenshot"; `label={false}` hides a decorative collage), and the cards inside are inert — Tab no longer stops on their buttons and a screen reader no longer reads them one by one (WCAG 1.3.1; Maria, 01.12, option A).
