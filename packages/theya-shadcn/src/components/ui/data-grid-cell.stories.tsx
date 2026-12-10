import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { MediaImage } from 'iconoir-react';
import { DataGridCell } from './data-grid-cell';
import { Table, TableBody, TableCell, TableRow } from './table';
import { dataGridCellGuidelines } from './data-grid-cell.guidelines';

const meta: Meta<typeof DataGridCell> = {
  title: 'Data/DataGridCell',
  component: DataGridCell,
  tags: ['autodocs'],
  parameters: { guidelines: dataGridCellGuidelines },
};
export default meta;
type Story = StoryObj<typeof DataGridCell>;

const SEPTEMBER = { from: new Date(2026, 8, 1), to: new Date(2026, 8, 30) };
const LICENSES = [
  { value: 'web', label: 'Web' },
  { value: 'personal', label: 'Personal' },
  { value: 'print', label: 'Print' },
];
const STUDIOS = [
  { value: 'helios', label: 'Helios Studio' },
  { value: 'selene', label: 'Selene Weddings' },
  { value: 'eos', label: 'Eos Portraits' },
];
const PHOTOGRAPHERS = ['thea@aether.photo', 'elio@aether.photo', 'mina@aether.photo'].map((v) => ({ value: v, label: v }));
const TREND = [8, 9, 7, 11, 10, 13, 12, 15, 14, 17, 16, 19, 21, 24];
const BADGES = [
  { label: 'Expiring soon', tone: 'warning' as const },
  { label: 'Print', tone: 'info' as const },
  { label: 'Auto-renew', tone: 'neutral' as const },
  { label: 'Editorial', tone: 'neutral' as const },
];
const percent = (v: number) => `${v}%`;
const image = <MediaImage aria-hidden />;
const custom = (
  <span className="flex items-center gap-2">
    <span aria-hidden className="size-5 shrink-0 rounded-full bg-[var(--color-bg-primary-bg-primary-subtle)]" />
    Anything you render yourself
  </span>
);

/** One kind per row: label, then the cell on one line and on two lines. Stacks below sm. */
function KindRow({ label, one, two, head = false }: { label: string; one?: ReactNode; two?: ReactNode; head?: boolean }) {
  const caption = 'font-mono text-body-s text-[var(--color-text-text-subtler)]';
  const base = 'grid grid-cols-1 gap-1 border-b border-[var(--color-border-border)] py-3 sm:grid-cols-[9rem_1fr_1fr] sm:gap-4';
  if (head) {
    return (
      <div className={`${base} items-end py-2`}>
        <span className={caption}>{label}</span>
        <span className={caption}>{one}</span>
        <span className={caption}>{two}</span>
      </div>
    );
  }
  return (
    <div className={`${base} items-center last:border-b-0`}>
      <span className={caption}>{label}</span>
      <div className="min-w-0 font-body text-body-m">{one}</div>
      <div className="min-w-0 font-body text-body-m">{two}</div>
    </div>
  );
}

export const Kinds: Story = {
  render: () => (
    <div className="max-w-3xl">
      <KindRow head label="kind" one="one line" two="two lines" />
      <KindRow label='kind="text"' one={<DataGridCell value="Helios Studio" />} two={<DataGridCell value="Helios Studio" secondary="helios.aether.photo" secondaryMono />} />
      <KindRow label="text + mono" one={<DataGridCell value="DAWN_0412.jpg" mono />} two={<DataGridCell value="DAWN_0412.jpg" mono secondary="First light · 24 MB" />} />
      <KindRow label="text + muted" one={<DataGridCell value="Updated 2 hours ago" muted />} two={<DataGridCell value="Updated 2 hours ago" muted secondary="by thea@aether.photo" />} />
      <KindRow label='kind="mono"' one={<DataGridCell kind="mono" value="GOLDEN_0907.tif" />} two={<DataGridCell kind="mono" value="GOLDEN_0907.tif" secondary="Golden hour" />} />
      <KindRow label="mono + muted" one={<DataGridCell kind="mono" value="L4_moonrise.raw" muted />} two={<DataGridCell kind="mono" value="L4_moonrise.raw" muted secondary="Uploaded 3 days ago" />} />
      <KindRow label='kind="primary"' one={<DataGridCell kind="primary" leading={image} value="Golden hour" />} two={<DataGridCell kind="primary" leading={image} value="Golden hour" secondary="Helios Studio" />} />
      <KindRow label='kind="status"' one={<DataGridCell kind="status" tone="success" label="Active" />} two={<DataGridCell kind="status" tone="success" label="Active" />} />
      <KindRow label='kind="badge"' one={<DataGridCell kind="badge" tone="primary" label="Pro" />} two={<DataGridCell kind="badge" tone="primary" label="Pro" />} />
      <KindRow label="badge + badges" one={<DataGridCell kind="badge" badges={BADGES} collapsedLabel="items" />} two={<DataGridCell kind="badge" badges={BADGES} collapsedLabel="items" />} />
      <KindRow
        label='kind="usage"'
        one={<DataGridCell kind="usage" header="Storage" value={7.2} total={10} label="7.2 GB of 10 GB" />}
        two={<DataGridCell kind="usage" header="Storage" value={7.2} total={10} label="7.2 GB of 10 GB" />}
      />
      <KindRow
        label='kind="sparkline"'
        one={<DataGridCell kind="sparkline" data={TREND} tone="success" label="1.2k" ariaLabel="Views rising over two weeks" />}
        two={<DataGridCell kind="sparkline" data={TREND} tone="success" label="1.2k" ariaLabel="Views rising over two weeks" />}
      />
      <KindRow
        label='kind="input"'
        one={<DataGridCell kind="input" label="Title for Golden hour" value="Golden hour at the lake" onValueChange={() => {}} />}
        two={<DataGridCell kind="input" label="Title for Blue hour" value="Blue hour, Selene and Rhea" onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="select"'
        one={<DataGridCell kind="select" label="License for Golden hour" value="web" options={LICENSES} onValueChange={() => {}} />}
        two={<DataGridCell kind="select" label="License for Blue hour" value="personal" options={LICENSES} onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="number"'
        one={<DataGridCell kind="number" label="Photos in Golden hour" value={248} onValueChange={() => {}} />}
        two={<DataGridCell kind="number" label="Photos in Blue hour" value={186} onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="combobox"'
        one={<DataGridCell kind="combobox" label="Studio for Golden hour" value="helios" options={STUDIOS} placeholder="Select…" onValueChange={() => {}} />}
        two={<DataGridCell kind="combobox" label="Studio for Blue hour" value="selene" options={STUDIOS} placeholder="Select…" onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="autocomplete"'
        one={<DataGridCell kind="autocomplete" label="Photographer for Golden hour" value="thea@aether.photo" options={PHOTOGRAPHERS} onValueChange={() => {}} />}
        two={<DataGridCell kind="autocomplete" label="Photographer for Blue hour" value="" options={PHOTOGRAPHERS} onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="tags"'
        one={<DataGridCell kind="tags" label="Tags for Golden hour" value={['raw', 'web']} onValueChange={() => {}} />}
        two={<DataGridCell kind="tags" label="Tags for Blue hour" value={['wedding']} onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="date-range"'
        one={<DataGridCell kind="date-range" label="Proofing period for Golden hour" value={SEPTEMBER} onValueChange={() => {}} />}
        two={<DataGridCell kind="date-range" label="Proofing period for Blue hour" value={undefined} placeholder="Pick a date range" onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="switch"'
        one={<DataGridCell kind="switch" label="Downloads for Golden hour" checked onCheckedChange={() => {}} />}
        two={<DataGridCell kind="switch" label="Downloads for Blue hour" checked={false} onCheckedChange={() => {}} />}
      />
      <KindRow
        label='kind="slider"'
        one={<DataGridCell kind="slider" label="Watermark opacity for Golden hour" value={40} max={100} formatValue={percent} onValueChange={() => {}} />}
        two={<DataGridCell kind="slider" label="Watermark opacity for Blue hour" value={70} max={100} formatValue={percent} onValueChange={() => {}} />}
      />
      <KindRow
        label='kind="selector"'
        one={<DataGridCell kind="selector" label="Select Golden hour" checked={false} onCheckedChange={() => {}} />}
        two={<DataGridCell kind="selector" label="Select Blue hour" checked={false} onCheckedChange={() => {}} />}
      />
      <KindRow label='kind="custom"' one={<DataGridCell kind="custom">{custom}</DataGridCell>} two={<DataGridCell kind="custom">{custom}</DataGridCell>} />
    </div>
  ),
};

export const MultipleBadges: Story = {
  render: () => (
    <div
      tabIndex={0}
      role="region"
      aria-label="Cell widths"
      className="flex max-w-full flex-col gap-4 overflow-x-auto rounded-[var(--size-border-radius-border-radius-md)] outline-none focus-visible:focus-ring"
    >
      {[420, 260, 220, 170, 90].map((w) => (
        <div key={w} className="flex items-center gap-3">
          <span className="w-16 shrink-0 font-mono text-body-s text-[var(--color-text-text-subtler)]">{w}px</span>
          <div className="shrink-0 rounded-[var(--size-border-radius-border-radius-md)] border border-dashed border-[var(--color-border-border)] p-2" style={{ width: w }}>
            <DataGridCell kind="badge" badges={BADGES} collapsedLabel="items" />
          </div>
        </div>
      ))}
    </div>
  ),
};

/** Two-column table: a row header naming the case, then the cell. */
function LabelledTable({ rows, className }: { rows: [string, ReactNode][]; className?: string }) {
  return (
    <Table className={className}>
      <TableBody>
        {rows.map(([label, cell], i) => (
          <TableRow key={i}>
            <th scope="row" className="w-40 px-4 py-[calc((var(--size-density-density-row)_-_1.25rem)_/_2)] text-start align-middle font-body text-body-m font-normal text-[var(--color-text-text-subtler)]">
              {label}
            </th>
            <TableCell>{cell}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const Editable: Story = {
  render: () => (
    <LabelledTable
      className="max-w-xl"
      rows={[
        ['kind="input"', <DataGridCell kind="input" label="Title for Golden hour" value="Golden hour at the lake" onValueChange={() => {}} />],
        ['mono', <DataGridCell kind="input" mono label="Client portal for Golden hour" value="helios.aether.photo" onValueChange={() => {}} />],
        [
          'invalid',
          <DataGridCell kind="input" label="Client portal for Blue hour" value="selene weddings" invalid errorMessage="A portal address cannot contain spaces" onValueChange={() => {}} />,
        ],
        ['disabled', <DataGridCell kind="input" mono disabled label="Client portal for First light" value="eos-portraits.aether.photo" />],
        ['kind="select"', <DataGridCell kind="select" label="License for Golden hour" value="web" options={LICENSES} onValueChange={() => {}} />],
        ['invalid', <DataGridCell kind="select" label="License for Blue hour" value="" options={LICENSES} invalid errorMessage="Choose a license" onValueChange={() => {}} />],
        ['disabled', <DataGridCell kind="select" disabled label="License for First light" value="print" options={LICENSES} />],
        ['kind="date-range"', <DataGridCell kind="date-range" label="Proofing period for Golden hour" value={SEPTEMBER} onValueChange={() => {}} />],
        ['disabled', <DataGridCell kind="date-range" disabled label="Proofing period for First light" value={SEPTEMBER} />],
      ]}
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <LabelledTable className="max-w-xl" rows={[['kind="select"', <DataGridCell kind="select" readOnly label="License for Golden hour" value="web" options={LICENSES} />]]} />
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="max-w-3xl">
      <KindRow head label="kind" one="one line" two="two lines" />
      {(['text', 'mono', 'primary', 'status', 'badge', 'usage', 'sparkline'] as const).map((k) => (
        <KindRow key={k} label={`kind="${k}"`} one={<DataGridCell kind={k} loading />} two={<DataGridCell kind={k} loading lines={2} />} />
      ))}
      {(['input', 'select', 'slider', 'selector', 'custom'] as const).map((k) => (
        <KindRow key={k} label={`kind="${k}"`} one={<DataGridCell kind={k} loading />} />
      ))}
    </div>
  ),
};

export const AllKinds: Story = {
  render: () => (
    <LabelledTable
      className="max-w-[420px]"
      rows={[
        ['text', <DataGridCell value="Golden hour" />],
        ['mono', <DataGridCell kind="mono" value="a1b2c3d4" />],
        ['primary', <DataGridCell kind="primary" leading={image} value="Golden hour" secondary="Helios Studio" />],
        ['status', <DataGridCell kind="status" tone="success" label="Active" />],
        ['badge', <DataGridCell kind="badge" tone="success" label="Active" />],
        ['usage', <DataGridCell kind="usage" header="Storage" value={7.2} total={10} label="7.2 GB of 10 GB" />],
        ['input', <DataGridCell kind="input" label="Title" value="Golden hour" onValueChange={() => {}} />],
        [
          'select',
          <DataGridCell
            kind="select"
            label="Status"
            value="active"
            options={[
              { value: 'active', label: 'Active' },
              { value: 'paused', label: 'Paused' },
            ]}
            onValueChange={() => {}}
          />,
        ],
        ['switch', <DataGridCell kind="switch" label="Downloads" checked onCheckedChange={() => {}} />],
        ['slider', <DataGridCell kind="slider" label="Watermark opacity" value={40} max={100} formatValue={percent} onValueChange={() => {}} />],
        ['loading', <DataGridCell kind="primary" lines={2} loading />],
      ]}
    />
  ),
};
