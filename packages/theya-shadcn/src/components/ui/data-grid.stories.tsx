import type { Meta, StoryObj } from '@storybook/react';
import { expect, waitFor } from '@storybook/test';
import { testOnly } from '../../lib/test-only';
import type { ColumnDef } from '@tanstack/react-table';
import { DataGrid } from './data-grid';
import { DataGridCell } from './data-grid-cell';
import { DataGridToolbar } from './data-grid-toolbar';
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
