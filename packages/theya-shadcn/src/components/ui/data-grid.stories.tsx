import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useEffect, useRef, useState } from 'react';
import { testOnly } from '../../lib/test-only';
import type { ColumnDef } from '@tanstack/react-table';
import { DataGrid } from './data-grid';
import { DataGridCell } from './data-grid-cell';
import { DataGridToolbar } from './data-grid-toolbar';
import { Chip } from './chip';
import { dataGridGuidelines } from './data-grid.guidelines';

interface Gallery {
  id: string;
  gallery: string;
  owner: string;
  status: 'Active' | 'Paused';
  studio: string;
  photos: number;
}

const GALLERIES: Gallery[] = [
  { id: 'g1', gallery: 'Golden hour', owner: 'thea@aether.photo', status: 'Active', studio: 'Helios Studio', photos: 248 },
  { id: 'g2', gallery: 'First light', owner: 'elio@aether.photo', status: 'Active', studio: 'Eos Portraits', photos: 132 },
  { id: 'g3', gallery: 'Moonrise over Othrys', owner: 'mina@aether.photo', status: 'Paused', studio: 'Othrys Lodge', photos: 74 },
  { id: 'g4', gallery: 'Blue hour', owner: 'selin@aether.photo', status: 'Active', studio: 'Selene Weddings', photos: 186 },
];

const tail: ColumnDef<Gallery, unknown>[] = [
  {
    accessorKey: 'status',
    header: 'Status',
    meta: { kind: 'status' },
    cell: ({ row }) => <DataGridCell kind="status" tone={row.original.status === 'Active' ? 'success' : 'warning'} label={row.original.status} />,
  },
  { accessorKey: 'studio', header: 'Studio', cell: ({ row }) => <DataGridCell value={row.original.studio} /> },
  {
    accessorKey: 'photos',
    header: 'Photos',
    meta: { align: 'right' },
    cell: ({ row }) => <DataGridCell value={<span className="tabular-nums">{row.original.photos}</span>} />,
  },
];

const columns: ColumnDef<Gallery, unknown>[] = [
  { accessorKey: 'gallery', header: 'Gallery', meta: { primary: true }, cell: ({ row }) => <DataGridCell kind="primary" value={row.original.gallery} /> },
  ...tail,
];

const twoLineColumns: ColumnDef<Gallery, unknown>[] = [
  {
    accessorKey: 'gallery',
    header: 'Gallery',
    meta: { primary: true },
    cell: ({ row }) => <DataGridCell kind="primary" value={row.original.gallery} secondary={row.original.owner} secondaryMono />,
  },
  ...tail,
];

const meta: Meta<typeof DataGrid<Gallery>> = {
  title: 'Data/DataGrid',
  component: DataGrid,
  tags: ['autodocs'],
  parameters: { guidelines: dataGridGuidelines },
};
export default meta;
type Story = StoryObj<typeof DataGrid<Gallery>>;

const base = {
  columns,
  data: GALLERIES,
  getRowId: (g: Gallery) => g.id,
  getRowLabel: (g: Gallery) => g.gallery,
  ariaLabel: 'Galleries',
};

export const Basic: Story = { render: () => <DataGrid {...base} /> };

export const ClickableRows: Story = { render: () => <DataGrid {...base} onRowClick={() => {}} /> };

export const TwoLineRows: Story = { render: () => <DataGrid {...base} columns={twoLineColumns} /> };

export const WithSelectionAndRowMenu: Story = {
  render: () => (
    <DataGrid
      {...base}
      enableSelection
      selectAll="toolbar"
      toolbar={(table) => <DataGridToolbar table={table} />}
      rowMenu={{
        items: [
          { id: 'open', label: 'Open', onSelect: () => {} },
          { id: 'archive', label: 'Archive', onSelect: () => {} },
        ],
      }}
    />
  ),
};

// Pinned columns are declared out of place on purpose (Gallery after Status,
// Photos in the middle): the grid moves each to its side in the DOM, so the
// reading order matches what is seen (1.3.2, 2.4.3). A narrow frame makes the
// middle scroll between the pinned sides.
const pinnedColumns: ColumnDef<Gallery, unknown>[] = [
  tail[0],
  { ...columns[0], meta: { primary: true, pin: 'left' } },
  { accessorKey: 'owner', header: 'Owner', cell: ({ row }) => <DataGridCell value={row.original.owner} mono /> },
  { ...tail[2], meta: { align: 'right', pin: 'right' } },
  tail[1],
];

export const PinnedColumns: Story = {
  render: () => (
    // 720: the pins take 450px (select + gallery, photos + menu); at 560 the 110px between them could never show a
    // 150px column whole, so the owner email was always partly under a pin (#148).
    <div style={{ maxWidth: 720 }}>
      <DataGrid
        {...base}
        columns={pinnedColumns}
        enableSelection
        pinSelection
        rowMenu={{ items: [{ id: 'open', label: 'Open', onSelect: () => {} }] }}
      />
    </div>
  ),
};

export const PagedColumns: Story = { render: () => <DataGrid {...base} mobileLayout="paged" /> };

export const Loading: Story = { render: () => <DataGrid {...base} data={[]} loading skeletonRows={4} /> };

export const EmptyState: Story = { render: () => <DataGrid {...base} data={[]} emptyMessage="No galleries yet." /> };

// Narrow columns with long titles: "Open tickets" and "Client since" wrap.
const narrowColumns: ColumnDef<Gallery, unknown>[] = [
  { accessorKey: 'gallery', header: 'Gallery', meta: { primary: true }, cell: ({ row }) => <DataGridCell kind="primary" value={row.original.gallery} /> },
  { accessorKey: 'photos', header: 'Open tickets', size: 96, meta: { align: 'right' }, cell: ({ row }) => <DataGridCell value={<span className="tabular-nums">{row.original.photos}</span>} /> },
  { accessorKey: 'studio', header: 'Client since', size: 96, enableSorting: false, cell: ({ row }) => <DataGridCell value={row.original.studio} /> },
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => <DataGridCell kind="status" tone={row.original.status === 'Active' ? 'success' : 'warning'} label={row.original.status} /> },
];

/**
 * Select-all in the header and titles that wrap: the header box sits over the row boxes, and a
 * wrapped title keeps its first line and chevron on the other headers' line (issue #112).
 */
export const HeaderSelectAllWrappedTitles: Story = {
  name: 'Select all in header, wrapped titles',
  render: () => <DataGrid {...base} columns={narrowColumns} enableSelection selectAll="header" />,
  play: testOnly(async ({ canvasElement }) => {
    const boxes = () => [...canvasElement.querySelectorAll('button[role=checkbox]')] as HTMLElement[];
    await waitFor(() => expect(boxes().length).toBeGreaterThan(1));
    const [head, row] = boxes();
    await expect(Math.abs(head.getBoundingClientRect().left - row.getBoundingClientRect().left)).toBeLessThanOrEqual(1);
    // Every header's first text line starts at the same y (no header row in the phone list).
    if (!canvasElement.querySelector('thead th')) return;
    const firstLines = [...canvasElement.querySelectorAll('thead th')]
      .map((th) => {
        const walker = document.createTreeWalker(th, NodeFilter.SHOW_TEXT);
        let n: Node | null;
        while ((n = walker.nextNode())) {
          if (!n.textContent?.trim() || (n.parentElement && n.parentElement.closest('.sr-only'))) continue;
          const r = document.createRange();
          r.selectNodeContents(n);
          return Math.round(r.getClientRects()[0]?.top ?? NaN);
        }
        return NaN;
      })
      .filter(Number.isFinite);
    await expect(firstLines.length).toBeGreaterThanOrEqual(3);
    await expect(Math.max(...firstLines) - Math.min(...firstLines)).toBeLessThanOrEqual(1);
  }),
};

// ---------------------------------------------------------------------------
// Lumendesk notes (issue #164): a hosting clients list.
// ---------------------------------------------------------------------------

interface Client {
  id: string;
  name: string;
  email: string;
  plan: string;
  state: 'Active' | 'Overdue' | 'Closed';
  overdue?: string;
  domains: number;
}

const CLIENTS: Client[] = Array.from({ length: 23 }, (_, i) => {
  const names = ['Helios Studio', 'Eos Portraits', 'Othrys Lodge', 'Selene Weddings', 'Kallisto Print', 'Nyx Records', 'Astraea Legal'];
  const state = (['Active', 'Overdue', 'Active', 'Closed', 'Active', 'Overdue', 'Active'] as const)[i % 7];
  return {
    id: `c${i + 1}`,
    name: `${names[i % 7]}${i >= 7 ? ` ${Math.floor(i / 7) + 1}` : ''}`,
    email: `billing@${names[i % 7].toLowerCase().replace(/ /g, '-')}.example`,
    plan: i % 3 === 0 ? 'Business, yearly' : 'Starter',
    state,
    overdue: state === 'Overdue' ? `Overdue ${(i % 5) * 7 + 2} d` : undefined,
    domains: (i * 7) % 12,
  };
});

const clientColumns: ColumnDef<Client, unknown>[] = [
  {
    accessorKey: 'name',
    header: 'Client',
    meta: { primary: true },
    cell: ({ row }) => <DataGridCell kind="primary" value={row.original.name} secondary={row.original.email} secondaryMono />,
  },
  { accessorKey: 'plan', header: 'Plan', cell: ({ row }) => <DataGridCell value={row.original.plan} /> },
  {
    accessorKey: 'state',
    header: 'State',
    meta: { kind: 'badge' },
    cell: ({ row }) => (
      <DataGridCell kind="badge" tone={row.original.state === 'Active' ? 'success' : row.original.state === 'Overdue' ? 'danger' : 'neutral'} label={row.original.overdue ?? row.original.state} />
    ),
  },
  {
    accessorKey: 'domains',
    header: 'Domains',
    meta: { align: 'right' },
    cell: ({ row }) => <DataGridCell value={<span className="tabular-nums">{row.original.domains}</span>} />,
  },
];

const clientBase = {
  columns: clientColumns,
  data: CLIENTS,
  getRowId: (c: Client) => c.id,
  getRowLabel: (c: Client) => c.name,
  ariaLabel: 'Clients',
  columnSizing: 'content' as const,
  pageSize: 5,
  pageSizeOptions: [5, 10, 25],
  rowMenu: { items: [{ id: 'open', label: 'Open client', onSelect: () => {} }, { id: 'invoice', label: 'Send invoice', onSelect: () => {} }] },
};

/** Middle of an element's first text line (or of the element when it has no text). */
function firstLineMiddle(el: Element): number {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
  const text = walker.nextNode();
  if (!text) {
    const r = el.getBoundingClientRect();
    return r.top + r.height / 2;
  }
  const range = document.createRange();
  range.selectNodeContents(text);
  const rect = range.getClientRects()[0];
  return rect.top + rect.height / 2;
}

/**
 * Two-line rows with single-line cells: the plan, the badge, the count, the
 * checkbox and the row menu sit on the row's vertical centre (they belong to
 * the whole row); the client name and its status dot keep their line and the
 * contact hangs below (Мария, 27.12). Badges are md (the row's 15px text).
 * Columns are as wide as their content ("Overdue 23 d" never wraps); the
 * client column takes the rest. "Rows per page" and the range share the pager's line.
 */
export const ClientsFirstLineAligned: Story = {
  name: 'Clients: row-centred cells, content columns, rows per page',
  render: () => <DataGrid {...clientBase} enableSelection />,
  play: testOnly(async ({ canvasElement }) => {
    // Footer: rows per page and the range (any width).
    await expect(canvasElement.textContent).toContain('Rows per page');
    await expect(canvasElement.textContent).toContain('1–5 of 23');
    // Below 640px rows are stacked cards: no row line to align to.
    if (window.innerWidth < 640) return;
    const row = canvasElement.querySelector('tbody tr')!;
    const cells = Array.from(row.querySelectorAll<HTMLElement>('[data-kind]'));
    const primary = cells.find((c) => c.dataset.kind === 'primary')!;
    // Single-line cells, the checkbox and the menu: on the row's centre.
    const rr = row.getBoundingClientRect();
    const rowMid = rr.top + rr.height / 2;
    for (const kind of ['text', 'badge', 'selector', 'menu']) {
      const cell = cells.find((c) => c.dataset.kind === kind);
      if (!cell) continue;
      const target = kind === 'selector' || kind === 'menu' ? cell.querySelector('button')! : kind === 'badge' ? cell.querySelector('[data-slot=badge], span')! : cell;
      const mid = kind === 'text' ? firstLineMiddle(cell) : target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2;
      await expect(Math.abs(mid - rowMid)).toBeLessThanOrEqual(1);
    }
    // The client name stays above the centre, its contact below.
    await expect(firstLineMiddle(primary.querySelector('[data-stack]')!)).toBeLessThan(rowMid - 4);
    // Checkbox column: 20px each side of the box.
    const box = cells.find((c) => c.dataset.kind === 'selector')!;
    const td = box.closest('td')!.getBoundingClientRect();
    const b = box.querySelector('button')!.getBoundingClientRect();
    await expect(Math.round(b.left - td.left)).toBe(20);
    await expect(Math.round(td.right - b.right)).toBe(20);
    // Content columns: badge labels never wrap.
    for (const badge of canvasElement.querySelectorAll<HTMLElement>('[data-kind=badge]')) {
      await expect(badge.getBoundingClientRect().height).toBeLessThanOrEqual(64);
      await expect(badge.scrollWidth).toBeLessThanOrEqual(badge.clientWidth + 1);
    }
  }),
};

/** The same list without selection: the first column starts at the frame's 16px. */
export const ClientsWithoutSelection: Story = {
  name: 'Clients: without selection',
  render: () => <DataGrid {...clientBase} />,
};

/** One page only: the pager hides, rows per page and the range stay. */
export const ClientsOnePage: Story = {
  name: 'Clients: one page, rows per page stays',
  render: () => <DataGrid {...clientBase} data={CLIENTS.slice(0, 4)} />,
  play: testOnly(async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('nav')).toBeNull();
    await expect(canvasElement.textContent).toContain('1–4 of 4');
  }),
};

/** `density` per grid: a compact and an airy list on one page, the page itself at default. */
export const DensityPerGrid: Story = {
  name: 'Density per grid',
  render: () => (
    <div className="flex flex-col gap-8">
      <DataGrid {...clientBase} density="compact" ariaLabel="Clients, compact" pageSizeOptions={undefined} />
      <DataGrid {...clientBase} density="comfortable" ariaLabel="Clients, comfortable" pageSizeOptions={undefined} />
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    if (window.innerWidth < 640) return; // stacked cards on a phone
    const [compact, airy] = Array.from(canvasElement.querySelectorAll('tbody')).map((b) => b.querySelector('tr')!.getBoundingClientRect().height);
    // Two-line rows: 48 compact, 64 comfortable.
    await expect(Math.round(compact)).toBe(48);
    await expect(Math.round(airy)).toBe(64);
  }),
};

/**
 * Controlled pagination with a filter (#202): the page lives in the parent,
 * which resets it to 0 when the filter changes and stores whatever the grid
 * reports — with no equality guard of its own, as in the Lumendesk case. The
 * grid reports only real page changes and doesn't auto-reset a controlled
 * page, so a filter click is a handful of renders, not a loop; a page past
 * the end after filtering steps back to the last page.
 */
function ControlledPaginationDemo() {
  const renders = useRef(0);
  renders.current += 1;
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [page, setPage] = useState({ pageIndex: 0, pageSize: 5 });
  useEffect(() => setPage((p) => ({ ...p, pageIndex: 0 })), [overdueOnly]);
  const rows = overdueOnly ? CLIENTS.filter((c) => c.state === 'Overdue') : CLIENTS;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Chip pressed={overdueOnly} onPressedChange={setOverdueOnly}>
          Overdue only
        </Chip>
        <span data-testid="renders" className="sr-only">
          {renders.current}
        </span>
      </div>
      <DataGrid {...clientBase} data={rows} pagination={page} onPaginationChange={setPage} />
    </div>
  );
}

export const ControlledPagination: Story = {
  name: 'Controlled pagination + filter (no loop)',
  render: () => <ControlledPaginationDemo />,
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const renders = () => Number(canvasElement.querySelector('[data-testid=renders]')!.textContent);
    // Go to the last page, then filter: 7 overdue rows fit on 2 pages.
    await userEvent.click(canvas.getByRole('button', { name: 'Go to page 5' }));
    await waitFor(() => expect(canvasElement.textContent).toContain('21–23 of 23'));
    const before = renders();
    await userEvent.click(canvas.getByRole('button', { name: 'Overdue only' })); // real pointer events
    await new Promise((r) => setTimeout(r, 600));
    // A filter click settles in a few renders (the case looped thousands of times).
    await expect(renders() - before).toBeLessThan(10);
    await expect(canvasElement.textContent).toContain('1–5 of 7');
  }),
};
