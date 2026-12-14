import type { ComponentGuidelines } from '../../../docs/guidelines';

// Decorative pieces for presentational pages: no do / don't pairs.
export const landingFlourishesGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Presentational landing pages that want a voice (a café, a studio, a launch), after thunder-buns.com: pieces to build with, not a page.',
    'SectionEdge: the seam between two sections of different colours, torn (jagged), zigzag, wave or scallop. Paints `from` and lets `to` rise into it.',
    'BackdropWord: a giant pale word behind one block (an award, a number, a quote), each line across the full width.',
    'TickerStrip: one thin band of repeated words at the very top of the page (an offer, a launch). One per page.',
    'Doodle: two to four drawn marks (bolt, spark, squiggle, burst, arrow, loop) round a first-screen headline; they fly in once, one after another (`delay`).',
  ],
  whenNotToUse: [
    { text: 'Product screens and calm SaaS pages', instead: 'plain sections (SectionPanel)' },
    { text: 'A message the reader must see', instead: 'AnnouncementBar' },
    { text: 'A heading', instead: 'the section title; BackdropWord is decoration' },
  ],
  anatomy: [
    { part: 'SectionEdge', description: '16 / 32 / 56 px teeth that keep their proportions at any width; `flip` hangs them from the top.' },
    { part: 'BackdropWord', description: 'Wordmark per line in the text colour at 8% (`strength`), behind the block, clipped to it.' },
    { part: 'TickerStrip', description: 'a 36 px band, caps body-s, ✶ between items; inverse, primary or yellow.' },
    { part: 'Doodle', description: '64 px by default, accent colours (yellow, pink, orange), primary or ink; positioned by the page.' },
  ],
  doDont: [],
  a11y: [
    'All four are decoration: hidden from assistive tech (BackdropWord and TickerStrip copies), no meaning lives only in them.',
    'TickerStrip is a Marquee: it stops on hover and focus and has a pause button (WCAG 2.2.2); its words are read once.',
    'Doodles move once on scroll-in, never loop; with reduced motion they are simply there.',
    'BackdropWord sits at 8% of the text colour: it never competes with the text in front (that text keeps its own contrast).',
  ],
};
