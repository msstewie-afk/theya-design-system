import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { resetFocus, tabTo } from '../../test/keyboard';
import type { ColumnDef, RowSelectionState } from '@tanstack/react-table';
import { Archive, Refresh, Search, Trash } from 'iconoir-react';
import { DataGrid } from './data-grid';
import { DataGridCell } from './data-grid-cell';
import { DataGridToolbar, type DataGridBulkAction } from './data-grid-toolbar';
import { TextField } from './text-field';
import { dataGridToolbarGuidelines } from './data-grid-toolbar.guidelines';

interface Gallery {
  id: string;
  gallery: string;
  status: 'Published' | 'Expired' | 'Draft';
  studio: string;
}

const GALLERIES: Gallery[] = [
  { id: 'g1', gallery: 'Golden hour', status: 'Published', studio: 'Helios Studio' },
  { id: 'g2', gallery: 'Blue hour', status: 'Published', studio: 'Selene Weddings' },
  { id: 'g3', gallery: 'First light', status: 'Expired', studio: 'Eos Portraits' },
  { id: 'g4', gallery: 'Moonrise over Othrys', status: 'Draft', studio: 'Othrys Lodge' },
  { id: 'g5', gallery: 'Wide-shining', status: 'Published', studio: 'Studio L4' },
];

const TONE = { Published: 'success', Expired: 'danger', Draft: 'warning' } as const;

const columns: ColumnDef<Gallery, unknown>[] = [
  { accessorKey: 'gallery', header: 'Gallery', meta: { primary: true }, cell: ({ row }) => <DataGridCell value={row.original.gallery} /> },
  {
    accessorKey: 'status',
    header: 'Status',
    meta: { kind: 'status' },
    cell: ({ row }) => <DataGridCell kind="status" tone={TONE[row.original.status]} label={row.original.status} />,
  },
  { accessorKey: 'studio', header: 'Studio', cell: ({ row }) => <DataGridCell value={row.original.studio} /> },
];

const actions: DataGridBulkAction<Gallery>[] = [
  { label: 'Republish', icon: <Refresh />, onSelect: () => {} },
  { label: 'Archive', icon: <Archive />, onSelect: () => {} },
  { label: 'Delete', icon: <Trash />, tone: 'danger', onSelect: () => {} },
];

const meta: Meta<typeof DataGridToolbar> = {
  title: 'Data/DataGridToolbar',
  component: DataGridToolbar,
  tags: ['autodocs'],
  parameters: { guidelines: dataGridToolbarGuidelines },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[760px] max-w-full">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof DataGridToolbar>;

const selected = (...ids: string[]): RowSelectionState => Object.fromEntries(ids.map((id) => [id, true]));

function Grid({ initial = {}, maxVisible }: { initial?: RowSelectionState; maxVisible?: number }) {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>(initial);
  return (
    <DataGrid
      columns={columns}
      data={GALLERIES}
      getRowId={(g) => g.id}
      getRowLabel={(g) => g.gallery}
      ariaLabel="Galleries"
      enableSelection
      selectAll="toolbar"
      rowSelection={rowSelection}
      onRowSelectionChange={setRowSelection}
      toolbar={(table) => (
        <DataGridToolbar
          table={table}
          actions={actions}
          maxVisible={maxVisible}
        >
          <TextField
            aria-label="Filter galleries"
            placeholder="Filter galleries…"
            leftIcon={<Search />}
            widthSize="full"
            className="sm:max-w-xs"
            onChange={(e) => table.getColumn('gallery')?.setFilterValue(e.target.value)}
          />
        </DataGridToolbar>
      )}
    />
  );
}

export const Default: Story = { render: () => <Grid /> };

export const Selected: Story = { render: () => <Grid initial={selected('g1', 'g3')} /> };

export const Overflow: Story = { render: () => <Grid initial={selected('g1', 'g3', 'g5')} maxVisible={2} /> };

export const NarrowOverflow: Story = {
  render: () => (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Grid initial={selected('g1')} />
    </div>
  ),
};

export const TestInteractions: Story = {
  render: () => <Grid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('checkbox', { name: /select all/i }));
    await expect(canvas.getByText('5 selected')).toBeInTheDocument();
  },
};

/**
 * Keyboard walk (2.1.1, 2.1.2, 2.4.3): Tab to a row checkbox, Space ticks it and focus stays; the bulk actions are one
 * tab stop (toolbar, arrows between actions); clearing the selection puts focus on the select-all checkbox; Shift+Tab
 * walks back out without a trap.
 */
export const TestKeyboard: Story = {
  tags: ['!autodocs'],
  render: () => <Grid />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const row = c.getByRole('checkbox', { name: /golden hour/i });

    resetFocus();
    await tabTo(row);
    await userEvent.keyboard(' ');
    await expect(row).toHaveAttribute('aria-checked', 'true');
    await expect(row).toHaveFocus();
    await expect(await c.findByText('1 selected')).toBeInTheDocument();

    // Bulk actions: one tab stop, arrows move between them
    const toolbar = c.getByRole('toolbar', { name: /bulk actions/i });
    const first = within(toolbar).getByRole('button', { name: 'Republish' });
    await tabTo(first, { shift: true });
    await userEvent.keyboard('{ArrowRight}');
    await expect(within(toolbar).getByRole('button', { name: 'Archive' })).toHaveFocus();

    // Clear selection: focus lands on the select-all checkbox, not on the body
    const clear = c.getByRole('button', { name: /clear selection/i });
    await tabTo(clear);
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(c.queryByText('1 selected')).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(c.getByRole('checkbox', { name: /select all/i })));

    // Walk back out to the filter field without getting stuck
    await tabTo(c.getByRole('textbox', { name: 'Filter galleries' }), { shift: true });
  },
};
