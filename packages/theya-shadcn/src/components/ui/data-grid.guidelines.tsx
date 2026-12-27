import type { ComponentGuidelines } from '../../docs/guidelines';

export const dataGridGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Records people scan, sort, filter, select and act on: client portals, invoices, users, a file gallery.',
    'A row can link to its record (the whole row is the link) or carry its own actions.',
    'Large data: up to about 100,000 rows in the browser with `virtualized` and a height (`maxHeight` or `fillViewport`); only the rows in view are drawn. More than that, or data the browser should not hold: the controlled mode below.',
    'Controlled (server) mode: `manualSorting`, `manualFiltering`, `manualPagination` with `sorting` / `columnFilters` / `pagination` and their `on…Change`. The grid only emits state; the app fetches one page and passes `data` (that page) and `rowCount` (all matches). Reset to page 1 when the sort or a filter changes.',
  ],
  whenNotToUse: [
    { text: 'A few static rows', instead: 'Table' },
    { text: 'The details of one object', instead: 'DetailsGrid or DescriptionList' },
    { text: 'Cards with pictures', instead: 'a card grid' },
    { text: 'Hierarchical data', instead: 'Tree' },
  ],
  anatomy: [
    { part: 'Toolbar', description: 'DataGridToolbar through the toolbar render prop: select all, count, bulk actions, a filter.', optional: true },
    { part: 'Header', description: 'smallest heading size, uppercase, muted; sortable columns are buttons with a state icon.', optional: true },
    { part: 'Rows', description: 'heights from the density tokens (44 / 56 px by default); cells drawn with DataGridCell.' },
    { part: 'Footer', description: 'the pager on the right: Previous, page numbers, Next.', optional: true },
  ],
  doDont: [],
  a11y: [
    'Name the table with ariaLabel; the phone stack is a list with the same name.',
    'Pass getRowLabel: checkboxes, links and menus are then named after their row ("Select Golden hour"). Development builds warn without it.',
    'A row with a page is a real link on the primary cell; a clickable row without one is a tab stop that opens on Enter or Space (2.1.1).',
    'Sort state is announced on the header cell; icons are hidden.',
    'Focus never hides under the sticky header or pinned columns (2.4.11), and returns to the menu button after a keyboard close.',
    'When only part of the rows is in the DOM (a virtual window, a page), the table carries aria-rowcount with the full count and each row its aria-rowindex, so screen readers announce "row 5,002 of 100,001".',
  ],
};
