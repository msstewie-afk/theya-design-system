import type { ComponentGuidelines } from '../../docs/guidelines';

export const carouselGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'A set of similar, optional items seen one or a few at a time: templates, screenshots, product photos.',
    'Arrows, arrow keys, dragging and swiping all move it; dots jump to a slide.',
  ],
  whenNotToUse: [
    { text: 'Key messages or anything people must see: slides further along are rarely seen', instead: 'show it on the page' },
    { text: 'A few items that fit side by side', instead: 'a grid' },
  ],
  anatomy: [
    { part: 'Region', description: 'the named carousel; it takes focus for arrow keys.' },
    { part: 'Track and slides', description: 'slides set their width with a basis class; pass "2 of 6" as a slide\'s name when position matters.' },
    { part: 'Arrows', description: 'inside the canvas, so the page never widens below 360 px.', optional: true },
    { part: 'Dots', description: '8 px dots, the current one a 24 px pill; an on-dark variant for photos.', optional: true },
  ],
  doDont: [],
  a11y: [
    'The root is a region with the role description "carousel" and a name ("Carousel" when none is given); each slide is a group described as "slide".',
    'Slides out of view leave the tab and reading order; focus inside a leaving slide moves to the region first.',
    'When an arrow disables itself at the end, focus moves to the region instead of being lost.',
    'Dots are plain buttons in a "Slides" group, the current one marked current — not tabs, since there are no tab panels.',
    'Each dot has a 24 px tall hit area (2.5.8). The inactive dot in light theme is a documented 2.6:1 exception to 1.4.11.',
    'With reduced motion, scrolling is instant and the peek turn is off. No autoplay; if unavoidable, add a pause button.',
  ],
};
