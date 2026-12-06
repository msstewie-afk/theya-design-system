import type { ComponentGuidelines } from '../../../docs/guidelines';

// Patterns are whole sections: no do / don't pairs.
export const teamGridGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: ['The people behind a product, studio or workshop: an About page, a "who makes it" section.'],
  whenNotToUse: [
    { text: 'Quotes from customers', instead: 'QuoteCard / TestimonialCase' },
    { text: 'A directory people search and filter', instead: 'DataTable or a list with Filter' },
  ],
  anatomy: [
    { part: 'Head', description: 'eyebrow, title, description; an action (jobs) at the end.' },
    { part: 'Member', description: 'a 4 : 5 portrait (or initials), name, role, an optional line.' },
  ],
  doDont: [],
  a11y: [
    'A list of members; each name is a heading (h3) under the section title.',
    'Portraits are decorative (alt ""): the name says who it is.',
    'With href the whole card is one link, named by the name only; the focus ring draws round the card.',
  ],
};
