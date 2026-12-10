# Kanban: screen-reader checklist

Generated from the Chromium accessibility tree by scripts/a11y-states.mjs. Do not edit.

Go through every step with the keyboard in VoiceOver + Safari (and NVDA + Chrome if you have it). For each step confirm:

1. Every control is announced with the listed name, role and state (wording differs between screen readers; the meaning must match).
2. The name is what a person needs — not the value, not an icon caption.
3. Changes are announced: opening, closing, selection, errors, loading.
4. Nothing extra is announced: hidden content, repeated names, decorative text.

Record the pass in a11y/manual.json (screenReader: reader, browser, date, result).

## Compact (`data-kanban--compact`)

### As rendered

- **Sprint board**, region
- **Backlog**, region
- **Backlog**, heading, level 3
- "3" — plain text (no role)
- **AE-142 Move the Selene portal to its new address**, button
- **AE-157 Proofing copy of Golden hour**, button
- **In progress**, region
- **In progress**, heading, level 3
- "4/3 — over the limit of 3" — plain text (no role)
- **AE-133 Retouch Moonrise over Othrys**, button
- **AE-139 Renew the commercial license for Helios**, button
- **AE-146 Limit downloads on the Isthmian Five gallery**, button
- **AE-148 Print proofs for Eos Portraits**, button
- **Review**, region
- **Review**, heading, level 3
- "1/2" — plain text (no role)
- **AE-128 Nightly copy of RAW files to Mnemosyne**, button
- **Done**, region
- **Done**, heading, level 3
- "2" — plain text (no role)
- **AE-120 Watermark on all client previews**, button
- **AE-124 Portal welcome page in the studio style**, button

## Default (`data-kanban--default`)

### As rendered

- **Sprint board**, region
- **Backlog**, region
- **Backlog**, heading, level 3
- "3" — plain text (no role)
- **AE-142 Medium Move the Selene portal to its new address Redirect old gallery links, then email clients the new portal link. 2 comments IH**, button
- **AE-157 Medium Proofing copy of Golden hour Duplicate the gallery with watermarked previews only. Oct 10**, button
- **In progress**, region
- **In progress**, heading, level 3
- "4/3 — over the limit of 3" — plain text (no role)
- **AE-133 High Retouch Moonrise over Othrys Match white balance across the 48 selects first. Oct 6 5 comments DE**, button
- **AE-139 High Renew the commercial license for Helios Oct 4 IH**, button
- **AE-146 Limit downloads on the Isthmian Five gallery 1 comments ES**, button
- **AE-148 Low Print proofs for Eos Portraits PL**, button
- **Review**, region
- **Review**, heading, level 3
- "1/2" — plain text (no role)
- **AE-128 Nightly copy of RAW files to Mnemosyne 3 comments MO**, button
- **Done**, region
- **Done**, heading, level 3
- "2" — plain text (no role)
- **AE-120 Watermark on all client previews ES**, button
- **AE-124 Portal welcome page in the studio style TM**, button

## Empty columns (`data-kanban--empty-columns`)

### As rendered

- **Sprint board**, region
- **Backlog**, region
- **Backlog**, heading, level 3
- "3" — plain text (no role)
- **AE-142 Medium Move the Selene portal to its new address Redirect old gallery links, then email clients the new portal link. 2 comments IH**, button
- **AE-157 Medium Proofing copy of Golden hour Duplicate the gallery with watermarked previews only. Oct 10**, button
- **In progress**, region
- **In progress**, heading, level 3
- "0/3 Drop a card here" — plain text (no role)
- **Review**, region
- **Review**, heading, level 3
- "0/2 Drop a card here" — plain text (no role)
- **Done**, region
- **Done**, heading, level 3
- "0 Drop a card here" — plain text (no role)

## Test: interactions (`data-kanban--test-interactions`)

### As rendered

- **Sprint board**, region
- **Backlog**, region
- **Backlog**, heading, level 3
- "2" — plain text (no role)
- **AE-157 Medium Proofing copy of Golden hour Duplicate the gallery with watermarked previews only. Oct 10**, button
- **In progress**, region
- **In progress**, heading, level 3
- "5/3 — over the limit of 3" — plain text (no role)
- **AE-142 Medium Move the Selene portal to its new address Redirect old gallery links, then email clients the new portal link. 2 comments IH**, button
- **AE-133 High Retouch Moonrise over Othrys Match white balance across the 48 selects first. Oct 6 5 comments DE**, button
- **AE-139 High Renew the commercial license for Helios Oct 4 IH**, button
- **AE-146 Limit downloads on the Isthmian Five gallery 1 comments ES**, button
- **AE-148 Low Print proofs for Eos Portraits PL**, button
- **Review**, region
- **Review**, heading, level 3
- "1/2" — plain text (no role)
- **AE-128 Nightly copy of RAW files to Mnemosyne 3 comments MO**, button
- **Done**, region
- **Done**, heading, level 3
- **AE-120 Watermark on all client previews ES**, button
- **AE-124 Portal welcome page in the studio style TM**, button
- **Cancelled. AE-151 Archive: keep originals 30 days instead of 7 returned to its place.**, polite announcement
- "Last move: t1 → In progress, position 1" — plain text (no role)

## With actions (`data-kanban--with-actions`)

### As rendered

- **Sprint board**, region
- **Backlog**, region
- **Backlog**, heading, level 3
- "3" — plain text (no role)
- **Add to Backlog**, button
- **AE-142 Medium Move the Selene portal to its new address Redirect old gallery links, then email clients the new portal link. 2 comments IH**, button
- **AE-157 Medium Proofing copy of Golden hour Duplicate the gallery with watermarked previews only. Oct 10**, button
- **Add card to Backlog**, button
- **In progress**, region
- **In progress**, heading, level 3
- "3/3" — plain text (no role)
- **Add to In progress**, button
- **AE-133 High Retouch Moonrise over Othrys Match white balance across the 48 selects first. Oct 6 5 comments DE**, button
- **AE-139 High Renew the commercial license for Helios Oct 4 IH**, button
- **AE-146 Limit downloads on the Isthmian Five gallery 1 comments ES**, button
- **Add card to In progress**, button
- **Review**, region
- **Review**, heading, level 3
- "0/2" — plain text (no role)
- **Add to Review**, button
- "No items" — plain text (no role)
- **Add card to Review**, button
- **Done**, region
- **Done**, heading, level 3
- "0" — plain text (no role)
- **Add to Done**, button
- **Add card to Done**, button
