'use client';

import {
  Suspense,
  lazy,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type FocusEventHandler,
  type ReactNode,
} from 'react';
import type { DateRange } from 'react-day-picker';
import { KebabIconVertical } from './kebab-icon';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { Badge, type BadgeSize } from './badge';
import { StatusDot } from './status-dot';
import { TruncatedText } from './truncated-text';
import { Progress } from './progress';
import { Skeleton } from './skeleton';
import { Checkbox } from './checkbox';
import { Button } from './button';
import { TextField } from './text-field';
import { TextArea } from './textarea';
import { NumberField } from './number-field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Combobox, type ComboboxOption } from './combobox';
import { Autocomplete, type AutocompleteOption } from './autocomplete';
import { DateRangePicker, type DateRangePickerProps } from './date-range-picker';
import { Switch } from './switch';
import { Slider } from './slider';
import type { SparklineTone } from './sparkline';

type StatusTone = NonNullable<ComponentProps<typeof StatusDot>['tone']>;
type BadgeTone = NonNullable<ComponentProps<typeof Badge>['tone']>;

// The chart library is only loaded by a table that asks for a sparkline.
const LazySparkline = lazy(() => import('./sparkline').then((m) => ({ default: m.Sparkline })));

export type DataGridCellKind =
  | 'text'
  | 'mono'
  | 'primary'
  | 'status'
  | 'badge'
  | 'usage'
  | 'sparkline'
  | 'input'
  | 'textarea'
  | 'number'
  | 'select'
  | 'combobox'
  | 'autocomplete'
  | 'tags'
  | 'date-range'
  | 'switch'
  | 'slider'
  | 'selector'
  | 'menu'
  | 'custom';

export interface CellBoxProps {
  /** Lines in the box; usually inherited from the table. A second line makes two. */
  lines?: 1 | 2;
  /** The row height becomes a minimum, for content whose height varies. */
  grow?: boolean;
  /** A placeholder shaped like this kind. */
  loading?: boolean;
}

export interface SecondLineProps {
  secondary?: ReactNode;
  /** For an identifier on the second line, not a sentence. */
  secondaryMono?: boolean;
}

export interface TextCellProps extends CellBoxProps, SecondLineProps {
  kind?: 'text';
  value: ReactNode;
  mono?: boolean;
  muted?: boolean;
}
export interface MonoCellProps extends CellBoxProps, SecondLineProps {
  kind: 'mono';
  value: ReactNode;
  muted?: boolean;
}
export interface PrimaryCellProps extends CellBoxProps, SecondLineProps {
  kind: 'primary';
  value: ReactNode;
  /** Avatar, icon or favicon, up to 32 px. A bare icon is decorative. */
  leading?: ReactNode;
  mono?: boolean;
  /** Extra lines below the second line. */
  below?: ReactNode;
}
export interface StatusCellProps extends CellBoxProps {
  kind: 'status';
  tone?: StatusTone;
  /** Required: status is never colour alone. */
  label: ReactNode;
}
export interface BadgeCellBadge {
  label: ReactNode;
  tone?: BadgeTone;
}
export interface BadgeCellSingle extends CellBoxProps {
  kind: 'badge';
  tone?: BadgeTone;
  size?: BadgeSize;
  label: ReactNode;
  badges?: undefined;
  collapsedLabel?: undefined;
}
export interface BadgeCellMultiple extends CellBoxProps {
  kind: 'badge';
  /** Worst first; they collapse from the end as the column narrows. */
  badges: BadgeCellBadge[];
  size?: BadgeSize;
  /** Noun for the fully collapsed chip ("warnings"). */
  collapsedLabel?: string;
  label?: undefined;
  tone?: undefined;
}
export type BadgeCellProps = BadgeCellSingle | BadgeCellMultiple;
export interface UsageCellProps extends CellBoxProps {
  kind: 'usage';
  value: number;
  /** null: unlimited — no bar and no misleading 0 %. */
  total: number | null;
  label?: ReactNode;
  /** Column name for the spoken name ("Storage: 42 %, …"). */
  header?: string;
}
export interface SparklineCellProps extends CellBoxProps {
  kind: 'sparkline';
  data: number[];
  tone?: SparklineTone;
  area?: boolean;
  /** The number that carries the meaning; the line only shows the shape. */
  label?: ReactNode;
  ariaLabel: string;
  width?: number;
  height?: number;
}
export type EditableNameProps = { label: string; labelledBy?: undefined } | { label?: undefined; labelledBy: string };
export type EditableCellProps = {
  id?: string;
  describedBy?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  errorMessage?: string;
  /** Hidden until hover, focus inside or open (needs a group on the row). Always shown below md. */
  revealOnHover?: boolean;
} & EditableNameProps;
export type InputCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'input';
    value: string;
    onValueChange?: (value: string) => void;
    onBlur?: FocusEventHandler<HTMLInputElement>;
    placeholder?: string;
    type?: 'text' | 'number' | 'email' | 'url' | 'tel';
    mono?: boolean;
  };
export type TextareaCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'textarea';
    value: string;
    onValueChange?: (value: string) => void;
    onBlur?: FocusEventHandler<HTMLTextAreaElement>;
    placeholder?: string;
    rows?: number;
  };
export type NumberCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'number';
    value: number | null;
    onValueChange?: (value: number | null) => void;
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
  };
export type SelectCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'select';
    value: string;
    onValueChange?: (value: string) => void;
    options: { value: string; label: ReactNode; disabled?: boolean }[];
    placeholder?: string;
  };
export type ComboboxCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'combobox';
    value: string;
    onValueChange?: (value: string) => void;
    options: ComboboxOption[];
    placeholder?: string;
    emptyMessage?: ReactNode;
  };
export type AutocompleteCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'autocomplete';
    value: string;
    onValueChange?: (value: string) => void;
    options: AutocompleteOption[];
    placeholder?: string;
  };
export type TagsCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'tags';
    value: string[];
    onValueChange?: (value: string[]) => void;
    options?: string[];
    placeholder?: string;
    max?: number;
  };
export type DateRangeCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'date-range';
    value: DateRange | undefined;
    onValueChange?: (value: DateRange | undefined) => void;
    placeholder?: string;
    numberOfMonths?: number;
    calendarProps?: DateRangePickerProps['calendarProps'];
  };
export type SwitchCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'switch';
    checked: boolean;
    onCheckedChange?: (checked: boolean) => void;
  };
export type SliderCellProps = CellBoxProps &
  EditableCellProps & {
    kind: 'slider';
    value: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** Both the visible number and the spoken value text. */
    formatValue?: (value: number) => string;
  };
export interface SelectorCellProps extends CellBoxProps {
  kind: 'selector';
  checked: boolean | 'indeterminate';
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Names the row ("Select Golden hour"), not the action. */
  label: string;
}
export interface MenuCellProps extends CellBoxProps {
  kind: 'menu';
  children: ReactNode;
  revealOnHover?: boolean;
}
export interface CustomCellProps extends CellBoxProps {
  kind: 'custom';
  children: ReactNode;
}

export type DataGridCellValueProps =
  | TextCellProps
  | MonoCellProps
  | PrimaryCellProps
  | StatusCellProps
  | BadgeCellProps
  | UsageCellProps
  | SparklineCellProps
  | InputCellProps
  | TextareaCellProps
  | NumberCellProps
  | SelectCellProps
  | ComboboxCellProps
  | AutocompleteCellProps
  | TagsCellProps
  | DateRangeCellProps
  | SwitchCellProps
  | SliderCellProps
  | SelectorCellProps
  | MenuCellProps
  | CustomCellProps;

export interface LoadingCellProps extends CellBoxProps {
  kind?: DataGridCellKind;
  loading: true;
  leading?: ReactNode;
  secondary?: ReactNode;
}

export type DataGridCellProps = DataGridCellValueProps | LoadingCellProps;

// Plain one-line text kinds sit in the tight row; everything else in the tall one (Maria, Sept 2026).
const TIGHT_KINDS = new Set<DataGridCellKind>(['text', 'mono', 'primary', 'status']);
const EDITABLE_KINDS = new Set<DataGridCellKind>(['input', 'textarea', 'number', 'select', 'combobox', 'autocomplete', 'tags', 'date-range', 'switch', 'slider']);
const OVERFLOW_VISIBLE = new Set<DataGridCellKind>(['custom', ...EDITABLE_KINDS, 'selector', 'menu']);

// Kinds whose content is one object (a checkbox, a badge, a field, a button)
// sit in a box one text line tall, so the object centres on that line; the
// cell itself centres the line in the row (Мария, 27.12).
const LINE_CENTRED = new Set<DataGridCellKind>(['status', 'badge', 'usage', 'sparkline', 'selector', 'menu', ...EDITABLE_KINDS]);

/**
 * The box every kind sits in. Inside a table every cell is the row's height:
 * table.css sets --dt-cell-h (the row's height) and --dt-pt (where a two-line
 * cell's first line starts) per row. A single-line cell, the checkbox and the
 * row menu centre in the row; a two-line cell starts at --dt-pt, so a status
 * dot stays on its title's line. On its own (no grid variables) a cell is as
 * tall as its content.
 */
function CellBox({
  kind,
  lines,
  stacked = false,
  grow,
  className,
  children,
}: {
  kind: DataGridCellKind;
  lines: 1 | 2;
  /** The content has a second line (secondary / below): it starts at the row's first line. */
  stacked?: boolean;
  grow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  // Only a grid declares the row variables; a cell on its own is as tall as its content.
  // In a table the row's own height (table.css: --dt-cell-h, the same for every cell of the row).
  const height = lines === 2 ? 'var(--dt-cell-h, var(--dt-row-h-2))' : 'var(--dt-cell-h, var(--dt-row-h))';
  return (
    <div
      data-slot="data-grid-cell"
      data-kind={kind}
      data-lines={lines}
      className={cn(
        'relative flex min-w-0',
        // Single-line cells, the checkbox and the row menu sit on the row's
        // vertical centre (they belong to the whole row); a two-line cell keeps
        // its first line at --dt-pt, so a status dot stays with its title and the
        // description hangs below (Мария, 27.12; was: everything on the first line, #164).
        stacked ? 'items-start py-[var(--dt-pt,0px)]' : 'items-center',
        // Checkbox column: 20px each side of the box (issue #164).
        kind === 'menu' ? 'px-2' : kind === 'selector' ? 'px-5' : 'px-4',
        !OVERFLOW_VISIBLE.has(kind) && !grow && 'overflow-hidden',
        // Min height lives in classes so the 44px touch floor on small screens can override it.
        lines === 2 ? 'min-h-[var(--dt-row-h-2)]' : 'min-h-[var(--dt-row-h)]',
        (EDITABLE_KINDS.has(kind) || kind === 'selector' || kind === 'menu') && 'z-[1] max-md:min-h-11',
        className,
      )}
      style={grow ? undefined : { height }}
    >
      {children}
    </div>
  );
}

function boxLines(p: DataGridCellProps): 1 | 2 {
  if (p.lines) return p.lines;
  const kind = p.kind ?? 'text';
  if ('secondary' in p && p.secondary) return 2;
  return TIGHT_KINDS.has(kind) ? 1 : 2;
}

function TextStack({ value, mono, muted, strong, secondary, secondaryMono, below }: { value: ReactNode; mono?: boolean; muted?: boolean; strong?: boolean; secondary?: ReactNode; secondaryMono?: boolean; below?: ReactNode }) {
  return (
    // 2 px between title and description (Maria's half step), 4 px before extra lines.
    // data-stack: a title + description row; table.css starts that row's first line higher (issue #164).
    <div data-stack={secondary ? 2 : 1} className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
      <TruncatedText className={cn('text-body-m', strong && 'font-medium', mono && 'font-mono', muted ? 'text-[var(--color-text-text-subtler)]' : 'text-[var(--color-text-text)]')}>{value}</TruncatedText>
      {secondary && (
        <TruncatedText className={cn('text-body-s font-normal text-[var(--color-text-text-subtler)]', secondaryMono && 'font-mono')}>{secondary}</TruncatedText>
      )}
      {below}
    </div>
  );
}

// A compact two-line row (48px) has 5px above its title line: a 32px md badge
// centred on that line would cross the row's edge, so a default-size badge
// takes sm's geometry in compact density.
const COMPACT_BADGE =
  '[[data-density=compact]_&]:h-[1.3125rem] [[data-density=compact]_&]:gap-1 [[data-density=compact]_&]:px-2 [[data-density=compact]_&]:text-body-xs [[data-density=compact]_&_svg]:size-3';

const BADGE_RANK: Record<string, number> = { danger: 0, warning: 1, info: 2, neutral: 3, primary: 3, secondary: 4, success: 5 };

/** Shows as many badges as fit, the rest as "N more"; when none fit, "N noun". Measured on an invisible twin. */
function BadgeList({ badges, size, collapsedLabel }: { badges: BadgeCellBadge[]; size?: BadgeSize; collapsedLabel?: string }) {
  const { t } = useTheyaI18n();
  const sorted = [...badges].sort((a, b) => (BADGE_RANK[a.tone ?? 'neutral'] ?? 3) - (BADGE_RANK[b.tone ?? 'neutral'] ?? 3));
  const box = useRef<HTMLDivElement>(null);
  const twin = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(sorted.length);

  useLayoutEffect(() => {
    const measure = () => {
      const width = box.current?.clientWidth ?? 0;
      const items = Array.from(twin.current?.children ?? []) as HTMLElement[];
      // After the badges, the twin holds one "N more" chip per possible N.
      const moreWidth = (hiddenCount: number) => items[sorted.length + hiddenCount - 1]?.offsetWidth ?? 48;
      let used = 0;
      let n = 0;
      for (let i = 0; i < sorted.length; i++) {
        // 4 px between chips, none after the last one.
        const w = items[i]?.offsetWidth ?? 0;
        const left = sorted.length - (i + 1);
        const needMore = left > 0 ? 4 + moreWidth(left) : 0;
        if (used + w + needMore > width) break;
        used += w + 4;
        n++;
      }
      setFit(n);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [sorted.length]);

  const sz = size ?? 'md';
  const compact = size ? undefined : COMPACT_BADGE;
  const hidden = sorted.length - fit;
  return (
    <div ref={box} className="relative flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
      <div ref={twin} aria-hidden="true" className="invisible absolute flex gap-1 whitespace-nowrap">
        {sorted.map((b, i) => (
          <Badge key={i} size={sz} tone={b.tone} className={compact}>
            {b.label}
          </Badge>
        ))}
        {sorted.slice(1).map((_, k) => (
          <Badge key={`more-${k}`} size={sz} tone={sorted[sorted.length - (k + 1)]?.tone} className={compact}>
            {t.common.more(k + 1)}
          </Badge>
        ))}
      </div>
      {fit === 0 ? (
        <Badge size={sz} tone={sorted[0]?.tone} className={compact}>
          {sorted.length} {collapsedLabel ?? t.dataGridText.badges}
        </Badge>
      ) : (
        <>
          {sorted.slice(0, fit).map((b, i) => (
            <Badge key={i} size={sz} tone={b.tone} className={cn('shrink-0', compact)}>
              {b.label}
            </Badge>
          ))}
          {hidden > 0 && (
            <Badge size={sz} tone={sorted[fit]?.tone} className={cn('shrink-0', compact)}>
              {t.common.more(hidden)}
            </Badge>
          )}
        </>
      )}
    </div>
  );
}

function UsageValue({ value, total, label, header }: { value: number; total: number | null; label?: ReactNode; header?: string }) {
  const { t, locale } = useTheyaI18n();
  const nf = new Intl.NumberFormat(locale);
  if (total === null) {
    return (
      <div className="flex min-w-0 flex-col">
        <span className="text-body-m font-medium tabular-nums">{nf.format(value)}</span>
        <span className="text-body-s text-[var(--color-text-text-subtle)]">{label ?? t.dataGridText.unlimited}</span>
      </div>
    );
  }
  const pct = Math.round(Math.min(100, Math.max(0, total > 0 ? (value / total) * 100 : 0)));
  const tone = pct >= 90 ? 'text-[var(--color-text-text-danger)]' : pct >= 75 ? 'text-[var(--color-text-text-warning,var(--color-text-text))]' : 'text-[var(--color-text-text)]';
  // The group's name carries the percentage; the label stays real text, read after it. It is a TruncatedText so text
  // cut under wider spacing (1.4.12) opens in full on hover and on keyboard focus (#127) — which is why it can no
  // longer sit in an aria-hidden row: a cut TruncatedText becomes a tab stop.
  const spoken = header ? `${header}: ${pct}%` : `${pct}%`;
  return (
    <div className="flex w-full max-w-40 flex-col gap-1" role="group" aria-label={spoken}>
      <div className="flex items-baseline justify-between gap-2">
        <span aria-hidden="true" className={cn('shrink-0 text-body-m font-medium tabular-nums', tone)}>{pct}%</span>
        {label && <TruncatedText className="text-body-m text-[var(--color-text-text-subtler)]">{label}</TruncatedText>}
      </div>
      <Progress value={pct} aria-hidden="true" />
    </div>
  );
}

function Placeholder({ kind, lines }: { kind: DataGridCellKind; lines: 1 | 2 }) {
  switch (kind) {
    case 'status':
      return (
        <span className="flex items-center gap-2">
          <Skeleton className="size-2 rounded-full" />
          <Skeleton className="h-4 w-16" />
        </span>
      );
    case 'badge':
      return <Skeleton className="h-[21px] w-14 rounded-full" />;
    case 'usage':
      return (
        <span className="flex w-full max-w-40 flex-col gap-1">
          <Skeleton className="h-3 w-10" />
          <Skeleton className="h-1.5 w-full" />
        </span>
      );
    case 'sparkline':
      return (
        <span className="flex items-center gap-2">
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-5 w-16" />
        </span>
      );
    case 'slider':
      return (
        <span className="flex w-full max-w-48 items-center gap-2">
          <Skeleton className="h-3 w-8 shrink-0" />
          <Skeleton className="h-1.5 flex-1" />
        </span>
      );
    case 'selector':
      return null;
    case 'menu':
      return <Skeleton className="ms-auto size-6 rounded" />;
    case 'switch':
      return <Skeleton className="h-5 w-9 rounded-full" />;
    case 'mono':
      return <Skeleton className="h-4 w-full max-w-24" />;
    case 'primary':
      return (
        <span className="flex w-full items-center gap-3">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <span className="flex w-full flex-col gap-1">
            <Skeleton className="h-4 w-full max-w-32" />
            {lines === 2 && <Skeleton className="h-3 w-full max-w-24" />}
          </span>
        </span>
      );
    default:
      return <Skeleton className="h-4 w-full max-w-[140px]" />;
  }
}

/**
 * The row's "more" button for a menu cell; pass it as a DropdownMenuTrigger
 * child. `label` is the row's name: the button is named "Actions for {label}".
 */
export function DataGridCellMenuTrigger({ className, label, ...props }: ComponentProps<typeof Button> & { label?: string }) {
  const { t } = useTheyaI18n();
  return (
    <Button
      size="md"
      appearance="ghost"
      tone="primary"
      iconOnly
      aria-label={label ? t.dataGridText.rowActions(label) : t.dataGridText.rowActionsGeneric}
      className={cn('max-md:size-11', className)}
      {...props}
    >
      <KebabIconVertical />
    </Button>
  );
}

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <span id={id} className="mt-1 flex items-start gap-1">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="mt-px shrink-0 text-[var(--color-icon-icon-danger)]">
        <circle cx="6" cy="6" r="6" fill="currentColor" />
        <rect x="5.25" y="2.5" width="1.5" height="4" rx="0.75" fill="white" />
        <circle cx="6" cy="8.5" r="0.9" fill="white" />
      </svg>
      <span className="text-body-xs text-[var(--color-text-text-danger)]">{children}</span>
    </span>
  );
}

/**
 * The cell vocabulary of DataGrid, with the house rules fixed once: status
 * is a dot and a word, identifiers are mono, quota, sparkline and slider
 * always say their number. Takes ready values, not the row.
 */
export function DataGridCell(props: DataGridCellProps) {
  const kind: DataGridCellKind = props.kind ?? 'text';
  const lines = boxLines(props);
  const stacked = Boolean(('secondary' in props && props.secondary) || ('below' in props && props.below));

  if ('loading' in props && props.loading) {
    const p = props as LoadingCellProps;
    return (
      <CellBox kind={kind} lines={lines} stacked={kind === 'primary' && lines === 2} grow={p.grow}>
        <span aria-hidden="true" className="flex w-full items-center">
          <Placeholder kind={kind} lines={lines} />
        </span>
      </CellBox>
    );
  }

  const p = props as DataGridCellValueProps;
  const grow = p.grow || kind === 'textarea' || ('invalid' in p && Boolean(p.invalid) && Boolean(p.errorMessage));
  return (
    <CellBox kind={kind} lines={lines} stacked={stacked} grow={grow}>
      {LINE_CENTRED.has(kind) && !grow ? (
        // One text line tall; taller content (a 32px badge or field) overflows it evenly, centred on the line.
        <div className="flex h-[var(--dt-line,auto)] min-w-0 flex-1 items-center">
          <CellContent {...p} />
        </div>
      ) : (
        <CellContent {...p} />
      )}
    </CellBox>
  );
}

function reveal(on?: boolean) {
  return on
    ? // Keyboard focus only (has-[:focus-visible]): after a mouse-opened menu
      // closes, Radix puts focus back on the trigger, and focus-within kept it
      // shown until the next click (issue #164).
      'md:opacity-0 md:group-hover/row:opacity-100 md:has-[:focus-visible]:opacity-100 md:has-[[data-state=open]]:opacity-100 md:group-has-[[data-state=open]]/row:opacity-100'
    : undefined;
}

function CellContent(p: DataGridCellValueProps) {
  // One id per cell: a shared 'cell-error' would point every invalid cell in
  // the grid at the first error text on the page (1.3.1, 4.1.2).
  const autoId = useId();
  const errId = `${'id' in p && p.id ? p.id : autoId}-error`;
  switch (p.kind ?? 'text') {
    case 'text': {
      const q = p as TextCellProps;
      return <TextStack value={q.value} mono={q.mono} muted={q.muted} secondary={q.secondary} secondaryMono={q.secondaryMono} />;
    }
    case 'mono': {
      const q = p as MonoCellProps;
      return <TextStack value={q.value} mono muted={q.muted} secondary={q.secondary} secondaryMono={q.secondaryMono} />;
    }
    case 'primary': {
      const q = p as PrimaryCellProps;
      return (
        // The leading visual centres on the whole text stack, not the first line.
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {q.leading && <span className="flex shrink-0 items-center justify-center [&>svg]:size-4">{q.leading}</span>}
          <TextStack strong value={q.value} mono={q.mono} secondary={q.secondary} secondaryMono={q.secondaryMono} below={q.below} />
        </div>
      );
    }
    case 'status': {
      const q = p as StatusCellProps;
      return (
        <span className="flex min-w-0 items-center gap-2 font-body text-body-m">
          <StatusDot tone={q.tone} />
          <span className="min-w-0 break-words">{q.label}</span>
        </span>
      );
    }
    case 'badge': {
      const q = p as BadgeCellProps;
      if (q.badges) return <BadgeList badges={q.badges} size={q.size} collapsedLabel={q.collapsedLabel} />;
      return (
        // md by default: the badge's 15px label matches the row text (issue #164).
        <Badge size={q.size ?? 'md'} tone={q.tone} className={q.size ? undefined : COMPACT_BADGE}>
          {q.label}
        </Badge>
      );
    }
    case 'usage': {
      const q = p as UsageCellProps;
      return <UsageValue value={q.value} total={q.total} label={q.label} header={q.header} />;
    }
    case 'sparkline': {
      const q = p as SparklineCellProps;
      const w = q.width ?? 64;
      const h = q.height ?? 20;
      return (
        <span className="flex items-center gap-2">
          {q.label && <span className="text-body-m font-medium tabular-nums">{q.label}</span>}
          <Suspense fallback={<Skeleton style={{ width: w, height: h }} />}>
            <LazySparkline data={q.data} tone={q.tone} area={q.area} width={w} height={h} ariaLabel={q.ariaLabel} />
          </Suspense>
        </span>
      );
    }
    case 'input': {
      const q = p as InputCellProps;
      // TextField shows and links its own error; nothing is added from outside.
      return (
        <div className={cn('w-full max-w-[22rem]', reveal(q.revealOnHover))}>
          <TextField
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={q.describedBy}
            value={q.value}
            onChange={(e) => q.onValueChange?.(e.target.value)}
            onBlur={q.onBlur}
            placeholder={q.placeholder}
            type={q.type ?? 'text'}
            disabled={q.disabled}
            readOnly={q.readOnly}
            error={q.invalid ? (q.errorMessage ?? true) : undefined}
            heightSize="md"
            widthSize="full"
            className={cn(q.mono && 'font-mono', q.readOnly && 'border-transparent bg-transparent shadow-none')}
          />
        </div>
      );
    }
    case 'textarea': {
      const q = p as TextareaCellProps;
      return (
        <div className={cn('w-full py-2', reveal(q.revealOnHover))}>
          <TextArea
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={q.describedBy}
            value={q.value}
            onChange={(e) => q.onValueChange?.(e.target.value)}
            onBlur={q.onBlur}
            placeholder={q.placeholder}
            rows={q.rows ?? 2}
            disabled={q.disabled}
            readOnly={q.readOnly}
            error={q.invalid ? (q.errorMessage ?? true) : undefined}
            widthSize="full"
          />
        </div>
      );
    }
    case 'number': {
      const q = p as NumberCellProps;
      return (
        <div className={cn('w-full max-w-40', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          <NumberField
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            aria-invalid={q.invalid || undefined}
            value={q.value ?? undefined}
            onValueChange={(v) => q.onValueChange?.(Number.isFinite(v) ? v : null)}
            min={q.min}
            max={q.max}
            step={q.step}
            placeholder={q.placeholder}
            // No read-only look of its own: drawn disabled.
            disabled={q.disabled || q.readOnly}
            heightSize="md"
            widthSize="full"
          />
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'select': {
      const q = p as SelectCellProps;
      return (
        <div className={cn('w-full max-w-[22rem]', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          {/* Read-only keeps the normal look and focus, it just doesn't open. */}
          <Select value={q.value} onValueChange={q.onValueChange} disabled={q.disabled} open={q.readOnly ? false : undefined} heightSize="md">
            <SelectTrigger
              id={q.id}
              aria-label={q.label}
              aria-labelledby={q.labelledBy}
              aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
              aria-invalid={q.invalid || undefined}
              aria-readonly={q.readOnly || undefined}
              widthSize="full"
            >
              <SelectValue placeholder={q.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {q.options.map((o) => (
                <SelectItem key={o.value} value={o.value} disabled={o.disabled}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'combobox': {
      const q = p as ComboboxCellProps;
      return (
        <div className={cn('w-full max-w-[22rem]', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          {/* Read-only stays in the tab order, marked read-only, and simply doesn't open. */}
          <Combobox
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            aria-invalid={q.invalid || undefined}
            options={q.options}
            value={q.value}
            onValueChange={q.onValueChange as (v: string) => void}
            placeholder={q.placeholder}
            emptyMessage={q.emptyMessage}
            disabled={q.disabled}
            readOnly={q.readOnly}
            heightSize="md"
          />
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'autocomplete': {
      const q = p as AutocompleteCellProps;
      return (
        <div className={cn('w-full max-w-[22rem]', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          <Autocomplete
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            aria-invalid={q.invalid || undefined}
            options={q.options}
            value={q.value}
            onValueChange={q.onValueChange}
            placeholder={q.placeholder}
            disabled={q.disabled}
            readOnly={q.readOnly}
            heightSize="md"
          />
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'tags': {
      const q = p as TagsCellProps;
      // Chips in a multi-value combobox: pick from the options or type a new tag.
      const tagOptions = Array.from(new Set([...(q.options ?? []), ...q.value])).map((v) => ({ value: v, label: v }));
      return (
        <div className={cn('w-full max-w-[22rem]', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          <Combobox
            multiple
            allowCreate
            createOnDelimiter
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            aria-invalid={q.invalid || undefined}
            options={tagOptions}
            value={q.value}
            onValueChange={(v: string[]) => q.onValueChange?.(q.max ? v.slice(0, q.max) : v)}
            placeholder={q.placeholder}
            disabled={q.disabled}
            readOnly={q.readOnly}
            heightSize="md"
          />
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'date-range': {
      const q = p as DateRangeCellProps;
      return (
        <div className={cn('w-full max-w-[22rem]', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          <DateRangePicker
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            aria-invalid={q.invalid || undefined}
            value={q.value}
            onChange={(r) => q.onValueChange?.(r)}
            placeholder={q.placeholder}
            numberOfMonths={q.numberOfMonths}
            calendarProps={q.calendarProps}
            disabled={q.disabled || q.readOnly}
          />
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'switch': {
      const q = p as SwitchCellProps;
      return (
        <div className={cn(q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          <Switch
            id={q.id}
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            aria-invalid={q.invalid || undefined}
            checked={q.checked}
            onCheckedChange={q.readOnly ? undefined : q.onCheckedChange}
            aria-readonly={q.readOnly || undefined}
            disabled={q.disabled}
          />
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'slider': {
      const q = p as SliderCellProps;
      const fmt = q.formatValue ?? ((v: number) => String(v));
      return (
        <div className={cn('w-full max-w-48', q.invalid && q.errorMessage && 'py-2', reveal(q.revealOnHover))}>
          <div className="flex w-full items-center gap-2">
          <span aria-hidden="true" className="shrink-0 text-body-m font-medium tabular-nums">
            {fmt(q.value)}
          </span>
          <Slider
            className="flex-1"
            aria-label={q.label}
            aria-labelledby={q.labelledBy}
            aria-describedby={[q.describedBy, q.invalid && q.errorMessage ? errId : null].filter(Boolean).join(' ') || undefined}
            value={[q.value]}
            onValueChange={(v) => q.onValueChange?.(v[0])}
            min={q.min}
            max={q.max}
            step={q.step}
            formatValue={(v) => fmt(v)}
            disabled={q.disabled || q.readOnly}
            invalid={q.invalid}
          />
          </div>
          {q.invalid && <ErrorText id={errId}>{q.errorMessage}</ErrorText>}
        </div>
      );
    }
    case 'selector': {
      const q = p as SelectorCellProps;
      return (
        // A wider hit area around the checkbox.
        <label className="-m-2 flex cursor-pointer items-center p-2">
          <Checkbox checked={q.checked} onCheckedChange={(c) => q.onCheckedChange?.(c === true)} disabled={q.disabled} aria-label={q.label} />
        </label>
      );
    }
    case 'menu': {
      const q = p as MenuCellProps;
      return <div className={cn('flex items-center', reveal(q.revealOnHover))}>{q.children}</div>;
    }
    case 'custom':
      return <>{(p as CustomCellProps).children}</>;
  }
}
