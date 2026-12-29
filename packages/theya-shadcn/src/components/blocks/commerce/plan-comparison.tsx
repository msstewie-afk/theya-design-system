'use client';

import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Minus } from 'iconoir-react';
import { cn } from '../../../lib/utils';
import { useScrollPadding } from '../../../lib/scroll-padding';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { HelpIcon } from '../../ui/help-icon';
import { Switch } from '../../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '../../ui/toggle-group';
import { formatMoney } from './shared';
import { useTheyaI18n } from '../../../lib/i18n';

export type BillingPeriod = 'monthly' | 'yearly';

export interface ComparedPlan {
  id: string;
  name: string;
  description?: string;
  /** Price per month when billed monthly. */
  monthly: number;
  /** Price per month when billed yearly. */
  yearly: number;
  /** One plan at most: gets a "Recommended" badge and the filled button. */
  recommended?: boolean;
}

export interface ComparedFeature {
  id: string;
  label: string;
  /** Explains a term people may not know ("Print licenses", "Client portal"). */
  hint?: ReactNode;
  /** Per plan id: true/false for included or not, or a value in the same unit across plans ("10 GB", "25 GB"). */
  values: Record<string, string | boolean>;
}

export interface PlanComparisonProps {
  plans: ComparedPlan[];
  features: ComparedFeature[];
  /** Period selected at first. Default 'yearly'. */
  defaultPeriod?: BillingPeriod;
  currency?: string;
  onSelect?: (planId: string, period: BillingPeriod) => void;
  /** Current plan, if the person already has one: its button reads "Current plan" and is disabled. */
  currentPlanId?: string;
  className?: string;
}

/**
 * Plans side by side. The period toggle shows the yearly saving up front;
 * values use the same unit in every column; rows that differ read stronger
 * than rows that don't, and "Only differences" hides the identical ones.
 * The plan header row sticks while scrolling the features. Under 768px of
 * its own width the table becomes one tab per plan.
 */
export function PlanComparison({ plans, features, defaultPeriod = 'yearly', currency = 'USD', onSelect, currentPlanId, className }: PlanComparisonProps) {
  const { t, locale } = useTheyaI18n();
  const T = t.commerce.plans;
  const [period, setPeriod] = useState<BillingPeriod>(defaultPeriod);
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  // The plan cards stick to the top while the feature rows scroll under them:
  // reserve their height so a Tab-focused row stops below them (WCAG 2.4.11).
  // Every cell in the sticky row has the row's height, so the first one is measured.
  const stickyRowRef = useRef<HTMLTableCellElement>(null);
  useScrollPadding(stickyRowRef, 'top');
  const diffId = useId();

  const differs = (f: ComparedFeature) => new Set(plans.map((p) => String(f.values[p.id]))).size > 1;
  const rows = onlyDifferences ? features.filter(differs) : features;
  const maxSaving = Math.max(...plans.map((p) => Math.round((1 - p.yearly / p.monthly) * 100)));

  const price = (p: ComparedPlan) => (period === 'yearly' ? p.yearly : p.monthly);
  const action = (p: ComparedPlan) => {
    const isCurrent = p.id === currentPlanId;
    return (
      <Button
        // Tonal, not outlined, for the others: the cards already have borders.
        appearance={p.recommended ? 'filled' : 'tonal'}
        tone={p.recommended ? 'primary' : 'secondary'}
        // md, like every button inside a card (6px radius).
        size="md"
        fullWidth
        disabled={isCurrent}
        onClick={() => onSelect?.(p.id, period)}
        aria-label={isCurrent ? T.currentOf(p.name) : T.chooseFor(p.name, formatMoney(price(p), currency, locale), period === 'yearly')}
      >
        {isCurrent ? T.current : T.choose(p.name)}
      </Button>
    );
  };

  const periodToggle = (
    <ToggleGroup type="single" appearance="outlined" value={period} onValueChange={(v) => v && setPeriod(v as BillingPeriod)} aria-label={T.period}>
      <ToggleGroupItem value="monthly">{T.monthly}</ToggleGroupItem>
      <ToggleGroupItem value="yearly">
        {T.yearly}
        {/* Filled, not tonal: a tinted badge on the selected item's tinted
            fill lost contrast in dark. */}
        {maxSaving > 0 && (
          <Badge tone="success" appearance="filled" className="ms-2">
            {T.save(new Intl.NumberFormat(locale, { style: 'percent' }).format(maxSaving / 100))}
          </Badge>
        )}
      </ToggleGroupItem>
    </ToggleGroup>
  );

  return (
    // Container query, not viewport: the table/tabs switch follows the
    // space the component actually gets (a narrow column, a docs block).
    <div data-slot="plan-comparison" className={cn('@container flex w-full flex-col gap-5', className)}>
      {/* Narrow: the period toggle sits above the tabs. */}
      <div className="@3xl:hidden">{periodToggle}</div>

      {/* Desktop: one table, plan header sticky. */}
      {/* table-fixed + colgroup: the feature column gets a fixed share and
          every plan column the same fluid width. The 12px gap between
          columns comes from border-spacing, not cell padding, so each plan
          card fills its column exactly and the row lines below start and
          end on the card's edges. */}
      <table className="-mx-3 hidden w-[calc(100%+1.5rem)] table-fixed border-separate border-spacing-x-3 border-spacing-y-0 font-body @3xl:table">
        <caption className="sr-only">{T.caption(period === 'yearly')}</caption>
        <colgroup>
          <col className="w-[22%]" />
          {plans.map((p) => (
            <col key={p.id} />
          ))}
        </colgroup>
        <thead>
          {/* Period toggle, centred over the plan cards (its own row so it
              shares the plan columns). */}
          <tr>
            <td className="p-0" />
            <td colSpan={plans.length} className="p-0 pb-5">
              <div className="flex justify-center">{periodToggle}</div>
            </td>
          </tr>
          <tr>
            <th ref={stickyRowRef} scope="col" className="sticky top-0 z-[1] bg-[var(--color-bg-surface-bg-surface-base)] p-0 text-start align-bottom">
              <span className="sr-only">{T.feature}</span>
            </th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className="sticky top-0 z-[1] h-px bg-[var(--color-bg-surface-bg-surface-base)] px-0 pb-4 text-start align-top font-normal">
                <div
                  className={cn(
                    'flex h-full flex-col gap-8 rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid p-4',
                    p.recommended ? 'border-[var(--color-border-border-primary)] bg-[var(--color-bg-primary-bg-primary-subtle)]' : 'border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]',
                  )}
                >
                  {/* Header (name + description) and the buying part (price +
                      button) as two groups, with more air between them. */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-body text-body-l font-semibold text-[var(--color-text-text)]">{p.name}</span>
                      {p.recommended && (
                        <Badge tone="primary" appearance="filled">
                          {T.recommended}
                        </Badge>
                      )}
                    </div>
                    {p.description && <p className={cn('font-body text-body-s', p.recommended ? 'text-[var(--color-text-text-subtler-on-tonal)]' : 'text-[var(--color-text-text-subtler)]')}>{p.description}</p>}
                  </div>
                  <div className="mt-auto flex flex-col gap-3">
                    <PlanPrice plan={p} period={period} currency={currency} tonal={p.recommended} />
                    {action(p)}
                  </div>
                </div>
              </th>
            ))}
          </tr>
          {/* The row filter, under the plan cards on their right edge. */}
          <tr>
            <td className="p-0" />
            <td colSpan={plans.length} className="p-0 pb-4">
              <div className="flex items-center justify-end gap-2">
                <Switch id={diffId} checked={onlyDifferences} onCheckedChange={setOnlyDifferences} />
                <label htmlFor={diffId} className="cursor-pointer font-body text-body-m text-[var(--color-text-text)]">
                  {T.onlyDifferences}
                </label>
              </div>
            </td>
          </tr>
        </thead>
        <tbody>
          {rows.map((f) => {
            const different = differs(f);
            return (
              <tr key={f.id}>
                <th scope="row" className="border-t border-solid border-[var(--color-border-border-subtler)] py-3 pe-4 text-start align-top font-normal">
                  <span className="inline-flex items-center gap-1 font-body text-body-m text-[var(--color-text-text)]">
                    {f.label}
                    {f.hint && <HelpIcon label={T.about(f.label)}>{f.hint}</HelpIcon>}
                  </span>
                </th>
                {plans.map((p) => (
                  <td key={p.id} className="border-t border-solid border-[var(--color-border-border-subtler)] px-4 py-3 align-top">
                    <FeatureValue value={f.values[p.id]} strong={different} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Phone: a tab per plan. */}
      <Tabs defaultValue={plans.find((p) => p.recommended)?.id ?? plans[0]?.id} className="@3xl:hidden">
        <TabsList aria-label={T.plans}>
          {plans.map((p) => (
            <TabsTrigger key={p.id} value={p.id}>
              {p.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {plans.map((p) => (
          <TabsContent key={p.id} value={p.id} className="flex flex-col gap-4 pt-4">
            {p.description && <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">{p.description}</p>}
            <PlanPrice plan={p} period={period} currency={currency} />
            {action(p)}
            <dl className="flex flex-col">
              {features.map((f) => (
                <div key={f.id} className="flex items-start justify-between gap-4 border-t border-solid border-[var(--color-border-border-subtler)] py-3">
                  <dt className="font-body text-body-m text-[var(--color-text-text)]">{f.label}</dt>
                  <dd className="m-0 text-end">
                    <FeatureValue value={f.values[p.id]} strong />
                  </dd>
                </div>
              ))}
            </dl>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function PlanPrice({ plan, period, currency, tonal }: { plan: ComparedPlan; period: BillingPeriod; currency: string; tonal?: boolean }) {
  const { t, locale } = useTheyaI18n();
  const T = t.commerce.plans;
  const perMonth = period === 'yearly' ? plan.yearly : plan.monthly;
  const subtle = tonal ? 'text-[var(--color-text-text-subtler-on-tonal)]' : 'text-[var(--color-text-text-subtler)]';
  return (
    <div className="flex flex-col">
      <span className="font-body text-[var(--color-text-text)]">
        <span className="text-heading-m font-semibold tabular-nums">{formatMoney(perMonth, currency, locale)}</span>
        <span className={cn('text-body-s', subtle)}>{T.perMonth}</span>
      </span>
      <span className={cn('font-body text-body-s', subtle)}>{period === 'yearly' ? T.billedYearly(formatMoney(perMonth * 12, currency, locale)) : T.billedMonthly}</span>
    </div>
  );
}

function FeatureValue({ value, strong }: { value: string | boolean | undefined; strong: boolean }) {
  const T = useTheyaI18n().t.commerce.plans;
  if (value === true)
    return (
      <span className="inline-flex text-[var(--color-icon-icon-success)]">
        <Check className="size-5" aria-hidden="true" />
        <span className="sr-only">{T.included}</span>
      </span>
    );
  if (value === false || value === undefined)
    return (
      // icon-subtle, not -subtler: the dash is the only visible "Not included" (3:1, WCAG 1.4.11).
      <span className="inline-flex text-[var(--color-icon-icon-subtle)]">
        <Minus className="size-5" aria-hidden="true" />
        <span className="sr-only">{T.notIncluded}</span>
      </span>
    );
  return <span className={cn('font-body text-body-m tabular-nums', strong ? 'font-medium text-[var(--color-text-text)]' : 'text-[var(--color-text-text-subtle)]')}>{value}</span>;
}
