# Sections: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## CTA band (`patterns-landing-sections--cta`)

### As rendered

- **Every page you saved, one search away.**, region
- **Every page you saved, one search away.**, heading, level 2
- "Every page you saved," — plain text (no role)
- "one search away." — plain text (no role)
- **Start free**, button
- **See pricing**, button
- "Free for one person. Mac, Windows, iPhone and Android." — plain text (no role)

## CTA in a band (`patterns-landing-sections--cta-in-a-band`)

### As rendered

- **You have a library now. Use it.**, region
- **You have a library now. Use it.**, heading, level 2
- **Start free**, button
- "No card needed." — plain text (no role)

## FAQ, accordion (`patterns-landing-sections--faq-accordion`)

### As rendered

- **Questions, answered**, region
- **Questions, answered**, heading, level 2
- "Anything else: write to us from the app, a person answers." — plain text (no role)
- **Can I bring my bookmarks from Chrome?**, heading, level 3
- **Can I bring my bookmarks from Chrome?**, button
- **What happens to a page that disappears?**, heading, level 3
- **What happens to a page that disappears?**, button
- **Who can see my library?**, heading, level 3
- **Who can see my library?**, button
- **Is there a free plan?**, heading, level 3
- **Is there a free plan?**, button, expanded
- "Free for one person, with unlimited links. Teams pay per member and get shared folders and rules." — plain text (no role)
- **Does it work offline?**, heading, level 3
- **Does it work offline?**, button

## FAQ, chat (`patterns-landing-sections--faq-chat`)

### As rendered

- **Questions, answered**, region
- **Questions, answered**, heading, level 2
- (no name), tab list
- **Can I bring my bookmarks from Chrome?**, tab
- **What happens to a page that disappears?**, tab
- **Who can see my library?**, tab, selected
- **Is there a free plan?**, tab
- **Does it work offline?**, tab
- **Who can see my library?**, tabpanel

## Testimonial (`patterns-landing-sections--testimonial`)

### As rendered

- (no name), article
- **LB Lea Brandt Head of research, Northwind**, figure
- "I used to lose an afternoon a week hunting for sources. Now I type a word I remember from the page and it is there." — plain text (no role)
- "LB Lea Brandt Head of research, Northwind" — plain text (no role)
- "less time finding a source" — plain text (no role)
- "90%" — plain text (no role)
- "links moved over in a day" — plain text (no role)
- "3,400" — plain text (no role)
