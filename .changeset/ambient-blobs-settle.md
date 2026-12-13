---
'@theya/shadcn': minor
---

AmbientBlobs: by default the blobs drift for 4.8 s after load and settle, so a page needs no pause (WCAG 2.2.2). The endless drift is the new `loop` prop, to use only with a visible pause wired to `paused`. Stories check that pausing stops the animation itself (animation-play-state), not only the attribute.
