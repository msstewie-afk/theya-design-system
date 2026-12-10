# OrderHistory: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-account-orderhistory--default`)

### As rendered

- **Orders**, region
- **Orders**, heading, level 2
- **Search orders**, search text field
- "Status" — plain text (no role)
- **Status**, combo box, collapsed
- "7 orders" — plain text (no role)
- (no name), list
- (no name), list item
- "Archive import + 1 more" — plain text (no role)
- "TH-24817 · 1 Oct 2026" — plain text (no role)
- "$15.00" — plain text (no role)
- "In progress" — plain text (no role)
- **Details for order TH-24817**, button
- "Business plan" — plain text (no role)
- "TH-23990 · 12 Sep 2026" — plain text (no role)
- "$588.00" — plain text (no role)
- "Completed" — plain text (no role)
- **Details for order TH-23990**, button
- "Fine-art print, 40 × 60 cm + 1 more" — plain text (no role)
- "TH-23412 · 20 Aug 2026" — plain text (no role)
- "$104.00" — plain text (no role)
- **Details for order TH-23412**, button
- "Client proofing add-on" — plain text (no role)
- "TH-23001 · 30 Jul 2026" — plain text (no role)
- "$10.00" — plain text (no role)
- "Payment failed" — plain text (no role)
- **Details for order TH-23001**, button
- "Lens rental: 85 mm f/1.4 + 2 more" — plain text (no role)
- "TH-22768 · 2 Jul 2026" — plain text (no role)
- "$93.00" — plain text (no role)
- "Refunded" — plain text (no role)
- **Details for order TH-22768**, button
- "Showing 5 of 7" — plain text (no role)
- **Show 2 more**, button

### Focus combobox "Status", press ArrowDown

- **Orders**, region
- "7 orders" — plain text (no role)
- "Showing 5 of 7" — plain text (no role)
- **Status**, list box
- **All statuses**, option, selected
- **Completed**, option
- **In progress**, option
- **Payment failed**, option
- **Refunded**, option
- **Cancelled**, option

### Type "zqxjv"

- **Orders**, region
- **Orders**, heading, level 2
- **Search orders**, search text field
- "Status" — plain text (no role)
- **Status**, combo box, collapsed
- "7 orders" — plain text (no role)
- (no name), list
- (no name), list item
- "Archive import + 1 more" — plain text (no role)
- "TH-24817 · 1 Oct 2026" — plain text (no role)
- "$15.00" — plain text (no role)
- "In progress" — plain text (no role)
- **Details for order TH-24817**, button
- "Business plan" — plain text (no role)
- "TH-23990 · 12 Sep 2026" — plain text (no role)
- "$588.00" — plain text (no role)
- "Completed" — plain text (no role)
- **Details for order TH-23990**, button
- "Fine-art print, 40 × 60 cm + 1 more" — plain text (no role)
- "TH-23412 · 20 Aug 2026" — plain text (no role)
- "$104.00" — plain text (no role)
- **Details for order TH-23412**, button
- "Client proofing add-on" — plain text (no role)
- "TH-23001 · 30 Jul 2026" — plain text (no role)
- "$10.00" — plain text (no role)
- "Payment failed" — plain text (no role)
- **Details for order TH-23001**, button
- "Lens rental: 85 mm f/1.4 + 2 more" — plain text (no role)
- "TH-22768 · 2 Jul 2026" — plain text (no role)
- "$93.00" — plain text (no role)
- "Refunded" — plain text (no role)
- **Details for order TH-22768**, button
- "Showing 5 of 7" — plain text (no role)
- **Show 2 more**, button

## Test: interactions (`patterns-account-orderhistory--test-interactions`)

### As rendered

- **Orders**, region
- **Orders**, heading, level 2
- **Search orders**, search text field
- "Status" — plain text (no role)
- **Status**, combo box, collapsed
- "7 orders" — plain text (no role)
- (no name), list
- (no name), list item
- "Archive import + 1 more" — plain text (no role)
- "TH-24817 · 1 Oct 2026" — plain text (no role)
- "$15.00" — plain text (no role)
- "In progress" — plain text (no role)
- **Details for order TH-24817**, button
- "Business plan" — plain text (no role)
- "TH-23990 · 12 Sep 2026" — plain text (no role)
- "$588.00" — plain text (no role)
- "Completed" — plain text (no role)
- **Details for order TH-23990**, button, expanded
- "Business plan Yearly, 12 Sep 2026 – 11 Sep 2027" — plain text (no role)
- "Total" — plain text (no role)
- "Paid with" — plain text (no role)
- "Visa ending 4242" — plain text (no role)
- **Invoice (PDF) for order TH-23990**, link
- **Buy again order TH-23990**, button
- "Fine-art print, 40 × 60 cm + 1 more" — plain text (no role)
- "TH-23412 · 20 Aug 2026" — plain text (no role)
- "$104.00" — plain text (no role)
- **Details for order TH-23412**, button
- "Client proofing add-on" — plain text (no role)
- "TH-23001 · 30 Jul 2026" — plain text (no role)
- "$10.00" — plain text (no role)
- "Payment failed" — plain text (no role)
- **Details for order TH-23001**, button
- "Lens rental: 85 mm f/1.4 + 2 more" — plain text (no role)
- "TH-22768 · 2 Jul 2026" — plain text (no role)
- "$93.00" — plain text (no role)
- "Refunded" — plain text (no role)
- **Details for order TH-22768**, button
- "Photo book, 30 × 30 cm" — plain text (no role)
- "TH-22011 · 14 May 2026" — plain text (no role)
- "$64.00" — plain text (no role)
- **Details for order TH-22011**, button
- "Preset pack: Golden hour" — plain text (no role)
- "TH-21540 · 3 Apr 2026" — plain text (no role)
- "$5.00" — plain text (no role)
- "Cancelled" — plain text (no role)
- **Details for order TH-21540**, button

### Focus combobox "Status", press ArrowDown

- **Orders**, region
- "7 orders" — plain text (no role)
- **Status**, list box
- **All statuses**, option, selected
- **Completed**, option
- **In progress**, option
- **Payment failed**, option
- **Refunded**, option
- **Cancelled**, option

### Type "zqxjv"

- **Orders**, region
- **Orders**, heading, level 2
- **Search orders**, search text field
- "Status" — plain text (no role)
- **Status**, combo box, collapsed
- "7 orders" — plain text (no role)
- (no name), list
- (no name), list item
- "Archive import + 1 more" — plain text (no role)
- "TH-24817 · 1 Oct 2026" — plain text (no role)
- "$15.00" — plain text (no role)
- "In progress" — plain text (no role)
- **Details for order TH-24817**, button
- "Business plan" — plain text (no role)
- "TH-23990 · 12 Sep 2026" — plain text (no role)
- "$588.00" — plain text (no role)
- "Completed" — plain text (no role)
- **Details for order TH-23990**, button, expanded
- "Business plan Yearly, 12 Sep 2026 – 11 Sep 2027" — plain text (no role)
- "Total" — plain text (no role)
- "Paid with" — plain text (no role)
- "Visa ending 4242" — plain text (no role)
- **Invoice (PDF) for order TH-23990**, link
- **Buy again order TH-23990**, button
- "Fine-art print, 40 × 60 cm + 1 more" — plain text (no role)
- "TH-23412 · 20 Aug 2026" — plain text (no role)
- "$104.00" — plain text (no role)
- **Details for order TH-23412**, button
- "Client proofing add-on" — plain text (no role)
- "TH-23001 · 30 Jul 2026" — plain text (no role)
- "$10.00" — plain text (no role)
- "Payment failed" — plain text (no role)
- **Details for order TH-23001**, button
- "Lens rental: 85 mm f/1.4 + 2 more" — plain text (no role)
- "TH-22768 · 2 Jul 2026" — plain text (no role)
- "$93.00" — plain text (no role)
- "Refunded" — plain text (no role)
- **Details for order TH-22768**, button
- "Photo book, 30 × 30 cm" — plain text (no role)
- "TH-22011 · 14 May 2026" — plain text (no role)
- "$64.00" — plain text (no role)
- **Details for order TH-22011**, button
- "Preset pack: Golden hour" — plain text (no role)
- "TH-21540 · 3 Apr 2026" — plain text (no role)
- "$5.00" — plain text (no role)
- "Cancelled" — plain text (no role)
- **Details for order TH-21540**, button
