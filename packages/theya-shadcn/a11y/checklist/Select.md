# Select: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Disabled (`selection-select--disabled`)

### As rendered

- "Disabled select" — plain text (no role)
- **Disabled select**, combo box, dimmed, collapsed

## Invalid (`selection-select--invalid`)

### As rendered

- "Plan" — plain text (no role)
- **Plan**, combo box, invalid, collapsed
- **Choose a plan to continue.**, announced at once

### Focus combobox "Plan", press ArrowDown

- **Plan**, list box
- **Free**, option
- **Starter**, option
- **Pro**, option
- **Business**, option
- **Scale**, option
- **Enterprise**, option

### Type "zqxjv"

- "Plan" — plain text (no role)
- **Plan**, combo box, invalid, collapsed
- **Choose a plan to continue.**, announced at once

## Invalid, open (`selection-select--invalid-open`)

### As rendered

- **Plan**, list box
- **Free**, option
- **Starter**, option
- **Pro**, option
- **Business**, option
- **Scale**, option
- **Enterprise**, option

## Long options (`selection-select--long-options`)

### As rendered

- "Export folder" — plain text (no role)
- **Export folder**, combo box, collapsed

### Focus combobox "Export folder", press ArrowDown

- **Export folder**, list box
- **helios/golden-hour/exports/GOLDEN_0907_full-res_adobe-rgb.tif**, option
- **selene-weddings/blue-hour/exports/web_2048px_srgb_watermarked**, option
- **eos-portraits/first-light/exports/DAWN_0412_print-ready_8x10.jpg**, option
- **othrys/moonrise-over-othrys/exports/originals_raw_unprocessed**, option
- **l4/wide-shining/exports/L4_moonrise_full-res_prophoto-rgb.tif**, option
- **phoebe-lab/isthmian-five/exports/contact-sheets_proofing_low-res**, option

### Type "zqxjv"

- "Export folder" — plain text (no role)
- **Export folder**, combo box, collapsed

## Playground (`selection-select--playground`)

### As rendered

- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed

### Focus combobox "Studio", press ArrowDown

- **Studio**, list box
- **Studios**, group
- "Studios" — plain text (no role)
- **Helios Studio**, option, selected
- **Selene Weddings**, option
- **Eos Portraits**, option
- **Print lab**, group
- "Print lab" — plain text (no role)
- **Phoebe Light Lab**, option
- **On location**, group
- "On location" — plain text (no role)
- **Othrys Lodge**, option
- **Studio L4**, option

### Type "zqxjv"

- "Studio" — plain text (no role)
- **Studio**, combo box, collapsed

## Sizes (`selection-select--sizes`)

### As rendered

- "Medium select" — plain text (no role)
- **Medium select**, combo box, collapsed
- "Small select" — plain text (no role)
- **Small select**, combo box, collapsed

### Focus combobox "Medium select", press ArrowDown

- **Medium select**, list box
- **Option A**, option
- **Option B**, option
- **Option C**, option
- **Option D**, option
- **Option E**, option
- **Option F**, option

### Type "zqxjv"

- "Medium select" — plain text (no role)
- **Medium select**, combo box, collapsed
- "Small select" — plain text (no role)
- **Small select**, combo box, collapsed

### Focus combobox "Small select", press ArrowDown

- **Small select**, list box
- **Option A**, option
- **Option B**, option
- **Option C**, option
- **Option D**, option
- **Option E**, option
- **Option F**, option

### Type "zqxjv"

- "Medium select" — plain text (no role)
- **Medium select**, combo box, collapsed
- "Small select" — plain text (no role)
- **Small select**, combo box, collapsed

## With badge (`selection-select--with-badge`)

### As rendered

- "Assignee" — plain text (no role)
- **Assignee**, combo box, collapsed

### Focus combobox "Assignee", press ArrowDown

- **Assignee**, list box
- **Photographers 12**, option, selected
- **Retouchers 3**, option
- **Client managers New**, option
- **Print lab 7**, option
- **Archivists 2**, option
- **Support 5**, option

### Type "zqxjv"

- "Assignee" — plain text (no role)
- **Assignee**, combo box, collapsed

## With description (`selection-select--with-description`)

### As rendered

- "Plan" — plain text (no role)
- **Plan**, combo box, collapsed

### Focus combobox "Plan", press ArrowDown

- **Plan**, list box
- **Free One photographer, 3 client galleries**, option, selected
- **Pro Unlimited galleries and client portals**, option
- **Business 384 GB of storage and a nightly archive**, option
- **Enterprise Custom limits, SSO, dedicated support**, option

### Type "zqxjv"

- "Plan" — plain text (no role)
- **Plan**, combo box, collapsed

## With groups (`selection-select--with-groups`)

### As rendered

- "Fruit" — plain text (no role)
- **Fruit**, combo box, collapsed

### Focus combobox "Fruit", press ArrowDown

- **Fruit**, list box
- **Fruits**, group
- "Fruits" — plain text (no role)
- **Apple**, option
- **Banana**, option
- **Mango**, option
- **Vegetables**, group
- "Vegetables" — plain text (no role)
- **Carrot**, option, selected
- **Potato**, option
- **Spinach**, option

### Type "zqxjv"

- "Fruit" — plain text (no role)
- **Fruit**, combo box, collapsed

## With icons (`selection-select--with-icons`)

### As rendered

- "Section" — plain text (no role)
- **Section**, combo box, collapsed

### Focus combobox "Section", press ArrowDown

- **Section**, list box
- **Galleries**, option, selected
- **Prints**, option
- **Client portals**, option
- **Archive**, option
- **Insights**, option
- **Licenses**, option

### Type "zqxjv"

- "Section" — plain text (no role)
- **Section**, combo box, collapsed

## With media icons (`selection-select--with-media-icons`)

### As rendered

- "Export preset" — plain text (no role)
- **Export preset**, combo box, collapsed

### Focus combobox "Export preset", press ArrowDown

- **Export preset**, list box
- **Web JPEG**, option, selected
- **Full-size TIFF**, option
- **Print-ready TIFF**, option
- **Social square**, option
- **Watermarked proofs**, option
- **Original RAW**, option

### Type "zqxjv"

- "Export preset" — plain text (no role)
- **Export preset**, combo box, collapsed

## With status (`selection-select--with-status`)

### As rendered

- "Export" — plain text (no role)
- **Export**, combo box, collapsed

### Focus combobox "Export", press ArrowDown

- **Export**, list box
- **Golden hour — ready**, option, selected
- **Blue hour — processing**, option
- **First light — failed**, option
- **Wide-shining — ready**, option
- **Isthmian Five — ready**, option
- **Moonrise over Othrys — processing**, option

### Type "zqxjv"

- "Export" — plain text (no role)
- **Export**, combo box, collapsed
