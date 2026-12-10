# CodeBlock: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## File name bar (`code-codeblock--file-name-bar`)

### As rendered

- "tailwind.config.ts ts" — plain text (no role)
- **Copy code**, button
- "export default { darkMode: [\"selector\", '[data-theme=\"dark\"]'], content: [\"./app/**/*.{ts,tsx}\"], }" — plain text (no role)

## Plain (`code-codeblock--plain`)

### As rendered

- **Copy code**, button
- "pnpm add @radix-ui/react-dialog pnpm add iconoir-react" — plain text (no role)

## Wide code (`code-codeblock--wide-code`)

### As rendered

- "export.sh bash" — plain text (no role)
- **Copy code**, button
- "aether export --gallery moonrise-over-othrys --preset web-2048 --format jpg --quality 88 --watermark selene --token $AETHER_TOKEN" — plain text (no role)

## Without copy button (`code-codeblock--without-copy-button`)

### As rendered

- "GET /v2/galleries/golden-hour/photos" — plain text (no role)
