import type { ComponentGuidelines } from '../../docs/guidelines';

export const tabNavGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Sections that are separate pages but read as one set of tabs: a shop\'s Candles, Workshops, Gift cards.',
    'Each item is a link with its own URL; the current page is underlined and marked for screen readers.',
  ],
  whenNotToUse: [
    { text: 'Panels on one page', instead: 'Tabs' },
    { text: 'A tab kept in the URL parameter of one page', instead: 'RouteTabs' },
    { text: 'The site\'s main menu', instead: 'NavigationMenu' },
  ],
  anatomy: [
    { part: 'TabNav', description: <>a <code>nav</code> landmark with a required <code>aria-label</code>; scrolls sideways over the Tabs hairline on narrow screens.</> },
    { part: 'TabNavLink', description: <>a link; <code>current</code> marks the page you are on; <code>asChild</code> renders your router&apos;s link.</> },
  ],
  doDont: [],
  a11y: [
    'Links, not tabs: Tab moves between them and Enter follows the link; no arrow-key roving.',
    'The current page has aria-current="page" as well as the underline and link colour, so it is not shown by colour alone.',
    'Inset focus ring, so the scrolling list never clips it.',
  ],
};
