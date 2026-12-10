import type { ComponentGuidelines } from '../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs.
export const activityHistoryGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['An activity log people search and filter: who did what, to what, and when.', 'Every prop is optional; it renders a seeded log on its own.'],
  whenNotToUse: [{ text: 'A short feed of recent events on a dashboard', instead: 'Timeline' }],
  anatomy: [
    { part: 'Filters', description: 'search, a multi-select of categories and a date range, each with a visible label beside it; "Clear filters" appears once any is set. No category filter in an empty log.' },
    { part: 'Table', description: 'When (UTC time), Event (category icon, action, badge, target), Actor, Source IP (mono). On a phone, Actor and IP move into the event cell.' },
    { part: 'Count', description: '"N events", or "N events match your filters" while filtering, announced when it changes; "Loading events…" while loading.' },
  ],
  doDont: [],
  a11y: [
    'A category is an icon plus a text badge, never colour alone (1.4.1).',
    'The category filter keeps a visible label: its placeholder disappears after the first pick (3.3.2).',
    'After clearing, focus moves to search: both clear buttons unmount (2.4.3).',
    'Times use a fixed locale and UTC, so server and client render the same text.',
  ],
};
