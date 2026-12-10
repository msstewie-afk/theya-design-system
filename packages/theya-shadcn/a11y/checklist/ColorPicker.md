# ColorPicker: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Controlled (`selection-colorpicker--controlled`)

### As rendered

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text
- "Live" — plain text (no role)
- "#e88c3a" — plain text (no role)
- "Committed" — plain text (no role)

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option, selected
- **RGB**, option
- **HSL**, option

### Type "zqxjv"

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text
- "Live" — plain text (no role)
- "#e88c3a" — plain text (no role)
- "Committed" — plain text (no role)

## Custom only (`selection-colorpicker--custom-only`)

### As rendered

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option, selected
- **RGB**, option
- **HSL**, option

### Type "zqxjv"

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text

## Default (`selection-colorpicker--default`)

### As rendered

- (no name), tab list
- **Palette**, tab
- **From photo**, tab
- **Custom**, tab, selected
- **Custom**, tabpanel
- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Opacity**, slider
- **Color format**, combo box, collapsed
- "R" — plain text (no role)
- **Red**, edit text
- "G" — plain text (no role)
- **Green**, edit text
- "B" — plain text (no role)
- **Blue**, edit text
- **Opacity, percent**, edit text

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option
- **RGB**, option, selected
- **HSL**, option

### Type "zqxjv"

- (no name), tab list
- **Palette**, tab
- **From photo**, tab
- **Custom**, tab, selected
- **Custom**, tabpanel
- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Opacity**, slider
- **Color format**, combo box, collapsed
- "R" — plain text (no role)
- **Red**, edit text
- "G" — plain text (no role)
- **Green**, edit text
- "B" — plain text (no role)
- **Blue**, edit text
- **Opacity, percent**, edit text

## Field (`selection-colorpicker--field`)

### As rendered

- "Primary color" — plain text (no role)
- **Choose color for Primary color**, button
- **Primary color**, edit text
- "Used for buttons and links." — plain text (no role)
- "Overlay" — plain text (no role)
- **Choose color for Overlay**, button
- **Overlay**, edit text
- "Small" — plain text (no role)
- **Choose color for Small**, button
- **Small**, edit text

### Focus button "Choose color for Primary color", press Enter

- "Primary color" — plain text (no role)
- **Choose color for Primary color**, button, expanded
- **Primary color**, edit text
- "Used for buttons and links." — plain text (no role)
- "Overlay" — plain text (no role)
- **Choose color for Overlay**, button
- **Overlay**, edit text
- "Small" — plain text (no role)
- **Choose color for Small**, button
- **Small**, edit text
- **Primary color**, dialog
- (no name), tab list
- **Palette**, tab, selected
- **Custom**, tab
- **Palette**, tabpanel
- **Color format**, combo box, collapsed
- **Hex**, edit text
- **Palette colors**, radio group
- **#1D2433**, radio button
- **#3B6FD6**, radio button
- **#2E9A9A**, radio button
- **#3F9C5F**, radio button
- **#E6C13D**, radio button
- **#E8833A**, radio button, checked
- **#D64545**, radio button
- **#7D55C7**, radio button
- **#F7F5F0**, radio button

### Focus button "Choose color for Overlay", press Enter

- "Primary color" — plain text (no role)
- **Choose color for Primary color**, button
- **Primary color**, edit text
- "Used for buttons and links." — plain text (no role)
- "Overlay" — plain text (no role)
- **Choose color for Overlay**, button, expanded
- **Overlay**, edit text
- "Small" — plain text (no role)
- **Choose color for Small**, button
- **Small**, edit text
- **Overlay**, dialog
- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Opacity**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text
- **Opacity, percent**, edit text

## From photo (`selection-colorpicker--from-photo`)

### As rendered

- (no name), tab list
- **From photo**, tab, selected
- **Custom**, tab
- **From photo**, tabpanel
- **Change photo**, button
- **Color format**, combo box, collapsed
- **Hex**, edit text
- **Colors from the photo**, radio group
- **#0577C8**, radio button
- **#00559A**, radio button
- **#27A7E8**, radio button
- **#48C7F7**, radio button
- **#77D6F8**, radio button
- **#00297B**, radio button
- **#A6EAFA**, radio button
- **#D9F8FC**, radio button

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option, selected
- **RGB**, option
- **HSL**, option

### Type "zqxjv"

- (no name), tab list
- **From photo**, tab, selected
- **Custom**, tab
- **From photo**, tabpanel
- **Change photo**, button
- **Color format**, combo box, collapsed
- **Hex**, edit text
- **Colors from the photo**, radio group
- **#0577C8**, radio button
- **#00559A**, radio button
- **#27A7E8**, radio button
- **#48C7F7**, radio button
- **#77D6F8**, radio button
- **#00297B**, radio button
- **#A6EAFA**, radio button
- **#D9F8FC**, radio button

## Hex only (`selection-colorpicker--hex-only`)

### As rendered

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Hex**, edit text

## Invalid hex (`selection-colorpicker--invalid-hex`)

### As rendered

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option, selected
- **RGB**, option
- **HSL**, option

### Type "zqxjv"

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Color format**, combo box, collapsed
- **Hex**, edit text

## Test: interactions (`selection-colorpicker--test-interactions`)

### As rendered

- (no name), tab list
- **Palette**, tab, selected
- **From photo**, tab
- **Custom**, tab
- **Palette**, tabpanel
- **Color format**, combo box, collapsed
- "R" — plain text (no role)
- **Red**, edit text
- "G" — plain text (no role)
- **Green**, edit text
- "B" — plain text (no role)
- **Blue**, edit text
- **Opacity, percent**, edit text
- **Palette colors**, radio group
- **No color**, radio button, checked
- **#111214**, radio button
- **#23262B**, radio button
- **#363A41**, radio button
- **#4B5059**, radio button
- **#6B717C**, radio button
- **#9AA0AA**, radio button
- **#E3E5E8**, radio button
- **#0F1B33**, radio button
- **#14305C**, radio button
- **#1F3F8F**, radio button
- **#2F62D1**, radio button
- **#5D86E8**, radio button
- **#9BB5F2**, radio button
- **#E3EAFB**, radio button
- **#1C1838**, radio button
- **#2D1F5C**, radio button
- **#4A2A9E**, radio button
- **#7C3AED**, radio button
- **#7357E6**, radio button
- **#A48CF0**, radio button
- **#C9BBF7**, radio button
- **#ECE8FC**, radio button
- **#3B1328**, radio button
- **#5C1C3A**, radio button
- **#8F2550**, radio button
- **#C2457E**, radio button
- **#E84D97**, radio button
- **#EA86B6**, radio button
- **#F4BCD6**, radio button
- **#FBE4EF**, radio button
- **#8E2A2A**, radio button
- **#C74242**, radio button
- **#EF4444**, radio button
- **#E87272**, radio button
- **#F2B0B0**, radio button
- **#FCE4E4**, radio button
- **#3D1D0B**, radio button
- **#6B2F12**, radio button
- **#9A3F15**, radio button
- **#F2701A**, radio button
- **#D96B35**, radio button
- **#F3A46E**, radio button
- **#F8CBA8**, radio button
- **#FDEEE3**, radio button
- **#3D2F0B**, radio button
- **#5C4712**, radio button
- **#8A6A1C**, radio button
- **#E7B211**, radio button
- **#CCAB52**, radio button
- **#EAD37E**, radio button
- **#F4E4B0**, radio button
- **#FDF6E3**, radio button
- **#12291F**, radio button
- **#1F4A36**, radio button
- **#2E7A55**, radio button
- **#4CB07F**, radio button
- **#22C55E**, radio button
- **#7ED6A6**, radio button
- **#BFECD2**, radio button
- **#E8F8EF**, radio button
- **#0F3A33**, radio button
- **#145A52**, radio button
- **#1F7A6F**, radio button
- **#2BB8A8**, radio button
- **#6DD9CC**, radio button
- **#B3EEE7**, radio button
- **#E6F9F7**, radio button
- **#0F2E3D**, radio button
- **#164E63**, radio button
- **#1E7B8C**, radio button
- **#2196A8**, radio button
- **#2FB8D1**, radio button
- **#7ADBE8**, radio button
- **#BDEEF5**, radio button
- **#000000**, radio button
- **#FFFFFF**, radio button

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option
- **RGB**, option, selected
- **HSL**, option

### Type "zqxjv"

- (no name), tab list
- **Palette**, tab, selected
- **From photo**, tab
- **Custom**, tab
- **Palette**, tabpanel
- **Color format**, combo box, collapsed
- "R" — plain text (no role)
- **Red**, edit text
- "G" — plain text (no role)
- **Green**, edit text
- "B" — plain text (no role)
- **Blue**, edit text
- **Opacity, percent**, edit text
- **Palette colors**, radio group
- **No color**, radio button, checked
- **#111214**, radio button
- **#23262B**, radio button
- **#363A41**, radio button
- **#4B5059**, radio button
- **#6B717C**, radio button
- **#9AA0AA**, radio button
- **#E3E5E8**, radio button
- **#0F1B33**, radio button
- **#14305C**, radio button
- **#1F3F8F**, radio button
- **#2F62D1**, radio button
- **#5D86E8**, radio button
- **#9BB5F2**, radio button
- **#E3EAFB**, radio button
- **#1C1838**, radio button
- **#2D1F5C**, radio button
- **#4A2A9E**, radio button
- **#7C3AED**, radio button
- **#7357E6**, radio button
- **#A48CF0**, radio button
- **#C9BBF7**, radio button
- **#ECE8FC**, radio button
- **#3B1328**, radio button
- **#5C1C3A**, radio button
- **#8F2550**, radio button
- **#C2457E**, radio button
- **#E84D97**, radio button
- **#EA86B6**, radio button
- **#F4BCD6**, radio button
- **#FBE4EF**, radio button
- **#8E2A2A**, radio button
- **#C74242**, radio button
- **#EF4444**, radio button
- **#E87272**, radio button
- **#F2B0B0**, radio button
- **#FCE4E4**, radio button
- **#3D1D0B**, radio button
- **#6B2F12**, radio button
- **#9A3F15**, radio button
- **#F2701A**, radio button
- **#D96B35**, radio button
- **#F3A46E**, radio button
- **#F8CBA8**, radio button
- **#FDEEE3**, radio button
- **#3D2F0B**, radio button
- **#5C4712**, radio button
- **#8A6A1C**, radio button
- **#E7B211**, radio button
- **#CCAB52**, radio button
- **#EAD37E**, radio button
- **#F4E4B0**, radio button
- **#FDF6E3**, radio button
- **#12291F**, radio button
- **#1F4A36**, radio button
- **#2E7A55**, radio button
- **#4CB07F**, radio button
- **#22C55E**, radio button
- **#7ED6A6**, radio button
- **#BFECD2**, radio button
- **#E8F8EF**, radio button
- **#0F3A33**, radio button
- **#145A52**, radio button
- **#1F7A6F**, radio button
- **#2BB8A8**, radio button
- **#6DD9CC**, radio button
- **#B3EEE7**, radio button
- **#E6F9F7**, radio button
- **#0F2E3D**, radio button
- **#164E63**, radio button
- **#1E7B8C**, radio button
- **#2196A8**, radio button
- **#2FB8D1**, radio button
- **#7ADBE8**, radio button
- **#BDEEF5**, radio button
- **#000000**, radio button
- **#FFFFFF**, radio button

## With opacity (`selection-colorpicker--with-alpha`)

### As rendered

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Opacity**, slider
- **Color format**, combo box, collapsed
- "R" — plain text (no role)
- **Red**, edit text
- "G" — plain text (no role)
- **Green**, edit text
- "B" — plain text (no role)
- **Blue**, edit text
- **Opacity, percent**, edit text

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option
- **RGB**, option, selected
- **HSL**, option

### Type "zqxjv"

- **Saturation and brightness**, slider
- **Pick a color from the screen**, button
- **Hue**, slider
- **Opacity**, slider
- **Color format**, combo box, collapsed
- "R" — plain text (no role)
- **Red**, edit text
- "G" — plain text (no role)
- **Green**, edit text
- "B" — plain text (no role)
- **Blue**, edit text
- **Opacity, percent**, edit text

## With presets (`selection-colorpicker--with-presets`)

### As rendered

- (no name), tab list
- **Palette**, tab, selected
- **Custom**, tab
- **Palette**, tabpanel
- **Color format**, combo box, collapsed
- **Hex**, edit text
- **Palette colors**, radio group
- **#1D2433**, radio button
- **#3B6FD6**, radio button
- **#2E9A9A**, radio button, checked
- **#3F9C5F**, radio button
- **#E6C13D**, radio button
- **#E8833A**, radio button
- **#D64545**, radio button
- **#7D55C7**, radio button
- **#F7F5F0**, radio button

### Focus combobox "Color format", press ArrowDown

- **Color format**, list box
- **HEX**, option, selected
- **RGB**, option
- **HSL**, option

### Type "zqxjv"

- (no name), tab list
- **Palette**, tab, selected
- **Custom**, tab
- **Palette**, tabpanel
- **Color format**, combo box, collapsed
- **Hex**, edit text
- **Palette colors**, radio group
- **#1D2433**, radio button
- **#3B6FD6**, radio button
- **#2E9A9A**, radio button, checked
- **#3F9C5F**, radio button
- **#E6C13D**, radio button
- **#E8833A**, radio button
- **#D64545**, radio button
- **#7D55C7**, radio button
- **#F7F5F0**, radio button
