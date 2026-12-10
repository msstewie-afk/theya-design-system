'use client';

import { Fragment, useId } from 'react';
import type { ReactNode } from 'react';
import { ArrowUpRight, CreditCard, GraphUp } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Badge, type BadgeTone } from '../ui/badge';
import { Button } from '../ui/button';
import { CardDescription } from '../ui/card';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Stat, type StatTone } from '../ui/stat';
import { StatusDot, type StatusTone } from '../ui/status-dot';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { QuotaBar, type QuotaSegment } from '../ui/quota-bar';

export interface PlanInfo {
  name: string;
  /** Shown large, e.g. "$79 / mo". */
  price?: string;
  /** Muted line next to the price, e.g. "Renews Jul 1, 2026". */
  renewal?: string;
  /** Tone of the plan-name badge. Default primary. */
  tone?: BadgeTone;
}

export interface PlanStat {
  label: string;
  value: string | number;
  /** One line under the value, e.g. "Due Jul 1, 2026". */
  hint?: string;
  tone?: StatTone;
  /** Spoken (and shown) meaning of the tone, so it never rides on colour alone. */
  toneLabel?: string;
}

export interface PlanQuota {
  label: string;
  used: number;
  total: number;
  /** Appended to both numbers, e.g. "GB". */
  unit?: string;
}

export type PlanInvoiceStatus = 'paid' | 'due' | 'failed';

export interface PlanInvoice {
  id: string;
  date: string;
  amount: string;
  status: PlanInvoiceStatus;
}

export interface PlanUsageProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  /** Visually hidden h2 that names the block. */
  title?: string;
  plan?: PlanInfo;
  /** KPI cards: one, two or three to a row. */
  stats?: PlanStat[];
  /** One bar per quota. */
  quotas?: PlanQuota[];
  /** Parts of one storage pool, drawn as a single stacked bar. */
  storageBreakdown?: QuotaSegment[];
  /** Size of the pool. Defaults to the sum of the parts. */
  storageTotal?: number;
  storageUnit?: string;
  invoices?: PlanInvoice[];
  /** Shows the upgrade button; without it there is no button at all. */
  onUpgrade?: () => void;
  upgradeLabel?: string;
}

/** From this share of a quota on, the row says "near limit" in words, not only in colour. */
const NEAR_LIMIT = 85;

const INVOICE_STATUS: Record<PlanInvoiceStatus, { tone: StatusTone; label: string }> = {
  paid: { tone: 'success', label: 'Paid' },
  due: { tone: 'warning', label: 'Due' },
  failed: { tone: 'danger', label: 'Failed' },
};

/** Rounded share of `total`, kept within 0..100; an empty total reads as 0. */
function percentOf(used: number, total: number): number {
  if (!total) return 0;
  return Math.min(100, Math.max(0, Math.round((used / total) * 100)));
}

// Demo data, so the block renders on its own.
const DEMO_PLAN: PlanInfo = { name: 'Pro', price: '$79 / mo', renewal: 'Renews Jul 1, 2026', tone: 'primary' };

const DEMO_STATS: PlanStat[] = [
  { label: 'Current spend', value: '$79.00', hint: 'This billing period' },
  { label: 'Next invoice', value: '$112.40', hint: 'Due Jul 1, 2026', tone: 'warning', toneLabel: 'includes overage' },
  { label: 'Galleries', value: '9 of 12', hint: 'Included in plan', tone: 'primary', toneLabel: 'within plan' },
];

const DEMO_QUOTAS: PlanQuota[] = [
  { label: 'Downloads', used: 812, total: 1000, unit: 'GB' },
  { label: 'Storage', used: 288, total: 384, unit: 'GB' },
];

const DEMO_STORAGE: QuotaSegment[] = [
  { label: 'Originals', value: 148 },
  { label: 'Edits', value: 76 },
  { label: 'Archive', value: 48 },
  { label: 'Exports', value: 16 },
];

// The demo pool is the Storage quota (384 GB), so part of the bar stays free.
const DEMO_STORAGE_TOTAL = 384;

const DEMO_INVOICES: PlanInvoice[] = [
  { id: 'inv-2026-006', date: 'Jun 1, 2026', amount: '$79.00', status: 'due' },
  { id: 'inv-2026-005', date: 'May 1, 2026', amount: '$79.00', status: 'paid' },
  { id: 'inv-2026-004', date: 'Apr 1, 2026', amount: '$94.20', status: 'paid' },
  { id: 'inv-2026-003', date: 'Mar 1, 2026', amount: '$79.00', status: 'failed' },
  { id: 'inv-2026-002', date: 'Feb 1, 2026', amount: '$79.00', status: 'paid' },
];

/** h3 with a muted line under it, and an optional status on the heading's own line. */
function SectionHeading({ title, description, aside, wrap }: { title: string; description: string; aside?: ReactNode; wrap?: boolean }) {
  return (
    <div className={wrap ? 'flex min-w-0 flex-wrap items-start justify-between gap-2' : 'flex min-w-0 items-start justify-between gap-2'}>
      <div className="min-w-0">
        <h3 className="font-body text-body-l font-semibold leading-tight text-[var(--color-text-text)]">{title}</h3>
        <CardDescription>{description}</CardDescription>
      </div>
      {aside}
    </div>
  );
}

function QuotaRow({ quota }: { quota: PlanQuota }) {
  const percent = percentOf(quota.used, quota.total);
  const near = percent >= NEAR_LIMIT;
  const suffix = quota.unit ? ` ${quota.unit}` : '';
  const used = `${quota.used}${suffix}`;
  const total = `${quota.total}${suffix}`;
  // The bar's name repeats everything the row shows in text.
  const name = `${quota.label}: ${used} of ${total}, ${percent} percent${near ? ', near limit' : ''}`;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <span className="font-body text-body-s font-medium">{quota.label}</span>
        <span className="font-body text-body-s text-[var(--color-text-text-subtler)]">
          <span className="tabular-nums text-[var(--color-text-text)]">{used}</span> of <span className="tabular-nums">{total}</span>{' '}
          <span className={cn('font-medium tabular-nums', near ? 'text-[var(--color-text-text-warning)]' : 'text-[var(--color-text-text-subtler)]')}>
            ({percent}%{near && ', near limit'})
          </span>
        </span>
      </div>
      <Progress value={percent} aria-label={name} />
    </div>
  );
}

/**
 * Billing & usage at a glance: the current plan, KPI cards, quota bars with a
 * storage breakdown, and recent invoices. Status is always a word, never only a colour.
 */
export function PlanUsage({
  className,
  title = 'Billing & usage',
  plan = DEMO_PLAN,
  stats = DEMO_STATS,
  quotas = DEMO_QUOTAS,
  storageBreakdown = DEMO_STORAGE,
  storageTotal,
  storageUnit = 'GB',
  invoices = DEMO_INVOICES,
  onUpgrade,
  upgradeLabel = 'Upgrade plan',
  ...props
}: PlanUsageProps) {
  const statsHeadingId = useId();
  const poolSize =
    storageTotal ?? (storageBreakdown === DEMO_STORAGE ? DEMO_STORAGE_TOTAL : storageBreakdown.reduce((sum, part) => sum + part.value, 0));

  // Empty sections are skipped together with the separator before them.
  const sections: { key: string; node: ReactNode }[] = [];

  if (stats.length > 0) {
    sections.push({
      key: 'stats',
      node: (
        <section aria-labelledby={statsHeadingId}>
          <h3 id={statsHeadingId} className="sr-only">
            Billing at a glance
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <Stat
                key={stat.label}
                label={stat.label}
                value={stat.value}
                tone={stat.tone}
                toneLabel={stat.toneLabel}
                delta={stat.hint ? { value: stat.hint, direction: 'flat' } : undefined}
              />
            ))}
          </div>
        </section>
      ),
    });
  }

  if (quotas.length > 0 || storageBreakdown.length > 0) {
    sections.push({
      key: 'usage',
      node: (
        <div className="flex flex-col gap-4">
          <SectionHeading
            wrap
            title="Usage this period"
            description="Metered against your plan quota"
            aside={
              quotas.length > 0 && (
                // One heading line tall, so the badge sits on the title's line.
                <span className="flex h-[1lh] items-center font-body text-body-l leading-tight">
                  <Badge tone="neutral">
                    <GraphUp aria-hidden="true" />
                    <span className="tabular-nums">{quotas.length}</span> metered
                  </Badge>
                </span>
              )
            }
          />
          <div className="flex flex-col gap-5">
            {quotas.map((quota) => (
              <QuotaRow key={quota.label} quota={quota} />
            ))}
            {storageBreakdown.length > 0 && (
              <div className={cn('flex flex-col gap-2', quotas.length > 0 && 'border-t border-solid border-[var(--color-border-border-subtler)] pt-4')}>
                <p className="font-body text-body-s font-medium">Storage breakdown</p>
                <QuotaBar segments={storageBreakdown} total={poolSize} formatValue={(n) => `${n} ${storageUnit}`} />
              </div>
            )}
          </div>
        </div>
      ),
    });
  }

  if (invoices.length > 0) {
    sections.push({
      key: 'invoices',
      node: (
        <div className="flex flex-col gap-4">
          <SectionHeading
            title="Recent invoices"
            description="Your latest billing statements"
            aside={
              <span className="flex h-[1lh] shrink-0 items-center font-body text-body-l leading-tight">
                <CreditCard className="size-4 shrink-0 text-[var(--color-icon-icon-subtle)]" aria-hidden="true" />
              </span>
            }
          />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-end">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => {
                const status = INVOICE_STATUS[invoice.status];
                return (
                  <TableRow key={invoice.id}>
                    <TableCell className="whitespace-nowrap max-sm:font-medium">{invoice.id}</TableCell>
                    <TableCell label="Date" className="whitespace-nowrap text-[var(--color-text-text-subtler)]">
                      {invoice.date}
                    </TableCell>
                    {/* Right-aligned figures on wide screens; on a phone the stacked row reads from the start. */}
                    <TableCell label="Amount" className="whitespace-nowrap text-end tabular-nums max-sm:text-start">
                      {invoice.amount}
                    </TableCell>
                    <TableCell label="Status">
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <StatusDot tone={status.tone} />
                        {status.label}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      ),
    });
  }

  return (
    <div className={cn('flex flex-col gap-5 sm:gap-6', className)} {...props}>
      <h2 className="sr-only">{title}</h2>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-[var(--size-border-radius-border-radius-md)] bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-icon-icon-primary)]"
          >
            <CreditCard className="size-5" />
          </span>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-body text-body-s text-[var(--color-text-text-subtler)]">Current plan</span>
              <Badge tone={plan.tone ?? 'primary'}>{plan.name}</Badge>
            </div>
            {(plan.price || plan.renewal) && (
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                {plan.price && <span className="text-body-l font-semibold tabular-nums text-[var(--color-text-text)]">{plan.price}</span>}
                {plan.renewal && <span className="font-body text-body-s text-[var(--color-text-text-subtler)]">{plan.renewal}</span>}
              </p>
            )}
          </div>
        </div>
        {onUpgrade && (
          <Button
            appearance="outlined"
            tone="secondary"
            // Full width and 44 px tall on a phone; the arrow mirrors in RTL.
            className="max-md:h-11 max-md:w-full sm:shrink-0"
            leftIcon={<ArrowUpRight className="rtl:-scale-x-100" aria-hidden="true" />}
            onClick={onUpgrade}
          >
            {upgradeLabel}
          </Button>
        )}
      </div>
      {sections.map((section) => (
        <Fragment key={section.key}>
          <Separator />
          {section.node}
        </Fragment>
      ))}
    </div>
  );
}
