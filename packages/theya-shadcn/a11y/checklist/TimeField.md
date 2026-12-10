# TimeField: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Custom Step (`date-time-timefield--custom-step`)

### As rendered

- "Time" — plain text (no role)
- **Time**, combo box, collapsed
- **Open options**, button

### Focus combobox "Time", press ArrowDown

- "Time" — plain text (no role)
- **Time**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
- **12:00 AM**, option
- **12:15 AM**, option
- **12:30 AM**, option
- **12:45 AM**, option
- **1:00 AM**, option
- **1:15 AM**, option
- **1:30 AM**, option
- **1:45 AM**, option
- **2:00 AM**, option
- **2:15 AM**, option
- **2:30 AM**, option
- **2:45 AM**, option
- **3:00 AM**, option
- **3:15 AM**, option
- **3:30 AM**, option
- **3:45 AM**, option
- **4:00 AM**, option
- **4:15 AM**, option
- **4:30 AM**, option
- **4:45 AM**, option
- **5:00 AM**, option
- **5:15 AM**, option
- **5:30 AM**, option
- **5:45 AM**, option
- **6:00 AM**, option
- **6:15 AM**, option
- **6:30 AM**, option
- **6:45 AM**, option
- **7:00 AM**, option
- **7:15 AM**, option
- **7:30 AM**, option
- **7:45 AM**, option
- **8:00 AM**, option
- **8:15 AM**, option
- **8:30 AM**, option
- **8:45 AM**, option
- **9:00 AM**, option
- **9:15 AM**, option
- **9:30 AM**, option
- **9:45 AM**, option
- **10:00 AM**, option
- **10:15 AM**, option
- **10:30 AM**, option
- **10:45 AM**, option
- **11:00 AM**, option
- **11:15 AM**, option
- **11:30 AM**, option
- **11:45 AM**, option
- **12:00 PM**, option
- **12:15 PM**, option
- **12:30 PM**, option
- **12:45 PM**, option
- **1:00 PM**, option
- **1:15 PM**, option
- **1:30 PM**, option
- **1:45 PM**, option
- **2:00 PM**, option
- **2:15 PM**, option
- **2:30 PM**, option
- **2:45 PM**, option
- **3:00 PM**, option
- **3:15 PM**, option
- **3:30 PM**, option
- **3:45 PM**, option
- **4:00 PM**, option
- **4:15 PM**, option
- **4:30 PM**, option
- **4:45 PM**, option
- **5:00 PM**, option
- **5:15 PM**, option
- **5:30 PM**, option
- **5:45 PM**, option
- **6:00 PM**, option
- **6:15 PM**, option
- **6:30 PM**, option
- **6:45 PM**, option
- **7:00 PM**, option
- **7:15 PM**, option
- **7:30 PM**, option
- **7:45 PM**, option
- **8:00 PM**, option
- **8:15 PM**, option
- **8:30 PM**, option
- **8:45 PM**, option
- **9:00 PM**, option
- **9:15 PM**, option
- **9:30 PM**, option
- **9:45 PM**, option
- **10:00 PM**, option
- **10:15 PM**, option
- **10:30 PM**, option
- **10:45 PM**, option
- **11:00 PM**, option
- **11:15 PM**, option
- **11:30 PM**, option
- **11:45 PM**, option

### Type "zqxjv"

- "Time" — plain text (no role)
- **Time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box

## Default (`date-time-timefield--default`)

### As rendered

- "Time" — plain text (no role)
- **Time**, combo box, collapsed
- **Open options**, button
- "value: \"\"" — plain text (no role)

### Focus combobox "Time", press ArrowDown

- "Time" — plain text (no role)
- **Time**, combo box, expanded
- **Open options**, button
- "value: \"\"" — plain text (no role)
- **Options**, dialog
- **Options**, list box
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

- "Time" — plain text (no role)
- **Time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- "value: \"\"" — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box

## Disabled (`date-time-timefield--disabled`)

### As rendered

- "Time" — plain text (no role)
- **Time**, combo box, dimmed, collapsed
- **Open options**, button, dimmed

## Hour Cycle 24 (`date-time-timefield--hour-cycle-24`)

### As rendered

- "Time" — plain text (no role)
- **Time**, combo box, collapsed
- **Open options**, button

### Focus combobox "Time", press ArrowDown

- "Time" — plain text (no role)
- **Time**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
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
- **14:30**, option, selected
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

- "Time" — plain text (no role)
- **Time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box

## Min Max (`date-time-timefield--min-max`)

### As rendered

- "Business hours" — plain text (no role)
- **Business hours**, combo box, collapsed
- **Open options**, button

### Focus combobox "Business hours", press ArrowDown

- "Business hours" — plain text (no role)
- **Business hours**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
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

### Type "zqxjv"

- "Business hours" — plain text (no role)
- **Business hours**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box

## Preselected (`date-time-timefield--preselected`)

### As rendered

- "Time" — plain text (no role)
- **Time**, combo box, collapsed
- **Open options**, button

### Focus combobox "Time", press ArrowDown

- "Time" — plain text (no role)
- **Time**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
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
- **9:30 AM**, option, selected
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

- "Time" — plain text (no role)
- **Time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box

## Test Interactions (`date-time-timefield--test-interactions`)

### As rendered

- "Time" — plain text (no role)
- **Time**, combo box, collapsed
- **Open options**, button
- "value: \"\"" — plain text (no role)

### Focus combobox "Time", press ArrowDown

- "Time" — plain text (no role)
- **Time**, combo box, expanded
- **Open options**, button
- "value: \"\"" — plain text (no role)
- **Options**, dialog
- **Options**, list box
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

- "Time" — plain text (no role)
- **Time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- "value: \"\"" — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box

## With Label (`date-time-timefield--with-label`)

### As rendered

- "Meeting time" — plain text (no role)
- **Meeting time**, combo box, collapsed
- **Open options**, button

### Focus combobox "Meeting time", press ArrowDown

- "Meeting time" — plain text (no role)
- **Meeting time**, combo box, expanded
- **Open options**, button
- **Options**, dialog
- **Options**, list box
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

- "Meeting time" — plain text (no role)
- **Meeting time**, combo box, expanded, invalid
- **Open options**, button
- "Not a valid time. Type it like 9:30 or pick one from the list." — plain text (no role)
- **Not a valid time. Type it like 9:30 or pick one from the list.**, announced at once
- **Options**, dialog
- **No matching time.**, polite announcement
- **Options**, list box
