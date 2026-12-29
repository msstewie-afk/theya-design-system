'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, Globe, Lock, OpenNewWindow } from 'iconoir-react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { Separator } from '../../ui/separator';
import { Stepper } from '../../ui/stepper';
import { CompletionScreen } from './completion-screen';
import { OrderReview } from './order-review';
import { PaymentMethod, type PaymentMethodHandle, type PaymentState } from './payment-method';
import { PricedOptions } from './priced-options';
import { OrderSummary, computeTotals, type OrderLine } from './shared';
import { fillNode, useTheyaI18n } from '../../../lib/i18n';

export interface CheckoutProps {
  /** Signed-in account; the receipt goes here. */
  email?: string;
  taxRate?: number;
  taxLabel?: string;
  /** "Back to cart" in the header. */
  onExit?: () => void;
  onComplete?: (order: { lines: OrderLine[]; total: number }) => void;
  /** How long the demo charge takes, ms. */
  chargeDelay?: number;
  className?: string;
}

const STEPS = ['options', 'payment', 'review'] as const;

const STUDIOS: Record<string, string> = { helios: 'Helios Studio', selene: 'Selene Weddings', l4: 'Studio L4' };
// Retention for original files in the Mnemosyne archive.
const ARCHIVE: Record<string, { title: string; label: string; monthly: number }> = {
  standard: { title: 'Standard', label: 'Originals kept 30 days', monthly: 0 },
  extended: { title: 'Extended', label: 'Originals kept 1 year', monthly: 4 },
  permanent: { title: 'Permanent', label: 'Originals kept until you delete them', monthly: 12 },
};

/**
 * An enclosed checkout: no app navigation to wander off into, just the
 * brand, a "secure checkout" note and a way back to the cart. A Stepper
 * shows where you are (completed steps link back), forms stay one column,
 * and the order summary with the full cost rides along on every step. The
 * review step charges; the completion screen ends with a next step.
 */
export function Checkout({ email = 'thea@aether.photo', taxRate = 0.2, taxLabel: taxLabelProp, onExit, onComplete, chargeDelay = 1200, className }: CheckoutProps) {
  const { t, locale } = useTheyaI18n();
  const T = t.commerce.checkout;
  const plans = t.commerce.plans;
  const steps = STEPS.map((id) => ({ id, ...T.steps[id] }));
  const taxLabel = taxLabelProp ?? T.vat(new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(taxRate));
  const [step, setStep] = useState(0);
  const [period, setPeriod] = useState('yearly');
  const [studio, setStudio] = useState('selene');
  const [archive, setArchive] = useState('standard');
  const [payment, setPayment] = useState<PaymentState | null>(null);
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const paymentRef = useRef<PaymentMethodHandle>(null);
  const cardSummary = useRef('');
  const headingId = useId();

  const yearly = period === 'yearly';
  const lines = useMemo<OrderLine[]>(() => {
    const months = yearly ? 12 : 1;
    const out: OrderLine[] = [
      { id: 'plan', name: 'Pro plan', detail: yearly ? T.billedYearly : T.billedMonthly, unitPrice: yearly ? 288 : 30, quantity: 1 },
      { id: 'portal', name: 'selene-weddings.aether.photo', detail: 'Client portal · 1 year', unitPrice: 14, quantity: 1 },
    ];
    const a = ARCHIVE[archive];
    if (a.monthly) out.push({ id: 'archive', name: 'Mnemosyne archive', detail: a.label, unitPrice: a.monthly * months, quantity: 1 });
    if (studio === 'l4') out.push({ id: 'studio', name: 'Studio L4 seat', detail: 'Satellite studio', unitPrice: 3 * months, quantity: 1 });
    return out;
  }, [yearly, archive, studio, T]);
  const totals = computeTotals(lines, { taxRate });

  const goTo = (i: number) => {
    setStep(i);
    requestAnimationFrame(() => document.getElementById(headingId)?.focus());
  };
  const next = () => {
    if (step === 1) {
      if (!paymentRef.current?.validate()) return;
      if (payment?.method === 'card') cardSummary.current = T.cardEnding(payment.brand === 'unknown' ? t.commerce.payment.card : payment.brand[0].toUpperCase() + payment.brand.slice(1), payment.card.number.slice(-4));
      else cardSummary.current = 'PayPal';
    }
    goTo(step + 1);
  };
  const pay = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setDone(true);
      onComplete?.({ lines, total: totals.total });
    }, chargeDelay);
  };

  return (
    <div data-slot="checkout" className={cn('flex min-h-full w-full flex-col bg-[var(--color-bg-surface-bg-surface-base)]', className)}>
      {/* Enclosed: brand + reassurance + one way out, no app navigation. */}
      <header className="flex items-center justify-between gap-4 border-b border-solid border-[var(--color-border-border-subtle)] px-6 py-4">
        {/* Reassurance under the brand, not squeezed between it and the way out. */}
        <div className="flex min-w-0 flex-col">
          <span className="font-body text-body-l font-semibold text-[var(--color-text-text)]">Aether</span>
          <span className="flex items-center gap-1 font-body text-body-s text-[var(--color-text-text-subtle)]">
            <Lock className="size-4 shrink-0 text-[var(--color-icon-icon-success)]" aria-hidden="true" />
            {T.secure}
          </span>
        </div>
        {onExit && !done ? (
          <Button appearance="ghost" tone="secondary" size="sm" leftIcon={<ArrowLeft className="rtl:-scale-x-100" />} onClick={onExit}>
            {T.backToCart}
          </Button>
        ) : (
          <span />
        )}
      </header>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8">
        {done ? (
          // The review (and the Pay button, natively disabled while the
          // charge runs) is replaced by this screen, so focus would end on
          // <body>; focusOnMount lands it on the result title instead, which
          // also announces the outcome.
          <CompletionScreen
            focusOnMount
            description="Your Pro plan is active and selene-weddings.aether.photo is live."
            orderNumber="AE-20261003-4821"
            email={email}
            onResendEmail={() => undefined}
            details={[
              { term: T.plan, value: T.planBilled('Pro', yearly) },
              { term: 'Studio', value: STUDIOS[studio] },
              { term: 'Archive', value: ARCHIVE[archive].label },
              { term: T.paidWith, value: cardSummary.current },
            ]}
            primaryAction={{ label: 'Open your galleries', icon: <OpenNewWindow /> }}
            secondaryActions={[
              { label: 'Set up client portal', icon: <Globe /> },
              { label: T.invoice, icon: <Download /> },
            ]}
          />
        ) : (
          <>
            <Stepper steps={steps} current={step} onStepClick={placing ? undefined : goTo} aria-label={T.progress} />
            <h1 id={headingId} tabIndex={-1} className="sr-only">
              {T.step(step + 1, steps.length, steps[step].label)}
            </h1>

            {/* The form steps stay mounted under the review, so Edit brings
                back exactly what was entered (card details included). */}
            {step === 2 && (
              <OrderReview
                lines={lines}
                totals={totals}
                taxLabel={taxLabel}
                placing={placing}
                onPlaceOrder={pay}
                legal={T.legal}
                sections={[
                  { id: 'account', title: T.account, rows: [{ term: T.email, value: email }] },
                  {
                    id: 'options',
                    title: T.steps.options.label,
                    onEdit: () => goTo(0),
                    rows: [
                      { term: T.billing, value: yearly ? plans.yearly : plans.monthly },
                      { term: 'Studio', value: STUDIOS[studio] },
                      { term: 'Archive', value: ARCHIVE[archive].label },
                    ],
                  },
                  { id: 'payment', title: T.steps.payment.label, onEdit: () => goTo(1), rows: [{ term: T.method, value: cardSummary.current }] },
                ]}
              />
            )}
            <div hidden={step === 2} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
              <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
                {/* Both steps stay mounted so going back keeps what was entered. */}
                <div hidden={step !== 0} className="flex flex-col gap-6">
                  <PricedOptions
                    legend={plans.period}
                    priceMode="total"
                    value={period}
                    onValueChange={setPeriod}
                    columns={2}
                    options={[
                      { value: 'monthly', title: plans.monthly, description: '$30 a month, cancel anytime', price: 30, priceUnit: '/ mo' },
                      { value: 'yearly', title: plans.yearly, description: '$24 a month, save 20%', price: 288, priceUnit: '/ year' },
                    ]}
                  />
                  <PricedOptions
                    legend="Studio"
                    appearance="list"
                    description="Galleries and client portals on this plan belong to this studio."
                    value={studio}
                    onValueChange={setStudio}
                    options={[
                      { value: 'helios', title: 'Helios Studio', description: 'Commercial and product', price: 0 },
                      { value: 'selene', title: 'Selene Weddings', description: 'Weddings and night shoots', price: 0 },
                      { value: 'l4', title: 'Studio L4', description: 'Satellite studio, one extra seat', price: 3, priceUnit: '/ mo' },
                    ]}
                  />
                  <PricedOptions
                    legend="Archive"
                    appearance="list"
                    description="How long Mnemosyne keeps your original files."
                    value={archive}
                    onValueChange={setArchive}
                    options={Object.entries(ARCHIVE).map(([value, a]) => ({ value, title: a.title, description: a.label, price: a.monthly, priceUnit: '/ mo' }))}
                  />
                </div>
                <div hidden={step !== 1} className="flex flex-col gap-4">
                  <p className="font-body text-body-s text-[var(--color-text-text-subtle)]">
                    {fillNode(T.signedInAs, <span className="font-medium text-[var(--color-text-text)]">{email}</span>)}
                  </p>
                  <PaymentMethod ref={paymentRef} onChange={setPayment} />
                </div>
                <Separator />
                <div className="flex flex-wrap justify-between gap-3">
                  <Button appearance="outlined" tone="secondary" size="xl" leftIcon={<ArrowLeft className="rtl:-scale-x-100" />} disabled={step === 0} onClick={() => goTo(step - 1)} className="max-sm:w-full">
                    {T.back}
                  </Button>
                  <Button appearance="filled" tone="primary" size="xl" rightIcon={<ArrowRight className="rtl:-scale-x-100" />} onClick={next} className="max-sm:w-full">
                    {step === 0 ? T.toPayment : T.toReview}
                  </Button>
                </div>
              </div>
              <OrderSummary lines={lines} totals={totals} taxLabel={taxLabel} className="lg:sticky lg:top-6">
                <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">{T.reviewNote}</p>
              </OrderSummary>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
