---
'@theya/shadcn': patch
'@theya/tokens': minor
---

Accessibility fixes from agent 3's #233. Combobox: leaving the field without typing shows the chosen value again (#218); the keyboard-active selected row gets a start bar (#6); a cut chip label opens in full on hover and focus. Sidebar: the collapsed large rail marks the current item with a start bar again (#195). Tokens: the dark warning focus ring is back to its stronger yellow (#100); text-on-secondary and icon-on-secondary are dark ink on the light secondary fill in light theme (#193). Filled secondary Button and BadgeIndicator keep white ink through `--button-secondary-ink`. Product profiles no longer leak a light-only value into dark.
