---
"@theya/shadcn": minor
---

New `ErrorSummary` (`@theya-ds/shadcn/ui/error-summary`): after a failed submit, every problem at the top of the page as a link to its field, taking focus — from one error on (GOV.UK pattern). Props: `errors` ({ id, message }[]), `title` (default counts the fields, singular for one; localised), `headingLevel` (2–6), `focusKey` (focus again on each failed submit). A focusable region named by its title and described by its list, not a live region, so it is read once. Links focus their field; for a radio group pass the first radio's id.

`EntityForm` now renders its summary with `ErrorSummary` (same two-error threshold; the summary is no longer `role="alert"`, so focus reads it once instead of twice).
