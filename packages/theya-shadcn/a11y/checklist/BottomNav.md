# BottomNav: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`navigation-bottomnav--default`)

### As rendered

- "Screen content" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Home**, button
- **Search**, button
- **Inbox , 3 new**, button
- **Profile**, button

## Five Items (`navigation-bottomnav--five-items`)

### As rendered

- "Screen content" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Home**, button
- **Meal plan**, button
- **Search**, button
- **Messages , 128 new**, button
- **Profile**, button

## Links (`navigation-bottomnav--links`)

### As rendered

- "Screen content" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Home**, link
- **Plan**, link
- **Alerts , new**, link

## Right To Left (`navigation-bottomnav--right-to-left`)

### As rendered

- "Screen content" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Home**, button
- **Search**, button
- **Inbox , 3 new**, button
- **Profile**, button

## Test: interactions (`navigation-bottomnav--test-interactions`)

### As rendered

- "Screen content" — plain text (no role)
- **Main**, navigation
- (no name), list
- (no name), list item
- **Home**, button
- **Search**, button
- **Inbox , 3 new**, button
- **Profile**, button
