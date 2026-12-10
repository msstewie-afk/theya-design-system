# AccessTokens: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-app-accesstokens--default`)

### As rendered

- **API keys**, heading, level 2
- "Keys used to authenticate requests to the API on your behalf." — plain text (no role)
- **Create a new key**, heading, level 3
- "Name it after what will use it, so you can identify it later. Key name" — plain text (no role)
- **Key name**, edit text
- **Create key**, button, dimmed
- **Your keys**, heading, level 3
- "3 active keys" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Name Key Created Last used Revoke**, row
- **Name**, column header
- **Key**, column header
- **Created**, column header
- **Last used**, column header
- **Revoke**, column header
- **Portfolio website ••••••••••3f9a Jan 12, 2026 2h ago Revoke Portfolio website**, row
- **Portfolio website**, cell
- **••••••••••3f9a**, cell
- **Jan 12, 2026**, cell
- **2h ago**, cell
- **Revoke Portfolio website**, cell
- **Revoke Portfolio website**, button
- **Print lab sync ••••••••••7d21 Feb 3, 2026 yesterday Revoke Print lab sync**, row
- **Print lab sync**, cell
- **••••••••••7d21**, cell
- **Feb 3, 2026**, cell
- **yesterday**, cell
- **Revoke Print lab sync**, cell
- **Revoke Print lab sync**, button
- **Legacy script ••••••••••0c88 Nov 8, 2025 Never used Revoke Legacy script**, row
- **Legacy script**, cell
- **••••••••••0c88**, cell
- **Nov 8, 2025**, cell
- **Never used**, cell
- **Revoke Legacy script**, cell
- **Revoke Legacy script**, button

### Focus button "Revoke Portfolio website", press Enter

- **Revoke \"Portfolio website\"?**, alert dialog
- **Revoke \"Portfolio website\"?**, heading, level 2
- "Any requests using this key will immediately start failing. You can undo this for a short time after." — plain text (no role)
- **Cancel**, button
- **Revoke**, button
- **Close**, button

### Focus button "Revoke Print lab sync", press Enter

- **Revoke \"Print lab sync\"?**, alert dialog
- **Revoke \"Print lab sync\"?**, heading, level 2
- "Any requests using this key will immediately start failing. You can undo this for a short time after." — plain text (no role)
- **Cancel**, button
- **Revoke**, button
- **Close**, button

## Empty (`patterns-app-accesstokens--empty`)

### As rendered

- **API keys**, heading, level 2
- "Keys used to authenticate requests to the API on your behalf." — plain text (no role)
- **Create a new key**, heading, level 3
- "Name it after what will use it, so you can identify it later. Key name" — plain text (no role)
- **Key name**, edit text
- **Create key**, button, dimmed
- **Your keys**, heading, level 3
- "1 active key" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Name Key Created Last used Revoke**, row
- **Name**, column header
- **Key**, column header
- **Created**, column header
- **Last used**, column header
- **Revoke**, column header
- **First key ••••••••••cd1f Just now Never used Revoke First key**, row
- **First key**, cell
- **••••••••••cd1f**, cell
- **Just now**, cell
- **Never used**, cell
- **Revoke First key**, cell
- **Revoke First key**, button

### Focus button "Revoke First key", press Enter

- **Revoke \"First key\"?**, alert dialog
- **Revoke \"First key\"?**, heading, level 2
- "Any requests using this key will immediately start failing. You can undo this for a short time after." — plain text (no role)
- **Cancel**, button
- **Revoke**, button
- **Close**, button

## Test: interactions (`patterns-app-accesstokens--test-interactions`)

### As rendered

- **API keys**, heading, level 2
- "Keys used to authenticate requests to the API on your behalf." — plain text (no role)
- **Create a new key**, heading, level 3
- "Name it after what will use it, so you can identify it later. Key name" — plain text (no role)
- **Key name**, edit text
- **Create key**, button, dimmed
- **Your keys**, heading, level 3
- "4 active keys" — plain text (no role)
- (no name), table
- (no name), rowgroup
- **Name Key Created Last used Revoke**, row
- **Name**, column header
- **Key**, column header
- **Created**, column header
- **Last used**, column header
- **Revoke**, column header
- **Studio L4 uploads ••••••••••e394 Just now Never used Revoke Studio L4 uploads**, row
- **Studio L4 uploads**, cell
- **••••••••••e394**, cell
- **Just now**, cell
- **Never used**, cell
- **Revoke Studio L4 uploads**, cell
- **Revoke Studio L4 uploads**, button
- **Portfolio website ••••••••••3f9a Jan 12, 2026 2h ago Revoke Portfolio website**, row
- **Portfolio website**, cell
- **••••••••••3f9a**, cell
- **Jan 12, 2026**, cell
- **2h ago**, cell
- **Revoke Portfolio website**, cell
- **Revoke Portfolio website**, button
- **Print lab sync ••••••••••7d21 Feb 3, 2026 yesterday Revoke Print lab sync**, row
- **Print lab sync**, cell
- **••••••••••7d21**, cell
- **Feb 3, 2026**, cell
- **yesterday**, cell
- **Revoke Print lab sync**, cell
- **Revoke Print lab sync**, button
- **Legacy script ••••••••••0c88 Nov 8, 2025 Never used Revoke Legacy script**, row
- **Legacy script**, cell
- **••••••••••0c88**, cell
- **Nov 8, 2025**, cell
- **Revoke Legacy script**, cell
- **Revoke Legacy script**, button

### Focus button "Revoke Studio L4 uploads", press Enter

- **Revoke \"Studio L4 uploads\"?**, alert dialog
- **Revoke \"Studio L4 uploads\"?**, heading, level 2
- "Any requests using this key will immediately start failing. You can undo this for a short time after." — plain text (no role)
- **Cancel**, button
- **Revoke**, button
- **Close**, button

### Focus button "Revoke Portfolio website", press Enter

- **Revoke \"Portfolio website\"?**, alert dialog
- **Revoke \"Portfolio website\"?**, heading, level 2
- "Any requests using this key will immediately start failing. You can undo this for a short time after." — plain text (no role)
- **Cancel**, button
- **Revoke**, button
- **Close**, button
