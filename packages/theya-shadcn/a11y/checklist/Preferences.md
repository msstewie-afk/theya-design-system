# Preferences: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-preferences--default`)

### As rendered

- **Settings sections**, navigation
- (no name), list
- (no name), list item
- **Profile**, link
- **Security**, link
- **Notifications**, link
- **Danger zone**, link
- **Profile**, heading, level 2
- "Your name and contact email. The email is used for sign-in and account notices." — plain text (no role)
- "Full name" — plain text (no role)
- **Full name**, edit text
- **Clear input**, button
- "Email" — plain text (no role)
- **Email**, edit text
- **Save changes**, button
- **Security**, heading, level 2
- "Change your password and manage two-factor authentication." — plain text (no role)
- "Current password" — plain text (no role)
- **Current password**, edit text
- **Show password**, button
- "New password" — plain text (no role)
- **New password**, edit text
- "Use at least 8 characters." — plain text (no role)
- **Update password**, button
- "Two-factor authentication" — plain text (no role)
- "Open your authenticator app and enter the 6-digit code to confirm setup. We never store the code itself." — plain text (no role)
- "Enter the 6-digit code" — plain text (no role)
- **Enter the 6-digit code**, edit text
- **Verify code**, button, dimmed
- **Notifications**, heading, level 2
- "Choose which account events email you. Changes apply immediately." — plain text (no role)
- "Export failures" — plain text (no role)
- "Email me when an export fails or is cancelled." — plain text (no role)
- **Export failures**, switch, checked
- "License expiry" — plain text (no role)
- "Warn me 14 days before a print or web license expires." — plain text (no role)
- **License expiry**, switch, checked
- "Weekly summary" — plain text (no role)
- "A Monday digest of gallery views, downloads and storage use." — plain text (no role)
- **Weekly summary**, switch
- **Danger zone**, heading, level 2
- "Deleting your account removes every gallery, client portal and archive copy. This cannot be undone after the recovery window." — plain text (no role)
- "Delete account Permanently delete thea@aether.photo and all of its data." — plain text (no role)
- **Delete account**, button
- **Scroll to top**, button, dimmed
- **Scroll to bottom**, button

### Focus button "Delete account", press Enter

- **Delete your account?**, alert dialog
- **Delete your account?**, heading, level 2
- "This schedules thea@aether.photo for deletion - with all of its galleries, client portals and archive copies. It is recoverable for 30 days, then permanently deleted." — plain text (no role)
- "Type thea@aether.photo to confirm" — plain text (no role)
- **Type thea@aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete account**, button, dimmed
- **Close**, button

## No notifications section (`patterns-app-preferences--no-notifications`)

### As rendered

- **Settings sections**, navigation
- (no name), list
- (no name), list item
- **Profile**, link
- **Security**, link
- **Danger zone**, link
- **Profile**, heading, level 2
- "Your name and contact email. The email is used for sign-in and account notices." — plain text (no role)
- "Full name" — plain text (no role)
- **Full name**, edit text
- **Clear input**, button
- "Email" — plain text (no role)
- **Email**, edit text
- **Save changes**, button
- **Security**, heading, level 2
- "Change your password and manage two-factor authentication." — plain text (no role)
- "Current password" — plain text (no role)
- **Current password**, edit text
- **Show password**, button
- "New password" — plain text (no role)
- **New password**, edit text
- "Use at least 8 characters." — plain text (no role)
- **Update password**, button
- "Two-factor authentication" — plain text (no role)
- "Open your authenticator app and enter the 6-digit code to confirm setup. We never store the code itself." — plain text (no role)
- "Enter the 6-digit code" — plain text (no role)
- **Enter the 6-digit code**, edit text
- **Verify code**, button, dimmed
- **Danger zone**, heading, level 2
- "Deleting your account removes every gallery, client portal and archive copy. This cannot be undone after the recovery window." — plain text (no role)
- "Delete account Permanently delete thea@aether.photo and all of its data." — plain text (no role)
- **Delete account**, button
- **Scroll to top**, button, dimmed
- **Scroll to bottom**, button

### Focus button "Delete account", press Enter

- **Delete your account?**, alert dialog
- **Delete your account?**, heading, level 2
- "This schedules thea@aether.photo for deletion - with all of its galleries, client portals and archive copies. It is recoverable for 30 days, then permanently deleted." — plain text (no role)
- "Type thea@aether.photo to confirm" — plain text (no role)
- **Type thea@aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete account**, button, dimmed
- **Close**, button

## Test: interactions (`patterns-app-preferences--test-interactions`)

### As rendered

- **Settings sections**, navigation
- (no name), list
- (no name), list item
- **Profile**, link
- **Security**, link
- **Notifications**, link
- **Danger zone**, link
- **Profile**, heading, level 2
- "Your name and contact email. The email is used for sign-in and account notices." — plain text (no role)
- "Full name" — plain text (no role)
- **Full name**, edit text
- **Clear input**, button
- "Email" — plain text (no role)
- **Email**, edit text
- **Save changes**, button
- **Security**, heading, level 2
- "Change your password and manage two-factor authentication." — plain text (no role)
- "Current password" — plain text (no role)
- **Current password**, edit text
- **Show password**, button
- "New password" — plain text (no role)
- **New password**, edit text
- "Use at least 8 characters." — plain text (no role)
- **Update password**, button
- "Two-factor authentication" — plain text (no role)
- "On. Your recovery code was shown once when you turned it on." — plain text (no role)
- "Lost your recovery code? Generate a new one — the old code stops working." — plain text (no role)
- **Generate new code**, button
- **Notifications**, heading, level 2
- "Choose which account events email you. Changes apply immediately." — plain text (no role)
- "Export failures" — plain text (no role)
- "Email me when an export fails or is cancelled." — plain text (no role)
- **Export failures**, switch, checked
- "License expiry" — plain text (no role)
- "Warn me 14 days before a print or web license expires." — plain text (no role)
- **License expiry**, switch, checked
- "Weekly summary" — plain text (no role)
- "A Monday digest of gallery views, downloads and storage use." — plain text (no role)
- **Weekly summary**, switch, checked
- **Danger zone**, heading, level 2
- "Deleting your account removes every gallery, client portal and archive copy. This cannot be undone after the recovery window." — plain text (no role)
- "Delete account Permanently delete thea@aether.photo and all of its data." — plain text (no role)
- **Delete account**, button
- **Scroll to top**, button
- **Scroll to bottom**, button, dimmed

### Focus button "Generate new code", press Enter

- **Generate a new recovery code?**, alert dialog
- **Generate a new recovery code?**, heading, level 2
- "Your current recovery code will stop working immediately." — plain text (no role)
- **Cancel**, button
- **Generate new code**, button
- **Close**, button

### Focus button "Delete account", press Enter

- **Delete your account?**, alert dialog
- **Delete your account?**, heading, level 2
- "This schedules thea@aether.photo for deletion - with all of its galleries, client portals and archive copies. It is recoverable for 30 days, then permanently deleted." — plain text (no role)
- "Type thea@aether.photo to confirm" — plain text (no role)
- **Type thea@aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete account**, button, dimmed
- **Close**, button

## Two on one page (`patterns-app-preferences--two-on-one-page`)

### As rendered

- **Settings sections**, navigation
- (no name), list
- (no name), list item
- **Profile**, link
- **Security**, link
- **Notifications**, link
- **Danger zone**, link
- **Profile**, heading, level 2
- "Your name and contact email. The email is used for sign-in and account notices." — plain text (no role)
- "Full name" — plain text (no role)
- **Full name**, edit text
- **Clear input**, button
- "Email" — plain text (no role)
- **Email**, edit text
- **Save changes**, button
- **Security**, heading, level 2
- "Change your password and manage two-factor authentication." — plain text (no role)
- "Current password" — plain text (no role)
- **Current password**, edit text
- **Show password**, button
- "New password" — plain text (no role)
- **New password**, edit text
- "Use at least 8 characters." — plain text (no role)
- **Update password**, button
- "Two-factor authentication" — plain text (no role)
- "Open your authenticator app and enter the 6-digit code to confirm setup. We never store the code itself." — plain text (no role)
- "Enter the 6-digit code" — plain text (no role)
- **Enter the 6-digit code**, edit text
- **Verify code**, button, dimmed
- **Notifications**, heading, level 2
- "Choose which account events email you. Changes apply immediately." — plain text (no role)
- "Export failures" — plain text (no role)
- "Email me when an export fails or is cancelled." — plain text (no role)
- **Export failures**, switch, checked
- "License expiry" — plain text (no role)
- "Warn me 14 days before a print or web license expires." — plain text (no role)
- **License expiry**, switch, checked
- "Weekly summary" — plain text (no role)
- "A Monday digest of gallery views, downloads and storage use." — plain text (no role)
- **Weekly summary**, switch
- **Danger zone**, heading, level 2
- "Deleting your account removes every gallery, client portal and archive copy. This cannot be undone after the recovery window." — plain text (no role)
- "Delete account Permanently delete thea@aether.photo and all of its data." — plain text (no role)
- **Delete account**, button
- **Scroll to top**, button, dimmed
- **Scroll to bottom**, button
- **Team settings sections**, navigation
- "Delete account Permanently delete team@aether.photo and all of its data." — plain text (no role)

### Focus button "Delete account", press Enter

- **Delete your account?**, alert dialog
- **Delete your account?**, heading, level 2
- "This schedules thea@aether.photo for deletion - with all of its galleries, client portals and archive copies. It is recoverable for 30 days, then permanently deleted." — plain text (no role)
- "Type thea@aether.photo to confirm" — plain text (no role)
- **Type thea@aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete account**, button, dimmed
- **Close**, button

### Focus button "Delete account", press Enter

- **Delete your account?**, alert dialog
- **Delete your account?**, heading, level 2
- "This schedules team@aether.photo for deletion - with all of its galleries, client portals and archive copies. It is recoverable for 30 days, then permanently deleted." — plain text (no role)
- "Type team@aether.photo to confirm" — plain text (no role)
- **Type team@aether.photo to confirm**, edit text
- **Cancel**, button
- **Delete account**, button, dimmed
- **Close**, button
