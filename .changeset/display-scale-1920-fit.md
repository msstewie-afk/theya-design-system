---
'@theya/tokens': minor
---

Display scale past 1440 px: every --display-* value (sizes, line-heights, gutter, section padding, containers, layout-grid max) keeps growing in proportion up to 1920 px, so a large monitor shows the 1440 composition scaled up. New --display-*-fit twins (type and section padding) for one-screen sections: scaled by window height against 900 px, never below the phone value.
