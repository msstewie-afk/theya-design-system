---
'@theya/shadcn': patch
---

Components on filled status fills take the new per-status ink (#188): `text-on-<status>` / `icon-on-<status>` instead of `text-on-dark` / `icon-on-dark` (Button, Chip and filled Badge, BadgeIndicator, Tooltip tones, Timeline, Stepper, PasswordStrengthMeter, StatusTracker, shadcn `--destructive-foreground`). The tokens are white everywhere today, so nothing changes visually; a theme with light status fills (lime) can now set them dark.
