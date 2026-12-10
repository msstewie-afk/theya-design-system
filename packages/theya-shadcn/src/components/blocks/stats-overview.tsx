'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { ArrowRight, CheckCircle, Copyright, Eye, MediaImageList, Pause, Refresh, WarningTriangle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { AreaChart, type AreaChartPoint } from '../ui/area-chart';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Stat, type StatDelta, type StatTone } from '../ui/stat';
import { StatusDot } from '../ui/status-dot';
import { Timeline, TimelineDescription, TimelineItem, TimelineTitle } from '../ui/timeline';
import { QuotaBar } from '../ui/quota-bar';

type StatusTone = NonNullable<ComponentProps<typeof StatusDot>['tone']>;
type UsageSegment = ComponentProps<typeof QuotaBar>['segments'][number];

export type AttentionTone = 'warning' | 'danger';

export interface AttentionItem {
  /** Mono identifier of the resource: a portal address, a file name. */
  id: string;
  tone: AttentionTone;
  /** A short word before the reason ("Error", "Paused"), so status isn't colour alone. */
  severity: string;
  reason: string;
  /** The main action, as a verb. */
  actionLabel: string;
}

export interface StatsOverviewStat {
  label: string;
  value: string | number;
  icon?: ReactNode;
  tone?: StatTone;
  toneLabel?: string;
  delta?: StatDelta;
}

export interface StatsOverviewActivity {
  tone: StatusTone;
  icon: ReactNode;
  time: string;
  title: string;
  description: ReactNode;
}

export interface StatsOverviewQuota {
  label: string;
  used: number;
  total: number;
  /** "GB" */
  unit?: string;
}

export interface StatsOverviewProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Page heading. Default: the localized "Dashboard". */
  title?: string;
  /** Subtitle line below the title. */
  summary?: ReactNode;
  /** Worst-first items needing action; the lede. Empty = healthy state. */
  attention?: AttentionItem[];
  /** Total the attention badge counts "n of" (e.g. all galleries). */
  attentionTotal?: number;
  /** KPI cards (a 2-up / lg:4-up grid). */
  stats?: StatsOverviewStat[];
  /** AreaChart points for the gallery-views chart. */
  requests?: AreaChartPoint[];
  /** Accessible name for the gallery-views chart. Default: a summary with the numbers and the trend. */
  requestsAriaLabel?: string;
  /** Metered resources: one Progress bar each. */
  quotas?: StatsOverviewQuota[];
  /** Breakdown of one pool, a segmented QuotaBar below the quota bars. */
  capacity?: UsageSegment[];
  /** Denominator for the capacity segments. */
  capacityTotal?: number;
  /** Formats the values on the capacity bar. */
  capacityFormat?: (n: number) => string;
  /** Recent activity, a Timeline. Hidden when empty. */
  activity?: StatsOverviewActivity[];
  /** Fires when an attention item's action is clicked. Without it the rows have no buttons. */
  onAttentionAction?: (item: AttentionItem) => void;
  /** Fires when "View all" is clicked (a button). */
  onViewAll?: () => void;
  /** "View all" link target (an anchor). */
  viewAllHref?: string;
}

const NEAR_LIMIT = 90;

const DEFAULT_ATTENTION: AttentionItem[] = [
  { id: 'othrys.aether.photo', tone: 'danger', severity: 'Error', reason: 'Client portal unreachable · 14 downloads failed', actionLabel: 'Investigate' },
  { id: 'GOLDEN_0907.tif', tone: 'danger', severity: 'Error', reason: 'Print license expired · 3 orders on hold', actionLabel: 'Renew license' },
  { id: 'selene-weddings.aether.photo', tone: 'warning', severity: 'Paused', reason: 'Over download limit · paused yesterday', actionLabel: 'Resume portal' },
];
const DEFAULT_STATS: StatsOverviewStat[] = [
  { label: 'Active galleries', value: 9, icon: <MediaImageList />, delta: { value: '+4 this month', direction: 'up' } },
  { label: 'Open issues', value: 2, icon: <WarningTriangle />, tone: 'warning', toneLabel: 'needs attention', delta: { value: '+1 today', direction: 'down' } },
  { label: 'Licenses expiring', value: 3, icon: <Copyright />, tone: 'warning', toneLabel: 'due soon', delta: { value: 'within 30 days', direction: 'flat' } },
  { label: 'Views / day', value: '7.1K', icon: <Eye />, tone: 'primary', toneLabel: 'latest day', delta: { value: '+9% vs last week', direction: 'up' } },
];
const DEFAULT_REQUESTS: AreaChartPoint[] = [5.1, 5.4, 5.8, 6, 5.7, 6.3, 6.6, 6.9, 6.5, 7.4, 7.7, 8.1, 7.6, 7.1].map((value, i) => ({ label: `Jun ${i + 1}`, value }));
const DEFAULT_QUOTAS: StatsOverviewQuota[] = [
  { label: 'Storage', used: 346, total: 384, unit: 'GB' },
  { label: 'Downloads', used: 812, total: 1000, unit: 'GB' },
];
const DEFAULT_CAPACITY: UsageSegment[] = [
  { label: 'Originals', value: 168 },
  { label: 'Edits', value: 92 },
  { label: 'Archive', value: 64 },
  { label: 'Exports', value: 22 },
];
const DEFAULT_ACTIVITY: StatsOverviewActivity[] = [
  { tone: 'success', icon: <CheckCircle />, time: '2h ago', title: 'License renewed', description: <><span className="font-mono">DAWN_0412.jpg</span> · print rights, 1 year</> },
  { tone: 'primary', icon: <Refresh />, time: '5h ago', title: 'Export finished', description: 'Golden hour · 248 photos, 3.2 GB' },
  { tone: 'warning', icon: <Pause />, time: 'yesterday', title: 'Portal paused', description: <><span className="font-mono">selene-weddings.aether.photo</span> · over download limit</> },
  { tone: 'danger', icon: <WarningTriangle />, time: '2d ago', title: 'Storage almost full', description: 'Helios Studio · 346 GB of 384 GB used' },
];

const gb = (n: number) => `${n} GB`;
const pctOf = (used: number, total: number) => Math.round(Math.min(100, Math.max(0, total > 0 ? (used / total) * 100 : 0)));

// Heading shared by the attention block and the recent-activity block.
const SECTION_TITLE = 'font-body text-body-l font-semibold leading-tight text-[var(--color-text-text)]';

/**
 * The first screen of an account, triage first: what needs attention, then
 * the key numbers, gallery views beside usage, then recent activity. Every
 * prop is optional and falls back to seeded data.
 */
export function StatsOverview({
  title,
  summary,
  attention = DEFAULT_ATTENTION,
  attentionTotal,
  stats = DEFAULT_STATS,
  requests = DEFAULT_REQUESTS,
  requestsAriaLabel,
  quotas = DEFAULT_QUOTAS,
  capacity = DEFAULT_CAPACITY,
  capacityTotal = 384,
  capacityFormat = gb,
  activity = DEFAULT_ACTIVITY,
  onAttentionAction,
  onViewAll,
  viewAllHref,
  className,
  ...props
}: StatsOverviewProps) {
  const { t } = useTheyaI18n();
  const T = t.statsOverview;
  const ids = useId();

  const first = requests[0];
  const last = requests[requests.length - 1];
  const peak = requests.reduce<AreaChartPoint | undefined>((a, b) => (!a || b.value > a.value ? b : a), undefined);
  const rising = Boolean(first && last && last.value >= first.value);
  const chartName =
    requestsAriaLabel ?? (first && last && peak ? T.chartSummary(requests.length, `${first.value}K`, first.label, `${peak.value}K`, peak.label, `${last.value}K`, last.label, rising) : T.noData);
  const anyNear = quotas.some((q) => pctOf(q.used, q.total) >= NEAR_LIMIT);
  const showViewAll = attention.length > 0 && (viewAllHref || onViewAll);

  return (
    <div className={cn('mx-auto flex w-full max-w-[73.75rem] flex-col gap-5 px-4 py-8 sm:gap-6 md:px-6', className)} {...props}>
      <header className="min-w-0">
        <h1 className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">{title ?? T.title}</h1>
        {summary && <p className="mt-1 font-body text-body-s text-[var(--color-text-text-subtler)]">{summary}</p>}
      </header>

      <div className="flex flex-col gap-4">
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className={SECTION_TITLE}>{T.needsAttention}</h2>
            <CardDescription>{attention.length > 0 ? T.attentionHint : T.healthyHint}</CardDescription>
          </div>
          {attention.length > 0 && (
            <span className="flex h-[1lh] items-center font-body text-body-l leading-tight">
              <Badge tone="warning">
                <StatusDot tone="warning" />
                <span className="tabular-nums">{attentionTotal ? T.ofTotal(attention.length, attentionTotal) : attention.length}</span>
              </Badge>
            </span>
          )}
        </div>

        {attention.length > 0 ? (
          <ul role="list" className="flex flex-col overflow-hidden rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]">
            {attention.map((a) => (
              <li
                key={a.id}
                className="relative flex flex-col gap-3 px-5 py-4 after:absolute after:inset-x-5 after:bottom-0 after:h-px after:bg-[var(--color-border-border-subtler)] last:after:hidden sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <StatusDot tone={a.tone} />
                    <span className="sr-only">{a.severity}: </span>
                    <span className="truncate font-mono text-body-m font-code-medium">{a.id}</span>
                  </div>
                  <p
                    className={cn(
                      'flex items-start gap-1 ps-[calc(0.4375rem+0.5rem)] font-body text-body-s',
                      a.tone === 'danger' ? 'text-[var(--color-text-text-danger)]' : 'text-[var(--color-text-text-warning)]',
                    )}
                  >
                    <span className="flex h-[1lh] shrink-0 items-center">
                      <WarningTriangle aria-hidden="true" className="size-3.5" />
                    </span>
                    <span className="min-w-0 break-words">
                      <span className="font-medium">{a.severity}</span> · {a.reason}
                    </span>
                  </p>
                </div>
                {onAttentionAction && (
                  <Button appearance="outlined" tone="secondary" className="max-md:h-11 max-md:w-full" aria-label={`${a.actionLabel}: ${a.id}`} onClick={() => onAttentionAction(a)}>
                    {a.actionLabel}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          // A healthy account: a success notice, not an empty card row.
          <Alert tone="success">
            <CheckCircle />
            <AlertDescription>{T.allClear}</AlertDescription>
          </Alert>
        )}

        {showViewAll && (
          <div>
            {viewAllHref ? (
              <Button asChild appearance="ghost" tone="secondary" size="md" rightIcon={<ArrowRight className="rtl:-scale-x-100" />}>
                <a href={viewAllHref}>{T.viewAll}</a>
              </Button>
            ) : (
              <Button appearance="ghost" tone="secondary" size="md" rightIcon={<ArrowRight className="rtl:-scale-x-100" />} onClick={onViewAll}>
                {T.viewAll}
              </Button>
            )}
          </div>
        )}
      </div>

      <Separator />

      <section aria-labelledby={`${ids}-kpi`}>
        <h2 id={`${ids}-kpi`} className="sr-only">
          {T.keyFigures}
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} variant="card" label={s.label} value={s.value} icon={s.icon} tone={s.tone} toneLabel={s.toneLabel} delta={s.delta} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-wrap">
            <div className="min-w-0">
              <CardTitle>{T.views}</CardTitle>
              <CardDescription>{T.viewsHint}</CardDescription>
            </div>
            {rising && (
              <Badge tone="success">
                <StatusDot tone="success" />
                {T.healthy}
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            <AreaChart data={requests} height={240} yStep={2} unit="K" ariaLabel={chartName} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-wrap">
            <div className="min-w-0">
              <CardTitle>{T.usage}</CardTitle>
              <CardDescription>{T.usageHint}</CardDescription>
            </div>
            {anyNear && (
              <Badge tone="warning">
                <StatusDot tone="warning" />
                {T.nearLimitBadge}
              </Badge>
            )}
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {quotas.map((q) => {
              const pct = pctOf(q.used, q.total);
              const near = pct >= NEAR_LIMIT;
              const unit = q.unit ? ` ${q.unit}` : '';
              const used = `${q.used}${unit}`;
              const total = `${q.total}${unit}`;
              const name = [`${q.label}: ${used} ${T.of} ${total}`, T.percent(pct), near ? T.nearLimit : null].filter(Boolean).join(', ');
              return (
                <div key={q.label} className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-body text-body-s">
                    <span className="font-medium">{q.label}</span>
                    <span className="text-[var(--color-text-text-subtler)]">
                      <span className="tabular-nums text-[var(--color-text-text)]">{used}</span> {T.of} <span className="tabular-nums">{total}</span>{' '}
                      <span className={cn('font-medium tabular-nums', near ? 'text-[var(--color-text-text-warning)]' : 'text-[var(--color-text-text-subtler)]')}>
                        ({pct}%{near && `, ${T.nearLimit}`})
                      </span>
                    </span>
                  </div>
                  <Progress value={pct} aria-label={name} />
                </div>
              );
            })}
            {capacity.length > 0 && (
              <div className="flex flex-col gap-2 border-t border-solid border-[var(--color-border-border-subtler)] pt-4">
                <p className="font-body text-body-s font-medium">{T.breakdown}</p>
                <QuotaBar segments={capacity} total={capacityTotal} formatValue={capacityFormat} />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {activity.length > 0 && (
        <>
          <Separator />
          <div className="flex flex-col gap-4">
            <h2 className={SECTION_TITLE}>{T.recentActivity}</h2>
            <Timeline aria-label={T.activityLabel}>
              {activity.map((a, i) => (
                <TimelineItem key={i} tone={a.tone as never} icon={a.icon} time={a.time}>
                  <TimelineTitle>{a.title}</TimelineTitle>
                  <TimelineDescription>{a.description}</TimelineDescription>
                </TimelineItem>
              ))}
            </Timeline>
          </div>
        </>
      )}
    </div>
  );
}
