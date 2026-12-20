---
'@theya/shadcn': patch
---

Components on filled status fills take the new per-status ink (#188): `text-on-<status>` / `icon-on-<status>` instead of `text-on-dark` / `icon-on-dark` (Button, Chip and filled Badge, BadgeIndicator, Tooltip tones, Timeline, Stepper, PasswordStrengthMeter, StatusTracker, shadcn `--destructive-foreground`). The tokens are white everywhere today, so nothing changes visually; a theme with light status fills (lime) can now set them dark.

`text-on-warning` / `icon-on-warning` are dark ink in light theme (Maria, 20.12): the amber fill always took dark text; Button, Chip/Badge, BadgeIndicator and Timeline warning now read it from the token.
