import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ColumnDef, ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table';
import { DataGrid } from './data-grid';
import { DataGridCell } from './data-grid-cell';
import { DataGridToolbar } from './data-grid-toolbar';
import { Chip } from './chip';
import { dataGridGuidelines } from './data-grid.guidelines';

/**
 * DataGrid with large data (issue #200): 100,000 rows kept in the browser and
 * virtualized, pinned columns with a sticky header, and a controlled mode where
 * sorting, filtering and paging happen on a (simulated) server.
 */

interface Server {
  id: string;
  host: string;
  owner: string;
  region: string;
  status: 'Running' | 'Stopped' | 'Degraded';
  plan: string;
  cpu: number;
  disk: number;
  created: string;
}

const REGIONS = ['eu-central', 'eu-west', 'us-east', 'us-west', 'ap-south', 'ap-east'];
const PLANS = ['Starter', 'Business', 'Pro', 'Enterprise'];
const OWNERS = ['thea', 'elio', 'mina', 'selin', 'arin', 'noor', 'kaya', 'otto', 'lena', 'ravi'];
const STATUS: Server['status'][] = ['Running', 'Running', 'Running', 'Stopped', 'Degraded'];

/** Deterministic rows: the same index always gives the same server (stable screenshots and tests). */
function makeServers(count: number): Server[] {
  const out: Server[] = new Array(count);
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let i = 0; i < count; i++) {
    const owner = OWNERS[i % OWNERS.length];
    out[i] = {
      id: `s${i + 1}`,
      host: `node-${String(i + 1).padStart(6, '0')}.lumen.host`,
      owner: `${owner}@lumen.host`,
      region: REGIONS[Math.floor(rnd() * REGIONS.length)],
      status: STATUS[Math.floor(rnd() * STATUS.length)],
      plan: PLANS[Math.floor(rnd() * PLANS.length)],
      cpu: Math.round(rnd() * 100),
      disk: Math.round(rnd() * 2000),
      created: new Date(Date.UTC(2020, 0, 1) + Math.floor(rnd() * 2000) * 86400000).toISOString().slice(0, 10),
    };
  }
  return out;
}

const TONE = { Running: 'success', Stopped: 'neutral', Degraded: 'warning' } as const;

const columns: ColumnDef<Server, unknown>[] = [
  {
    accessorKey: 'host',
    header: 'Host',
    size: 240,
    meta: { primary: true, pin: 'left' },
    cell: ({ row }) => <DataGridCell kind="primary" value={row.original.host} />,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 140,
    meta: { kind: 'status' },
    cell: ({ row }) => <DataGridCell kind="status" tone={TONE[row.original.status]} label={row.original.status} />,
  },
  { accessorKey: 'owner', header: 'Owner', size: 200, cell: ({ row }) => <DataGridCell kind="mono" value={row.original.owner} /> },
  { accessorKey: 'region', header: 'Region', size: 140, cell: ({ row }) => <DataGridCell value={row.original.region} /> },
  { accessorKey: 'plan', header: 'Plan', size: 140, cell: ({ row }) => <DataGridCell value={row.original.plan} /> },
  {
    accessorKey: 'cpu',
    header: 'CPU, %',
    size: 110,
    meta: { align: 'right' },
    cell: ({ row }) => <DataGridCell value={<span className="tabular-nums">{row.original.cpu}</span>} />,
  },
  {
    accessorKey: 'disk',
    header: 'Disk, GB',
    size: 120,
    meta: { align: 'right' },
    cell: ({ row }) => <DataGridCell value={<span className="tabular-nums">{row.original.disk}</span>} />,
  },
  { accessorKey: 'created', header: 'Created', size: 150, meta: { pin: 'right' }, cell: ({ row }) => <DataGridCell kind="mono" value={row.original.created} /> },
];

const meta: Meta<typeof DataGrid<Server>> = {
  title: 'Data/DataGrid/Large data',
  component: DataGrid,
  parameters: { guidelines: dataGridGuidelines },
};
export default meta;
type Story = StoryObj<typeof DataGrid<Server>>;

const ROWS_100K = makeServers(100_000);

/**
 * 100,000 rows in the browser: `virtualized` with a bounded height draws only the rows in view
 * (about 30 with the default overscan), so the first render and scrolling don't grow with the data.
 * Host is pinned left and Created pinned right; the header stays on top while you scroll.
 * Sorting runs in the browser (TanStack's sorted row model, a few hundred ms on 100k rows).
 */
export const Virtualized100k: Story = {
  render: () => (
    <DataGrid
      columns={columns}
      data={ROWS_100K}
      getRowId={(s) => s.id}
      getRowLabel={(s) => s.host}
      ariaLabel="Servers"
      enableSelection
      pinSelection
      virtualized
      maxHeight={520}
    />
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const grid = await c.findByRole('table', { name: 'Servers' });
    // Only the rows in view are in the DOM, but the table reports the full count.
    const bodyRows = grid.querySelectorAll('tbody tr[data-index]');
    await expect(bodyRows.length).toBeLessThan(60);
    await expect(grid).toHaveAttribute('aria-rowcount', '100001');
    await expect(bodyRows[0]).toHaveAttribute('aria-rowindex', '2');
  },
};

// ----- controlled mode: the grid emits state, the "server" answers

interface Query {
  sorting: SortingState;
  filters: ColumnFiltersState;
  pagination: PaginationState;
}

/** A pretend server: filters, sorts and pages 100k rows, answering after `delay` ms. */
function useFakeServer(all: Server[], query: Query, delay = 300) {
  const [result, setResult] = useState<{ rows: Server[]; total: number }>({ rows: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const calls = useRef(0);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      calls.current++;
      let rows = all;
      for (const f of query.filters) rows = rows.filter((r) => String(r[f.id as keyof Server]) === String(f.value));
      const s = query.sorting[0];
      if (s) {
        const k = s.id as keyof Server;
        rows = [...rows].sort((a, b) => (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0) * (s.desc ? -1 : 1));
      }
      const { pageIndex, pageSize } = query.pagination;
      setResult({ rows: rows.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize), total: rows.length });
      setLoading(false);
    }, delay);
    return () => clearTimeout(t);
  }, [all, query, delay]);
  return { ...result, loading, calls: calls.current };
}

function ServerSideDemo() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filters, setFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 25 });
  const query = useMemo(() => ({ sorting, filters, pagination }), [sorting, filters, pagination]);
  const { rows, total, loading, calls } = useFakeServer(ROWS_100K, query);
  const status = filters.find((f) => f.id === 'status')?.value as string | undefined;
  const setStatus = (v?: string) => {
    setFilters(v ? [{ id: 'status', value: v }] : []);
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };
  return (
    <div className="flex flex-col gap-3">
      <DataGrid
        columns={columns}
        data={rows}
        getRowId={(s) => s.id}
        getRowLabel={(s) => s.host}
        ariaLabel="Servers on the server"
        enableSelection
        loading={loading && rows.length === 0}
        manualSorting
        sorting={sorting}
        onSortingChange={(u) => {
          setSorting(u);
          setPagination((p) => ({ ...p, pageIndex: 0 }));
        }}
        manualFiltering
        columnFilters={filters}
        onColumnFiltersChange={setFilters}
        manualPagination
        pagination={pagination}
        onPaginationChange={setPagination}
        rowCount={total}
        pageSizeOptions={[25, 50, 100]}
        toolbar={(table) => (
          <DataGridToolbar table={table} idleLeft={undefined}>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Status">
              {[undefined, 'Running', 'Stopped', 'Degraded'].map((v) => (
                <Chip key={v ?? 'all'} size="md" toggleable pressed={status === v} onPressedChange={() => setStatus(v)}>
                  {v ?? 'All'}
                </Chip>
              ))}
            </div>
          </DataGridToolbar>
        )}
      />
      <p className="text-body-s text-[var(--color-text-text-subtler)]" aria-live="polite">
        {loading ? 'Loading…' : `${total.toLocaleString('en')} matching servers.`} Server calls: <span data-testid="calls">{calls}</span>
      </p>
    </div>
  );
}

/**
 * Controlled mode: `manualSorting`, `manualFiltering` and `manualPagination` turn the grid into a view of
 * state the app owns. The grid emits `onSortingChange`, `onColumnFiltersChange` and `onPaginationChange`;
 * the app asks its server for one page and passes `data` (that page) and `rowCount` (all matches).
 * Here a pretend server holds 100,000 rows and answers in 300 ms.
 */
export const ServerSide: Story = {
  render: () => <ServerSideDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByText(/100,000 matching servers/)).toBeInTheDocument(), { timeout: 3000 });
    // Below 640px the grid is a list of cards (no table to count rows on).
    const grid = c.queryByRole('table', { name: 'Servers on the server' });
    if (grid) await expect(grid).toHaveAttribute('aria-rowcount', '100001');
    await userEvent.click(c.getByRole('button', { name: 'Degraded' }));
    await waitFor(() => expect(c.getByText(/^[\d,]+ matching servers/).textContent).not.toMatch(/^100,000/), { timeout: 3000 });
    if (grid) await waitFor(() => expect(within(grid).getAllByText('Degraded').length).toBeGreaterThan(0));
  },
};
