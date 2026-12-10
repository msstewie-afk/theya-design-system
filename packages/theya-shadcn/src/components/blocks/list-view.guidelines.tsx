import type { ComponentGuidelines } from '../../docs/guidelines';

export const listViewGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'An index screen of records: search, facet filters, bulk actions and a row menu in one ready block.',
    'Without columns and data it renders a seeded list of a team’s users.',
  ],
  whenNotToUse: [
    { text: 'A table with no search or actions', instead: 'DataGrid' },
    { text: 'A light list of settings or notifications', instead: 'ListItem' },
  ],
  anatomy: [
    { part: 'Toolbar', description: 'the result count (or select all with a selection) and one search filter for text and facets.' },
    { part: 'Grid', description: 'DataGrid with the given columns; a row menu when row actions are set.' },
    { part: 'Empty state', description: 'explains why nothing is shown; after a search or filter it offers Clear filters.' },
  ],
  doDont: [],
  a11y: [
    'The table and the search are named from the noun: "Users", "Search users…" (2.4.6).',
    'The result count is a polite live region (4.1.3).',
    'The row label reaches the selection checkboxes and the menu: "Select Dana", "Actions for Dana".',
    'Enter in the search keeps the query: it filters as it is typed and makes no chip.',
  ],
};
