import type { ComponentGuidelines } from '../../docs/guidelines';

export const routeTabsGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Page-level tabs people link to and come back to: a resource\'s Overview, Settings and Billing.',
    'The tab lives in a query parameter, so sharing the URL, reloading and Back all keep it.',
    'Without a router it uses the History API; with one, pass `navigate`. `useRouteTabs` gives the same logic for your own Tabs markup.',
  ],
  whenNotToUse: [
    { text: 'Tabs inside a dialog, popover or card', instead: 'Tabs' },
    { text: 'Two tab groups on one page sharing a parameter', instead: 'separate `param` names, or Tabs' },
  ],
  anatomy: [{ part: 'Tabs', description: 'list, triggers and panels exactly as in Tabs; only the value is driven by the URL.' }],
  doDont: [],
  a11y: [
    'Keyboard behaviour is that of Tabs.',
    'Arrow keys replace the history entry instead of adding one, so Back leaves the page rather than stepping through tabs.',
    'Opening a shared link lands on the right tab; focus stays at the start of the page.',
  ],
};
