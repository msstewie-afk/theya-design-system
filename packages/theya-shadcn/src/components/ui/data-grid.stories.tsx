import type { Meta, StoryObj } from '@storybook/react';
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
