# PlanComparison: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Default (`patterns-commerce-plancomparison--default`)

### As rendered

- **Plan comparison, prices per month billed yearly**, table
- "Plan comparison, prices per month billed yearly" — plain text (no role)
- (no name), rowgroup
- **Billing period**, row
- (no name), cell
- **Billing period**, cell
- **Billing period**, radio group
- **Monthly**, radio button
- **Yearly Save up to 20%**, radio button, checked
- **Feature Starter One photographer, the essentials. $8 / month $96 billed yearly Choose Starter, $8 per month, billed yearly Pro Recommended For a busy studio. $24 / month $288 billed yearly Choose Pro, $24 per month, billed yearly Business Teams and several studios. $60 / month $720 billed yearly Choose Business, $60 per month, billed yearly**, row
- **Feature**, column header
- **Starter One photographer, the essentials. $8 / month $96 billed yearly Choose Starter, $8 per month, billed yearly**, column header
- "Starter" — plain text (no role)
- "One photographer, the essentials." — plain text (no role)
- "$8 / month $96 billed yearly" — plain text (no role)
- **Choose Starter, $8 per month, billed yearly**, button
- **Pro Recommended For a busy studio. $24 / month $288 billed yearly Choose Pro, $24 per month, billed yearly**, column header
- "Pro Recommended" — plain text (no role)
- "For a busy studio." — plain text (no role)
- "$24 / month $288 billed yearly" — plain text (no role)
- **Choose Pro, $24 per month, billed yearly**, button
- **Business Teams and several studios. $60 / month $720 billed yearly Choose Business, $60 per month, billed yearly**, column header
- "Business" — plain text (no role)
- "Teams and several studios." — plain text (no role)
- "$60 / month $720 billed yearly" — plain text (no role)
- **Choose Business, $60 per month, billed yearly**, button
- **Only differences**, row
- **Only differences**, cell
- **Only differences**, switch
- "Only differences" — plain text (no role)
- **Galleries 10 50 Unlimited**, row
- **Galleries**, row header
- **10**, cell
- **50**, cell
- **Unlimited**, cell
- **Storage 50 GB 384 GB 2 TB**, row
- **Storage**, row header
- **50 GB**, cell
- **384 GB**, cell
- **2 TB**, cell
- **Client downloads Unlimited Unlimited Unlimited**, row
- **Client downloads**, row header
- **Client portal Included Included Included**, row
- **Client portal**, row header
- **Included**, cell
- **Archive retention About Archive retention 30 days 1 year Unlimited**, row
- **Archive retention About Archive retention**, row header
- "Archive retention" — plain text (no role)
- **About Archive retention**, button
- **30 days**, cell
- **1 year**, cell
- **Client proofing About Client proofing Not included Included Included**, row
- **Client proofing About Client proofing**, row header
- "Client proofing" — plain text (no role)
- **About Client proofing**, button
- **Not included**, cell
- **Print and web licenses About Print and web licenses Not included Included Included**, row
- **Print and web licenses About Print and web licenses**, row header
- "Print and web licenses" — plain text (no role)
- **About Print and web licenses**, button
- **Support Email Email and chat 24/7 priority**, row
- **Support**, row header
- **Email**, cell
- **Email and chat**, cell
- **24/7 priority**, cell

## Mobile (`patterns-commerce-plancomparison--mobile`)

### As rendered

- **Billing period**, radio group
- **Monthly**, radio button
- **Yearly Save up to 20%**, radio button, checked
- **Plans**, tab list
- **Starter**, tab
- **Pro**, tab, selected
- **Business**, tab
- **Pro**, tabpanel
- "For a busy studio." — plain text (no role)
- "$24 / month $288 billed yearly" — plain text (no role)
- **Choose Pro, $24 per month, billed yearly**, button
- "Galleries" — plain text (no role)
- "50" — plain text (no role)
- "Storage" — plain text (no role)
- "384 GB" — plain text (no role)
- "Client downloads" — plain text (no role)
- "Unlimited" — plain text (no role)
- "Client portal" — plain text (no role)
- "Included" — plain text (no role)
- "Archive retention" — plain text (no role)
- "1 year" — plain text (no role)
- "Client proofing" — plain text (no role)
- "Print and web licenses" — plain text (no role)
- "Support" — plain text (no role)
- "Email and chat" — plain text (no role)

## Test: interactions (`patterns-commerce-plancomparison--test-interactions`)

### As rendered

- **Plan comparison, prices per month billed monthly**, table
- "Plan comparison, prices per month billed monthly" — plain text (no role)
- (no name), rowgroup
- **Billing period**, row
- (no name), cell
- **Billing period**, cell
- **Billing period**, radio group
- **Monthly**, radio button, checked
- **Yearly Save up to 20%**, radio button
- **Feature Starter One photographer, the essentials. $10 / month Billed monthly, cancel anytime Choose Starter, $10 per month, billed monthly Pro Recommended For a busy studio. $30 / month Billed monthly, cancel anytime Choose Pro, $30 per month, billed monthly Business Teams and several studios. $75 / month Billed monthly, cancel anytime Choose Business, $75 per month, billed monthly**, row
- **Feature**, column header
- **Starter One photographer, the essentials. $10 / month Billed monthly, cancel anytime Choose Starter, $10 per month, billed monthly**, column header
- "Starter" — plain text (no role)
- "One photographer, the essentials." — plain text (no role)
- "$10 / month Billed monthly, cancel anytime" — plain text (no role)
- **Choose Starter, $10 per month, billed monthly**, button
- **Pro Recommended For a busy studio. $30 / month Billed monthly, cancel anytime Choose Pro, $30 per month, billed monthly**, column header
- "Pro Recommended" — plain text (no role)
- "For a busy studio." — plain text (no role)
- "$30 / month Billed monthly, cancel anytime" — plain text (no role)
- **Choose Pro, $30 per month, billed monthly**, button
- **Business Teams and several studios. $75 / month Billed monthly, cancel anytime Choose Business, $75 per month, billed monthly**, column header
- "Business" — plain text (no role)
- "Teams and several studios." — plain text (no role)
- "$75 / month Billed monthly, cancel anytime" — plain text (no role)
- **Choose Business, $75 per month, billed monthly**, button
- **Only differences**, row
- **Only differences**, cell
- **Only differences**, switch, checked
- "Only differences" — plain text (no role)
- **Galleries 10 50 Unlimited**, row
- **Galleries**, row header
- **10**, cell
- **50**, cell
- **Unlimited**, cell
- **Storage 50 GB 384 GB 2 TB**, row
- **Storage**, row header
- **50 GB**, cell
- **384 GB**, cell
- **2 TB**, cell
- **Archive retention About Archive retention 30 days 1 year Unlimited**, row
- **Archive retention About Archive retention**, row header
- "Archive retention" — plain text (no role)
- **About Archive retention**, button
- **30 days**, cell
- **1 year**, cell
- **Client proofing About Client proofing Not included Included Included**, row
- **Client proofing About Client proofing**, row header
- "Client proofing" — plain text (no role)
- **About Client proofing**, button
- **Not included**, cell
- **Included**, cell
- **Print and web licenses About Print and web licenses Not included Included Included**, row
- **Print and web licenses About Print and web licenses**, row header
- "Print and web licenses" — plain text (no role)
- **About Print and web licenses**, button
- **Support Email Email and chat 24/7 priority**, row
- **Support**, row header
- **Email**, cell
- **Email and chat**, cell
- **24/7 priority**, cell

## With Current Plan (`patterns-commerce-plancomparison--with-current-plan`)

### As rendered

- **Plan comparison, prices per month billed yearly**, table
- "Plan comparison, prices per month billed yearly" — plain text (no role)
- (no name), rowgroup
- **Billing period**, row
- (no name), cell
- **Billing period**, cell
- **Billing period**, radio group
- **Monthly**, radio button
- **Yearly Save up to 20%**, radio button, checked
- **Feature**, column header
- "Starter" — plain text (no role)
- "One photographer, the essentials." — plain text (no role)
- "$8 / month $96 billed yearly" — plain text (no role)
- **Pro Recommended For a busy studio. $24 / month $288 billed yearly Choose Pro, $24 per month, billed yearly**, column header
- "Pro Recommended" — plain text (no role)
- "For a busy studio." — plain text (no role)
- "$24 / month $288 billed yearly" — plain text (no role)
- **Choose Pro, $24 per month, billed yearly**, button
- **Business Teams and several studios. $60 / month $720 billed yearly Choose Business, $60 per month, billed yearly**, column header
- "Business" — plain text (no role)
- "Teams and several studios." — plain text (no role)
- "$60 / month $720 billed yearly" — plain text (no role)
- **Choose Business, $60 per month, billed yearly**, button
- **Only differences**, row
- **Only differences**, cell
- **Only differences**, switch
- "Only differences" — plain text (no role)
- **Galleries 10 50 Unlimited**, row
- **Galleries**, row header
- **10**, cell
- **50**, cell
- **Unlimited**, cell
- **Storage 50 GB 384 GB 2 TB**, row
- **Storage**, row header
- **50 GB**, cell
- **384 GB**, cell
- **2 TB**, cell
- **Client downloads Unlimited Unlimited Unlimited**, row
- **Client downloads**, row header
- **Client portal Included Included Included**, row
- **Client portal**, row header
- **Included**, cell
- **Archive retention About Archive retention 30 days 1 year Unlimited**, row
- **Archive retention About Archive retention**, row header
- "Archive retention" — plain text (no role)
- **About Archive retention**, button
- **30 days**, cell
- **1 year**, cell
- **Client proofing About Client proofing Not included Included Included**, row
- **Client proofing About Client proofing**, row header
- "Client proofing" — plain text (no role)
- **About Client proofing**, button
- **Not included**, cell
- **Print and web licenses About Print and web licenses Not included Included Included**, row
- **Print and web licenses About Print and web licenses**, row header
- "Print and web licenses" — plain text (no role)
- **About Print and web licenses**, button
- **Support Email Email and chat 24/7 priority**, row
- **Support**, row header
- **Email**, cell
- **Email and chat**, cell
- **24/7 priority**, cell
