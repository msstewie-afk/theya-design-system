# Tabs: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Chips (`navigation-tabs--chips`)

### As rendered

- **Gallery sections**, tab list
- **Overview**, tab, selected
- **Client picks**, tab
- **Security**, tab
- **Overview**, tabpanel

## Chips fill (`navigation-tabs--chips-fill`)

### As rendered

- **Report period, phone card**, tab list
- **Weekly**, tab, selected
- **Quarterly**, tab
- **Last 12 months**, tab
- **Weekly**, tabpanel
- **Report period, wide card**, tab list

## Chips overflow (`navigation-tabs--chips-overflow`)

### As rendered

- **Recipe categories**, tab list
- **Breakfast**, tab, selected
- **Soups**, tab
- **Mains**, tab
- **Sides**, tab
- **Snacks**, tab
- **Desserts**, tab
- **Drinks**, tab
- **Breakfast**, tabpanel
- **Recipe categories, tinted track**, tab list
- **Recipe categories, last one selected**, tab list
- **Breakfast**, tab
- **Drinks**, tab, selected
- **Drinks**, tabpanel

## Closable (`navigation-tabs--closable`)

### As rendered

- (no name), tab list
- **Draft 3**, tab, selected
- **Draft 3**, tabpanel

## Default (`navigation-tabs--default`)

### As rendered

- (no name), tab list
- **Overview**, tab, selected
- **Client picks**, tab
- **Security**, tab
- **Overview**, tabpanel

## Disabled (`navigation-tabs--disabled`)

### As rendered

- (no name), tab list
- **Overview**, tab, selected
- **Client picks**, tab, dimmed
- **Overview**, tabpanel

## Icon only (`navigation-tabs--icon-only`)

### As rendered

- **Gallery sections**, tab list
- **Overview**, tab, selected
- **Licenses**, tab
- **Access**, tab
- **Overview**, tabpanel

## Test: interactions (`navigation-tabs--test-interactions`)

### As rendered

- (no name), tab list
- **Overview**, tab, selected
- **Client picks**, tab
- **Security**, tab
- **Overview**, tabpanel

## Test: pointer focus (`navigation-tabs--test-pointer-focus`)

### As rendered

- **Gallery sections**, tab list
- **Overview**, tab
- **Client picks**, tab
- **Security**, tab, selected
- **Security**, tabpanel

## With badge (`navigation-tabs--with-badge`)

### As rendered

- (no name), tab list
- **Logs 128**, tab, selected
- **Alerts 3 firing**, tab
- **Logs 128**, tabpanel

## With icons (`navigation-tabs--with-icons`)

### As rendered

- (no name), tab list
- **Overview**, tab, selected
- **Licenses**, tab
- **Access**, tab
- **Overview**, tabpanel
