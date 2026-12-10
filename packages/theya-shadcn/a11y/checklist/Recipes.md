# Recipes: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## App, restrained (`patterns-landing-recipes--app-restrained`)

### As rendered

- (no name), banner
- **Skip to content**, link
- "PlateCovery" — plain text (no role)
- **Get the app**, button
- (no name), main
- "Recipes for recovery" — plain text (no role)
- **Gentle food for the weeks after surgery**, heading, level 1
- "Recipes sorted by recovery stage, with times, swaps and a shopping list. Check with your care team what fits your recovery." — plain text (no role)
- **App Store**, button
- **Google Play**, button
- "Free on iPhone and Android" — plain text (no role)
- (no name), article
- "Today" — plain text (no role)
- (no name), list
- **Rice congee with ginger 25 min Soft**, list item
- **Poached chicken, carrots 30 min Soft**, list item
- **Banana oat smoothie 5 min Liquid**, list item
- "Your stage" — plain text (no role)
- **Week 1–2 Clear and full liquids Now**, list item
- **Week 3–4 Soft, low fibre Next**, list item
- **Week 5+ Back to your usual food**, list item
- "Shopping list" — plain text (no role)
- **White rice 500 g**, list item
- **Chicken breast 2**, list item
- **Carrots 4**, list item
- **Why**, region
- "Eating well after surgery should not mean reading forums at midnight." — plain text (no role)
- **How it works**, region
- (no name), list item
- "01" — plain text (no role)
- **A plan for each stage**, heading, level 2
- "Tell the app where you are in recovery, and it shows only the recipes that fit: liquids first, then soft food, then your usual meals." — plain text (no role)
- "02" — plain text (no role)
- **Three gentle meals a day**, heading, level 2
- "Short recipes with plain ingredients, cooking times and what to swap when something does not agree with you." — plain text (no role)
- "03" — plain text (no role)
- **One list for the shop**, heading, level 2
- "Pick the week’s recipes and the shopping list writes itself, grouped the way the supermarket is." — plain text (no role)
- **In numbers**, region
- "recipes, sorted by stage" — plain text (no role)
- "240+" — plain text (no role)
- "stages, from liquids to usual food" — plain text (no role)
- "3" — plain text (no role)
- "average cooking time" — plain text (no role)
- "15 min" — plain text (no role)
- **A story**, region
- **AK Anna K. Six weeks after surgery**, figure
- "The first weeks I was afraid to eat anything. Having a short list of what fits my stage took that fear away." — plain text (no role)
- "AK Anna K. Six weeks after surgery" — plain text (no role)
- **Questions**, region
- **Questions**, heading, level 2
- **Is this medical advice?**, heading, level 3
- **Is this medical advice?**, button
- **Which surgeries is it for?**, heading, level 3
- **Which surgeries is it for?**, button
- **Does it cost anything?**, heading, level 3
- **Does it cost anything?**, button
- **Start with today’s three meals**, region
- **Start with today’s three meals**, heading, level 2
- "Free on iPhone and Android." — plain text (no role)
- (no name), content info
- "Gentle food for recovery." — plain text (no role)
- **Footer**, navigation
- **App**, heading, level 2
- **App**, list
- **Recipes**, link
- **Stages**, link
- **Pricing**, link
- **Company**, heading, level 2
- **Company**, list
- **About**, link
- **Contact**, link
- "© 2026 PlateCovery" — plain text (no role)
- **Terms**, link
- **Privacy**, link
