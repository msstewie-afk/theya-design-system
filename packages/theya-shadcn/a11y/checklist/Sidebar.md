# Sidebar: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-sidebar--default`)

### As rendered

- (no name), complementary
- "Aether" — plain text (no role)
- **Collapse sidebar**, button, expanded
- **Main**, navigation
- "Manage" — plain text (no role)
- **Dashboard**, button
- **Galleries 128**, button
- **Licenses 3**, button
- **Credentials !**, button
- **More actions for Credentials**, button
- "Clients" — plain text (no role)
- **Add client**, button
- **Rhea Okafor**, button
- **More actions for Rhea Okafor**, button
- **Settings**, button
- **Support**, button
- "Main content area." — plain text (no role)

## Inverse (`navigation-sidebar--inverse`)

### As rendered

- (no name), complementary
- "Aether" — plain text (no role)
- **Collapse sidebar**, button, expanded
- **Main**, navigation
- "Manage" — plain text (no role)
- **Dashboard**, button
- **Galleries 128**, button
- **Licenses 3**, button
- **Credentials !**, button
- **More actions for Credentials**, button
- "Clients" — plain text (no role)
- **Add client**, button
- **Rhea Okafor**, button
- **More actions for Rhea Okafor**, button
- **Settings**, button
- **Support**, button
- "Main content area." — plain text (no role)

## Test: interactions (`navigation-sidebar--test-interactions`)

### As rendered

- (no name), complementary
- "Aether" — plain text (no role)
- **Collapse sidebar**, button, expanded
- **Main**, navigation
- "Manage" — plain text (no role)
- **Dashboard**, button
- **Galleries 128**, button
- **Licenses 3**, button
- **Credentials !**, button
- **More actions for Credentials**, button
- "Clients" — plain text (no role)
- **Add client**, button
- **Rhea Okafor**, button
- **More actions for Rhea Okafor**, button
- **Settings**, button
- **Support**, button
- "Main content area." — plain text (no role)

## With account (`navigation-sidebar--with-account`)

### As rendered

- (no name), complementary
- "Aether" — plain text (no role)
- **Collapse sidebar**, button, expanded
- **Main**, navigation
- "Manage" — plain text (no role)
- **Dashboard**, button
- **Galleries 128**, button
- **Settings**, button
- **Support**, button
- **MS Maria Smith Design system specialist**, button
- "Main content area." — plain text (no role)

### Focus button "MSMaria SmithDesign system specialist", press Enter

- **MS Maria Smith Design system specialist**, menu
- **Switch workspace**, menu item
- **Account settings**, menu item
- (no name), separator
- **Sign out**, menu item
