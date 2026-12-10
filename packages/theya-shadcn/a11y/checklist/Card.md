# Card: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Action Kinds (`layout-card--action-kinds`)

### As rendered

- **Exports**, link
- "Exports for Golden hour" — plain text (no role)
- **New export**, button
- "Resize, watermark and compare exports." — plain text (no role)
- **Show only galleries waiting for the client**, button
- "Waiting for the client 4 galleries need a pick. Narrow the list to galleries the client hasn’t picked from yet." — plain text (no role)
- **Open Aether**, link
- "Aether Opens the public portfolio in a new tab." — plain text (no role)

## Compact (`layout-card--compact`)

### As rendered

- "Tasks" — plain text (no role)
- **Favourite**, image
- "My docs Last viewed by you today at 10:09 AM" — plain text (no role)

## Content Only (`layout-card--content-only`)

### As rendered

- "Active galleries" — plain text (no role)
- "24" — plain text (no role)

## Default (`layout-card--default`)

### As rendered

- "Gallery details Client portal and studio for this gallery." — plain text (no role)
- "selene-weddings.aether.photo" — plain text (no role)
- "Selene Weddings48 photos" — plain text (no role)
- **Save changes**, button
- **Cancel**, button

## Disabled (`layout-card--disabled`)

### As rendered

- "Legacy plan No longer available for new galleries. Legacy plan Selection is disabled along with the rest of the card." — plain text (no role)

## Divider Edge Cases (`layout-card--divider-edge-cases`)

### As rendered

- "Header only No rule underneath — nothing follows it. Header, then footer" — plain text (no role)
- **Confirm**, button
- **Footer only**, button

## Effects (`layout-card--effects`)

### As rendered

- **Tilt example**, link
- "Tilt Turns up to 10° toward the cursor, lit where the cursor is." — plain text (no role)
- **Spotlight example**, link
- "Spotlight A primary glow follows the cursor across the surface." — plain text (no role)
- **Lift example**, link
- "Lift Rises 6px with a larger shadow, on the spring curve." — plain text (no role)

## Filled (`layout-card--filled`)

### As rendered

- **Open documentation in a new tab**, button
- "Documentation Explore comprehensive guides, tutorials, FAQs, and best practices for working with Aether." — plain text (no role)
- **Get started**, button
- "Upgrade to Pro Unlimited galleries, client portals and a nightly archive." — plain text (no role)
- **Upgrade**, button
- **Compare plans**, button
- **Later**, button

## Form Section (`layout-card--form-section`)

### As rendered

- "Client portal The address clients use to see their photos. Portal address" — plain text (no role)
- **Portal address**, edit text
- **Save changes**, button

## Grid (`layout-card--grid`)

### As rendered

- "Active galleries" — plain text (no role)
- "24" — plain text (no role)
- "Photos delivered" — plain text (no role)
- "4,500" — plain text (no role)
- "Needs attention" — plain text (no role)
- "3" — plain text (no role)
- "Licenses expiring" — plain text (no role)
- "1" — plain text (no role)

## Header Divider Override (`layout-card--header-divider-override`)

### As rendered

- **Studio**, link
- "Studio Cameras 8 / 12 Storage 210 / 384 GB Quiet header Plain card — the default would keep this header's rule since it isn't the only child, but `divider=` forces it off anyway." — plain text (no role)

## Interactive Card (`layout-card--interactive-card`)

### As rendered

- **Blue hour**, link
- "Blue hour ProHelios Studio" — plain text (no role)
- **Actions for Blue hour**, button
- **Golden hour**, link
- "Golden hour ProSelene Weddings Shared 312 downloads today." — plain text (no role)
- **First light**, link
- "First light FreeEos Portraits Paused, payment failed." — plain text (no role)
- **Resolve billing**, button

### Focus button "Actions for Blue hour", press Enter

- **Actions for Blue hour**, menu
- **Share**, menu item
- **Delete**, menu item

## Interactive Card With Card Link (`layout-card--interactive-card-with-card-link`)

### As rendered

- **Moonrise over Othrys**, button
- "Navigation is handled with router state." — plain text (no role)
- **Actions for Moonrise over Othrys**, button
- "The stretched CardLink makes the entire card clickable without a URL." — plain text (no role)
- "Activate the card to open the gallery." — plain text (no role)

### Focus button "Actions for Moonrise over Othrys", press Enter

- "Activate the card to open the gallery." — plain text (no role)
- **Actions for Moonrise over Othrys**, menu
- **Share**, menu item

## On a page surface (`layout-card--on-page-surface`)

### As rendered

- **Soups**, tab, selected
- **Mains**, tab
- **Sides**, tab
- **Soups**, tabpanel

## Playground (`layout-card--playground`)

### As rendered

- "Card title Short supporting description" — plain text (no role)
- **Favourite Card title**, button
- "Card content goes here." — plain text (no role)
- **Action**, button

## Resource row (`layout-card--resource-row`)

### As rendered

- "Lumen Retouch" — plain text (no role)
- **https://lumen.example/retouch**, link
- **Bookmark Lumen Retouch**, button
- **Lumen Retouch enabled**, switch, checked
- **Re-export**, button
- **Media library**, button
- **Reviews**, button
- **Schedule**, button
- **Access**, button
- **Analytics**, button
- "+27 new reviews this week" — plain text (no role)
- **Delete Lumen Retouch**, button

## Selectable (`layout-card--selectable`)

### As rendered

- "Multi-choice (checkbox)" — plain text (no role)
- **Select standard plan**, checkbox
- "standard Up to 5 galleries, nightly archive." — plain text (no role)
- **Select pro plan**, checkbox, checked
- "pro Up to 5 galleries, nightly archive." — plain text (no role)
- **Select enterprise plan**, checkbox
- "enterprise Up to 5 galleries, nightly archive." — plain text (no role)
- "Single choice (radio) — caller coordinates `selected` across the group." — plain text (no role)
- (no name), radio group
- **Select standard plan**, radio button
- **Select pro plan**, radio button, checked
- **Select enterprise plan**, radio button

## Selectable with media (`layout-card--selectable-with-media`)

### As rendered

- **Select Aether Galleries**, checkbox, checked
- "Aether Galleries Client galleries $19/mo" — plain text (no role)
- **Select Aether Prints**, checkbox
- "Aether Prints Print lab orders $4/mo" — plain text (no role)

## Sizes (`layout-card--sizes`)

### As rendered

- "Size sm Padding and title scale together. Size md Padding and title scale together. Size lg Padding and title scale together." — plain text (no role)

## Title Only With Action (`layout-card--title-only-with-action`)

### As rendered

- "Watermarks" — plain text (no role)
- **Actions for Watermarks**, button
- "Export presets" — plain text (no role)
- **Manage**, button
- "Client portals and custom addresses" — plain text (no role)
- **Add portal**, button

## Tone (`layout-card--tone`)

### As rendered

- **Downloads**, link
- "Downloads Nominal" — plain text (no role)
- **More actions for Downloads**, button
- **Maintenance scheduled**, link
- "Maintenance scheduled Sat 02:00 UTC" — plain text (no role)
- **More actions for Maintenance scheduled**, button
- **Archive completed**, link
- "Archive completed All galleries" — plain text (no role)
- **More actions for Archive completed**, button
- **Quota nearing limit**, link
- "Quota nearing limit 92% used" — plain text (no role)
- **More actions for Quota nearing limit**, button
- **Client portal offline**, link
- "Client portal offline selene-weddings.aether.photo" — plain text (no role)
- **More actions for Client portal offline**, button

## With Avatar (`layout-card--with-avatar`)

### As rendered

- **Dawn Ellery**, image
- "Dawn Ellery" — plain text (no role)
- "Retouches every portrait before it reaches the client gallery." — plain text (no role)

## With Header Action (`layout-card--with-header-action`)

### As rendered

- "Licenses Print and web rights for delivered photos." — plain text (no role)
- **Issue license**, button
- "Golden hour · print Valid87 days" — plain text (no role)

## With Media (`layout-card--with-media`)

### As rendered

- "Lumen Retouch AI retouching for portraits and products. $54.99 per month" — plain text (no role)
