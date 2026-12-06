import type { ComponentGuidelines } from '../../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs (doDont stays empty and the section is skipped).
export const productCollageGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    "The hero picture of a product landing: two to four real UI cards floating over a photo or the theme's gradient.",
    'Inside Hero (media slot) or FeatureSplit, in place of a flat screenshot.',
    'Give the cards different depths (0.2 to 1) so they part while the page scrolls.',
    'Group, do not scatter: one larger anchor card and one or two smaller satellites. A satellite covers a corner of the anchor (20–40% on one axis) and sticks out past its edge; sizes differ by 15–30%.',
    'On a photo, place the cards for that picture: on its empty parts, flowing towards the subject. They may cover a desk or a shoulder, never a face.',
  ],
  whenNotToUse: [
    { text: 'A whole app screen', instead: 'DeviceFrame' },
    { text: 'Many small images', instead: 'MarqueeColumns or a gallery' },
  ],
  anatomy: [
    { part: 'Ground', description: "a photo, or (no image) the theme's gradient with its blooms; the 5xl radius." },
    { part: 'Collage item', description: 'a card placed by x / y / width in % of the ground; depth sets its scroll drift.' },
  ],
  doDont: [],
  a11y: [
    'The cards rise in one after another when the collage scrolls into view; with reduced motion they are there at once and do not drift.',
    'For a screen reader the whole collage is one image named by `label` (default: the locale\'s "Product screenshot"); say what the shot shows when it matters. `label={false}` hides a purely decorative collage.',
    'The cards inside are a picture of the product, not a working UI: they are inert — Tab never stops on their buttons and they are not read one by one (Maria, 01.12, option A).',
    'Keep the order of the items meaningful anyway: on a narrow screen they stack in that order; put the most telling card first.',
    'Under 512px the cards stack in reading order; hideNarrow drops the extras so the stack stays short.',
  ],
};
