# TimeRangePicker: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`date-time-timerangepicker--default`)

### As rendered

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, collapsed
- "— to —" — plain text (no role)

### Focus combobox "Start time", press ArrowDown

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, expanded
- **Open options**, button
- **End time**, combo box, collapsed
- "— to —" — plain text (no role)
- **Start time**, dialog
- **Start time**, list box
- **12:00 AM**, option
- **12:30 AM**, option
- **1:00 AM**, option
- **1:30 AM**, option
- **2:00 AM**, option
- **2:30 AM**, option
- **3:00 AM**, option
- **3:30 AM**, option
- **4:00 AM**, option
- **4:30 AM**, option
- **5:00 AM**, option
- **5:30 AM**, option
- **6:00 AM**, option
- **6:30 AM**, option
- **7:00 AM**, option
- **7:30 AM**, option
- **8:00 AM**, option
- **8:30 AM**, option
- **9:00 AM**, option
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **End time**, combo box, collapsed
- "— to —" — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Start time**, dialog
- **No matching time.**, polite announcement
- **Start time**, list box

### Focus combobox "End time", press ArrowDown

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded
- "— to —" — plain text (no role)
- **End time**, dialog
- **End time**, list box
- **12:00 AM**, option
- **12:30 AM**, option
- **1:00 AM**, option
- **1:30 AM**, option
- **2:00 AM**, option
- **2:30 AM**, option
- **3:00 AM**, option
- **3:30 AM**, option
- **4:00 AM**, option
- **4:30 AM**, option
- **5:00 AM**, option
- **5:30 AM**, option
- **6:00 AM**, option
- **6:30 AM**, option
- **7:00 AM**, option
- **7:30 AM**, option
- **8:00 AM**, option
- **8:30 AM**, option
- **9:00 AM**, option
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- "— to —" — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **End time**, dialog
- **No matching time.**, polite announcement
- **End time**, list box

## Disabled (`date-time-timerangepicker--disabled`)

### As rendered

- **Start time**, combo box, dimmed, collapsed
- **Open options**, button, dimmed
- **End time**, combo box, dimmed, collapsed

## Error (`date-time-timerangepicker--error-state`)

### As rendered

- **Start time**, combo box, invalid, collapsed
- **Open options**, button
- **End time**, combo box, invalid, collapsed
- **Pick a start and an end time.**, announced at once

### Focus combobox "Start time", press ArrowDown

- **Start time**, combo box, expanded, invalid
- **Open options**, button
- **End time**, combo box, invalid, collapsed
- **Pick a start and an end time.**, announced at once
- **Start time**, dialog
- **Start time**, list box
- **12:00 AM**, option
- **12:30 AM**, option
- **1:00 AM**, option
- **1:30 AM**, option
- **2:00 AM**, option
- **2:30 AM**, option
- **3:00 AM**, option
- **3:30 AM**, option
- **4:00 AM**, option
- **4:30 AM**, option
- **5:00 AM**, option
- **5:30 AM**, option
- **6:00 AM**, option
- **6:30 AM**, option
- **7:00 AM**, option
- **7:30 AM**, option
- **8:00 AM**, option
- **8:30 AM**, option
- **9:00 AM**, option
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- **Start time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **End time**, combo box, invalid, collapsed
- **Pick a start and an end time.**, announced at once
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Start time**, dialog
- **No matching time.**, polite announcement
- **Start time**, list box

### Focus combobox "End time", press ArrowDown

- **Start time**, combo box, invalid, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- **Pick a start and an end time.**, announced at once
- **End time**, dialog
- **End time**, list box
- **12:00 AM**, option
- **12:30 AM**, option
- **1:00 AM**, option
- **1:30 AM**, option
- **2:00 AM**, option
- **2:30 AM**, option
- **3:00 AM**, option
- **3:30 AM**, option
- **4:00 AM**, option
- **4:30 AM**, option
- **5:00 AM**, option
- **5:30 AM**, option
- **6:00 AM**, option
- **6:30 AM**, option
- **7:00 AM**, option
- **7:30 AM**, option
- **8:00 AM**, option
- **8:30 AM**, option
- **9:00 AM**, option
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- **Start time**, combo box, invalid, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Pick a start and an end time.**, announced at once
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **End time**, dialog
- **No matching time.**, polite announcement
- **End time**, list box

## 24-hour (`date-time-timerangepicker--hour-cycle-24`)

### As rendered

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, collapsed

### Focus combobox "Start time", press ArrowDown

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, expanded
- **Open options**, button
- **End time**, combo box, collapsed
- **Start time**, dialog
- **Start time**, list box
- **00:00**, option
- **00:30**, option
- **01:00**, option
- **01:30**, option
- **02:00**, option
- **02:30**, option
- **03:00**, option
- **03:30**, option
- **04:00**, option
- **04:30**, option
- **05:00**, option
- **05:30**, option
- **06:00**, option
- **06:30**, option
- **07:00**, option
- **07:30**, option
- **08:00**, option
- **08:30**, option
- **09:00**, option, selected
- **09:30**, option
- **10:00**, option
- **10:30**, option
- **11:00**, option
- **11:30**, option
- **12:00**, option
- **12:30**, option
- **13:00**, option
- **13:30**, option
- **14:00**, option
- **14:30**, option
- **15:00**, option
- **15:30**, option
- **16:00**, option
- **16:30**, option
- **17:00**, option
- **17:30**, option
- **18:00**, option
- **18:30**, option
- **19:00**, option
- **19:30**, option
- **20:00**, option
- **20:30**, option
- **21:00**, option
- **21:30**, option
- **22:00**, option
- **22:30**, option
- **23:00**, option
- **23:30**, option

### Type "zqxjv"

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **End time**, combo box, collapsed
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Start time**, dialog
- **No matching time.**, polite announcement
- **Start time**, list box

### Focus combobox "End time", press ArrowDown

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded
- **End time**, dialog
- **End time**, list box
- **09:00**, option
- **09:30**, option
- **10:00**, option
- **10:30**, option
- **11:00**, option
- **11:30**, option
- **12:00**, option
- **12:30**, option
- **13:00**, option
- **13:30**, option
- **14:00**, option
- **14:30**, option
- **15:00**, option
- **15:30**, option
- **16:00**, option
- **16:30**, option
- **17:00**, option, selected
- **17:30**, option
- **18:00**, option
- **18:30**, option
- **19:00**, option
- **19:30**, option
- **20:00**, option
- **20:30**, option
- **21:00**, option
- **21:30**, option
- **22:00**, option
- **22:30**, option
- **23:00**, option
- **23:30**, option

### Type "zqxjv"

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **End time**, dialog
- **No matching time.**, polite announcement
- **End time**, list box

## Preselected (`date-time-timerangepicker--preselected`)

### As rendered

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, collapsed

### Focus combobox "Start time", press ArrowDown

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, expanded
- **Open options**, button
- **End time**, combo box, collapsed
- **Start time**, dialog
- **Start time**, list box
- **12:00 AM**, option
- **12:30 AM**, option
- **1:00 AM**, option
- **1:30 AM**, option
- **2:00 AM**, option
- **2:30 AM**, option
- **3:00 AM**, option
- **3:30 AM**, option
- **4:00 AM**, option
- **4:30 AM**, option
- **5:00 AM**, option
- **5:30 AM**, option
- **6:00 AM**, option
- **6:30 AM**, option
- **7:00 AM**, option
- **7:30 AM**, option
- **8:00 AM**, option
- **8:30 AM**, option
- **9:00 AM**, option, selected
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **End time**, combo box, collapsed
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Start time**, dialog
- **No matching time.**, polite announcement
- **Start time**, list box

### Focus combobox "End time", press ArrowDown

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded
- **End time**, dialog
- **End time**, list box
- **9:00 AM**, option
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option, selected
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- "Business hours" — plain text (no role)
- **Business hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **End time**, dialog
- **No matching time.**, polite announcement
- **End time**, list box

## Test: interactions (`date-time-timerangepicker--test-interactions`)

### As rendered

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, collapsed
- "18:00 to —" — plain text (no role)

### Focus combobox "Start time", press ArrowDown

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, expanded
- **Open options**, button
- **End time**, combo box, collapsed
- "18:00 to —" — plain text (no role)
- **Start time**, dialog
- **Start time**, list box
- **12:00 AM**, option
- **12:30 AM**, option
- **1:00 AM**, option
- **1:30 AM**, option
- **2:00 AM**, option
- **2:30 AM**, option
- **3:00 AM**, option
- **3:30 AM**, option
- **4:00 AM**, option
- **4:30 AM**, option
- **5:00 AM**, option
- **5:30 AM**, option
- **6:00 AM**, option
- **6:30 AM**, option
- **7:00 AM**, option
- **7:30 AM**, option
- **8:00 AM**, option
- **8:30 AM**, option
- **9:00 AM**, option
- **9:30 AM**, option
- **10:00 AM**, option
- **10:30 AM**, option
- **11:00 AM**, option
- **11:30 AM**, option
- **12:00 PM**, option
- **12:30 PM**, option
- **1:00 PM**, option
- **1:30 PM**, option
- **2:00 PM**, option
- **2:30 PM**, option
- **3:00 PM**, option
- **3:30 PM**, option
- **4:00 PM**, option
- **4:30 PM**, option
- **5:00 PM**, option
- **5:30 PM**, option
- **6:00 PM**, option, selected
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **End time**, combo box, collapsed
- "18:00 to —" — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Start time**, dialog
- **No matching time.**, polite announcement
- **Start time**, list box

### Focus combobox "End time", press ArrowDown

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded
- "18:00 to —" — plain text (no role)
- **End time**, dialog
- **End time**, list box
- **6:00 PM**, option
- **6:30 PM**, option
- **7:00 PM**, option
- **7:30 PM**, option
- **8:00 PM**, option
- **8:30 PM**, option
- **9:00 PM**, option
- **9:30 PM**, option
- **10:00 PM**, option
- **10:30 PM**, option
- **11:00 PM**, option
- **11:30 PM**, option

### Type "zqxjv"

- "Opening hours" — plain text (no role)
- **Opening hours**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- "18:00 to —" — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **End time**, dialog
- **No matching time.**, polite announcement
- **End time**, list box

## 24-hour, with label (`date-time-timerangepicker--twenty-four-hour`)

### As rendered

- "Maintenance window" — plain text (no role)
- **Maintenance window**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, collapsed

### Focus combobox "Start time", press ArrowDown

- "Maintenance window" — plain text (no role)
- **Maintenance window**, group
- **Start time**, combo box, expanded
- **Open options**, button
- **End time**, combo box, collapsed
- **Start time**, dialog
- **Start time**, list box
- **00:00**, option
- **01:00**, option, selected
- **02:00**, option
- **03:00**, option
- **04:00**, option
- **05:00**, option
- **06:00**, option
- **07:00**, option
- **08:00**, option
- **09:00**, option
- **10:00**, option
- **11:00**, option
- **12:00**, option
- **13:00**, option
- **14:00**, option
- **15:00**, option
- **16:00**, option
- **17:00**, option
- **18:00**, option
- **19:00**, option
- **20:00**, option
- **21:00**, option
- **22:00**, option
- **23:00**, option

### Type "zqxjv"

- "Maintenance window" — plain text (no role)
- **Maintenance window**, group
- **Start time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **End time**, combo box, collapsed
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Start time**, dialog
- **No matching time.**, polite announcement
- **Start time**, list box

### Focus combobox "End time", press ArrowDown

- "Maintenance window" — plain text (no role)
- **Maintenance window**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded
- **End time**, dialog
- **End time**, list box
- **01:00**, option
- **02:00**, option
- **03:00**, option
- **04:00**, option, selected
- **05:00**, option
- **06:00**, option
- **07:00**, option
- **08:00**, option
- **09:00**, option
- **10:00**, option
- **11:00**, option
- **12:00**, option
- **13:00**, option
- **14:00**, option
- **15:00**, option
- **16:00**, option
- **17:00**, option
- **18:00**, option
- **19:00**, option
- **20:00**, option
- **21:00**, option
- **22:00**, option
- **23:00**, option

### Type "zqxjv"

- "Maintenance window" — plain text (no role)
- **Maintenance window**, group
- **Start time**, combo box, collapsed
- **Open options**, button
- **End time**, combo box, expanded, invalid
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **End time**, dialog
- **No matching time.**, polite announcement
- **End time**, list box
