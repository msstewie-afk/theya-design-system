# AccountMenu: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Compact (`patterns-account-accountmenu--compact`)

### As rendered

- (nothing announced)

### Focus button "Account: Thea Marlow", press Enter

- "TM" — plain text (no role)
- "Thea Marlow" — plain text (no role)
- "thea@aether.photo" — plain text (no role)
- (no name), separator
- **Account overview**, menu item
- (no name), image — **no name: check**
- "Account overview" — plain text (no role)
- **Profile**, menu item
- "Profile" — plain text (no role)
- **Billing**, menu item
- "Billing" — plain text (no role)
- **Security**, menu item
- "Security" — plain text (no role)
- **Notifications**, menu item
- "Notifications" — plain text (no role)
- **Help and support**, menu item
- "Help and support" — plain text (no role)
- **Sign out**, menu item

## Default (`patterns-account-accountmenu--default`)

### As rendered

- (nothing announced)

### Focus button "Account: Thea Marlow, Helios Studio, 1 i", press Enter

- "TM" — plain text (no role)
- "Thea Marlow" — plain text (no role)
- "thea@aether.photo" — plain text (no role)
- (no name), separator
- "Workspace" — plain text (no role)
- **Workspace**, group
- **Helios Studio Owner**, menu item radio, checked
- **Selene Weddings Admin**, menu item radio
- **Personal Owner**, menu item radio
- **Account overview**, menu item
- (no name), image — **no name: check**
- "Account overview" — plain text (no role)
- **Profile**, menu item
- "Profile" — plain text (no role)
- **Billing 1 item needs attention**, menu item
- "Billing 1 item needs attention" — plain text (no role)
- **Security**, menu item
- "Security" — plain text (no role)
- **Notifications**, menu item
- "Notifications" — plain text (no role)
- "Theme" — plain text (no role)
- **Theme**, group
- **Light**, menu item radio
- **Dark**, menu item radio
- **Same as system**, menu item radio, checked
- **Help and support**, menu item
- "Help and support" — plain text (no role)
- **Sign out**, menu item

## Test: interactions (`patterns-account-accountmenu--test-interactions`)

### As rendered

- (nothing announced)

### Focus button "Account: Thea Marlow, Selene Weddings, 1", press Enter

- "TM" — plain text (no role)
- "Thea Marlow" — plain text (no role)
- "thea@aether.photo" — plain text (no role)
- (no name), separator
- "Workspace" — plain text (no role)
- **Workspace**, group
- **Helios Studio Owner**, menu item radio
- **Selene Weddings Admin**, menu item radio, checked
- **Personal Owner**, menu item radio
- **Account overview**, menu item
- (no name), image — **no name: check**
- "Account overview" — plain text (no role)
- **Profile**, menu item
- "Profile" — plain text (no role)
- **Billing 1 item needs attention**, menu item
- "Billing 1 item needs attention" — plain text (no role)
- **Security**, menu item
- "Security" — plain text (no role)
- **Notifications**, menu item
- "Notifications" — plain text (no role)
- "Theme" — plain text (no role)
- **Theme**, group
- **Light**, menu item radio
- **Dark**, menu item radio
- **Same as system**, menu item radio, checked
- **Help and support**, menu item
- "Help and support" — plain text (no role)
- **Sign out**, menu item
