import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, type TooltipContentProps } from 'recharts';
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartTooltipBox } from '../../lib/chart-kit';
import { RangeBrush, type RangeBrushRange, type SelectableChartProps } from './range-brush';
import { rangeBrushGuidelines } from './range-brush.guidelines';

const meta: Meta<typeof RangeBrush> = {
  title: 'Charts/RangeBrush',
  component: RangeBrush,
  tags: ['autodocs'],
  parameters: { guidelines: rangeBrushGuidelines },
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof RangeBrush>;

const VIEWS = [380, 520, 460, 640, 590, 780, 710, 860, 760, 920];
const DOWNLOADS = [80, 100, 70, 120, 90, 150, 110, 160, 130, 180];
const DATA = VIEWS.map((views, i) => ({ day: `Aug ${i + 1}`, views, downloads: DOWNLOADS[i] }));
const LABELS = DATA.map((d) => d.day);

const MARGIN = { top: 12, right: 16, bottom: 0, left: 0 };
const TICK = { fontSize: 11, fill: 'var(--color-text-text-subtler)' };
const PRIMARY = 'var(--color-bg-primary-bg-primary)';

// The hover readout: the day, then one value, or a row per series.
function tip({ active, payload, label }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) return null;
  if (payload.length === 1) return <ChartTooltipBox compact title={label} rows={[{ key: 'v', value: String(payload[0].value) }]} />;
  return (
    <ChartTooltipBox
      compact
      title={label}
      rows={payload.map((p) => ({ key: String(p.dataKey), name: String(p.name), value: String(p.value), color: String(p.color ?? p.stroke) }))}
    />
  );
}

// Plain functions, not components: RangeBrush needs the Recharts chart element
// itself to wire its handlers and add the band.
function axes() {
  return [
    <CartesianGrid key="grid" stroke="var(--color-border-border)" strokeOpacity={0.6} vertical={false} />,
    <XAxis key="x" dataKey="day" tick={TICK} tickMargin={2} axisLine={false} tickLine={false} />,
    <YAxis key="y" width={36} tick={TICK} tickMargin={2} axisLine={false} tickLine={false} />,
  ];
}

function areaChart() {
  return (
    <AreaChart data={DATA} margin={MARGIN}>
      <defs>
        <linearGradient id="range-story-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PRIMARY} stopOpacity={0.32} />
          <stop offset="100%" stopColor={PRIMARY} stopOpacity={0.04} />
        </linearGradient>
      </defs>
      {axes()}
      <Tooltip content={tip} />
      <Area dataKey="views" name="Views" type="monotone" stroke={PRIMARY} strokeWidth={2} fill="url(#range-story-fill)" />
    </AreaChart>
  );
}

function lineChart() {
  return (
    <LineChart data={DATA} margin={MARGIN}>
      {axes()}
      <Tooltip content={tip} />
      <Line dataKey="views" name="Views" type="monotone" stroke={PRIMARY} strokeWidth={2} dot={false} />
      <Line dataKey="downloads" name="Downloads" type="monotone" stroke="var(--color-bg-chart-02)" strokeWidth={2} dot={false} />
    </LineChart>
  );
}

function barChart() {
  return (
    <BarChart data={DATA} margin={MARGIN}>
      {axes()}
      <Tooltip content={tip} cursor={{ fill: 'var(--color-bg-neutral-bg-neutral-subtle)' }} />
      <Bar dataKey="views" name="Views" fill={PRIMARY} radius={[4, 4, 0, 0]} />
    </BarChart>
  );
}

function Readout({ range }: { range: RangeBrushRange | null }) {
  return (
    <p aria-live="polite" className="text-body-s text-[var(--color-text-text-subtler)]">
      {range ? (
        <>
          Selected:{' '}
          <span className="font-medium text-[var(--color-text-text)]">
            {range.from} – {range.to}
          </span>
        </>
      ) : (
        'Drag across the chart, or focus it and use Shift + arrow keys, to select a range. Click once or press Esc to clear it.'
      )}
    </p>
  );
}

function Selectable({ chart, initial = null, disabled = false }: { chart: () => React.ReactElement<SelectableChartProps>; initial?: RangeBrushRange | null; disabled?: boolean }) {
  const [range, setRange] = useState<RangeBrushRange | null>(initial);
  return (
    <div className="flex flex-col gap-3">
      <Readout range={range} />
      <RangeBrush labels={LABELS} selectedRange={range} onRangeChange={setRange} disabled={disabled} aria-label="Select a date range">
        {chart()}
      </RangeBrush>
    </div>
  );
}

export const Area_: Story = { name: 'Area', render: () => <Selectable chart={areaChart} /> };

export const Line_: Story = { name: 'Line', render: () => <Selectable chart={lineChart} /> };

export const Bar_: Story = { name: 'Bar', render: () => <Selectable chart={barChart} /> };

export const Disabled: Story = { render: () => <Selectable chart={barChart} initial={{ from: 'Aug 3', to: 'Aug 6' }} disabled /> };
