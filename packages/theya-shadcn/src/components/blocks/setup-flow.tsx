'use client';

import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useForm, type Resolver, type ResolverResult, type UseFormReturn } from 'react-hook-form';
import { ArrowLeft, ArrowRight, Check, Globe } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from '../ui/description-list';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { OptionCard, OptionCardGroup } from '../ui/option-card';
import { Separator } from '../ui/separator';
import { Stepper } from '../ui/stepper';
import { TextField } from '../ui/text-field';
import { useTheyaI18n } from '../../lib/i18n';

export interface SetupStep {
  id?: string;
  label: string;
  description?: string;
  content?: ReactNode;
  /** Runs on Next before leaving the step; false (or a promise of false) keeps the person here. */
  validate?: () => boolean | Promise<boolean>;
}

export interface SetupFlowNavigation {
  /** Jump to a step by index or id, e.g. from an "Edit" link on a review step. */
  goTo: (step: number | string) => void;
  /** Same as pressing Next, validation included; wire it to Enter in a step's form. */
  next: () => void;
}

const SetupFlowContext = createContext<SetupFlowNavigation | null>(null);

/** Navigation for step content. Only works inside SetupFlow. */
export function useSetupFlow(): SetupFlowNavigation {
  const value = useContext(SetupFlowContext);
  if (!value) throw new Error('useSetupFlow must be used inside SetupFlow.');
  return value;
}

export interface SetupFlowProps {
  title?: string;
  description?: string;
  /** Without steps a demo flow renders: portal, plan, review. */
  steps?: SetupStep[];
  /** Controlled step index; internal otherwise. */
  current?: number;
  onStepChange?: (index: number) => void;
  /** Called from the last step. */
  onComplete?: () => void;
  completeLabel?: string;
  backLabel?: string;
  nextLabel?: string;
  /** Stepper orientation; auto goes vertical on a phone with more than two steps or when they don't fit. */
  orientation?: 'horizontal' | 'vertical' | 'auto';
  /** Spinner on the final button and no navigation while creating. */
  completing?: boolean;
  className?: string;
}

// ---- Demo flow ------------------------------------------------------------

type PlanId = 'free' | 'pro' | 'business';

const PLANS: { value: PlanId; title: string; price: string; description: string }[] = [
  { value: 'free', title: 'Free', price: '$0 / mo', description: '$0 / mo - 1 client portal, 10 GB storage.' },
  { value: 'pro', title: 'Pro', price: '$24 / mo', description: '$24 / mo - 5 client portals, 384 GB storage, nightly archive copies.' },
  { value: 'business', title: 'Business', price: '$60 / mo', description: '$60 / mo - Unlimited client portals, 2 TB storage, priority support.' },
];

type PortalValues = { portal: string };

const HOST = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i;

const portalResolver: Resolver<PortalValues> = async (values): Promise<ResolverResult<PortalValues>> => {
  const portal = values.portal.trim();
  const message = !portal ? 'Enter a portal address.' : HOST.test(portal) ? undefined : 'Enter a valid address, e.g. selene-weddings.aether.photo.';
  if (message) return { values: {}, errors: { portal: { type: 'validate', message } } };
  return { values, errors: {} };
};

function PortalStep({ form }: { form: UseFormReturn<PortalValues> }) {
  const { next } = useSetupFlow();
  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <FormField
          control={form.control}
          name="portal"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel>Portal address</FormLabel>
              <FormControl>
                <TextField
                  {...field}
                  // Only the invalid look: FormMessage below says the text once.
                  error={fieldState.invalid || undefined}
                  type="text"
                  // A web address: URL keyboard, no autocorrect or capitalisation.
                  inputMode="url"
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="selene-weddings.aether.photo"
                  className="font-mono"
                  widthSize="full"
                />
              </FormControl>
              <FormDescription>The address clients will use to see their photos. You can add more portals later.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

function PlanStep({ plan, setPlan }: { plan: PlanId; setPlan: (plan: PlanId) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-body text-body-s font-medium text-[var(--color-text-text)]">Choose a plan</legend>
      <OptionCardGroup aria-label="Plan" value={plan} onValueChange={(v: string) => setPlan(v as PlanId)} className="sm:grid-cols-3">
        {PLANS.map((p) => (
          <OptionCard key={p.value} value={p.value} title={p.title} description={p.description} />
        ))}
      </OptionCardGroup>
      <p className="mt-3 font-body text-body-s text-[var(--color-text-text-subtler)]">You can change your plan at any time. Prices are billed monthly.</p>
    </fieldset>
  );
}

/** "Edit", completed for screen readers with what it edits ("Edit plan"). */
function EditLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 cursor-pointer rounded-[var(--size-border-radius-border-radius-sm)] font-body text-body-s font-medium text-[var(--color-text-text-link)] outline-none hover:text-[var(--color-text-text-link-hover)] focus-visible:focus-ring"
    >
      Edit<span className="sr-only"> {label}</span>
    </button>
  );
}

function ReviewStep({ portal, plan }: { portal: string; plan: PlanId }) {
  const { goTo } = useSetupFlow();
  const chosen = PLANS.find((p) => p.value === plan)!;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-3 rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] p-4">
        <Globe className="mt-0.5 size-5 shrink-0 text-[var(--color-icon-icon-subtle)]" aria-hidden="true" />
        <p className="min-w-0 break-words font-body text-body-s text-[var(--color-text-text)]">
          Review the details below, then create your portal. You can change any of this later from the portal settings.
        </p>
      </div>
      {/* Shows what was actually entered, not a fixed sample. */}
      <DescriptionList>
        <DescriptionItem>
          <DescriptionTerm>Portal address</DescriptionTerm>
          <DescriptionDetails className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 break-all font-mono">{portal || '—'}</span>
            <EditLink label="portal address" onClick={() => goTo('portal')} />
          </DescriptionDetails>
        </DescriptionItem>
        <DescriptionItem>
          <DescriptionTerm>Plan</DescriptionTerm>
          <DescriptionDetails className="flex items-baseline justify-between gap-3">
            <span className="min-w-0">
              {chosen.title}, {chosen.price}
            </span>
            <EditLink label="plan" onClick={() => goTo('plan')} />
          </DescriptionDetails>
        </DescriptionItem>
        <DescriptionItem>
          <DescriptionTerm>Studio</DescriptionTerm>
          <DescriptionDetails>Helios Studio</DescriptionDetails>
        </DescriptionItem>
      </DescriptionList>
    </div>
  );
}

// ---- SetupFlow ------------------------------------------------------------

/**
 * A multi-step flow: heading and Stepper, the active step, Back / Next. No frame of
 * its own: it reads as page structure; put it in a Dialog when it needs a boundary.
 */
export function SetupFlow({
  title = 'Create a client portal',
  description,
  steps: stepsProp,
  current: controlledCurrent,
  onStepChange,
  onComplete,
  completeLabel = 'Create portal',
  backLabel,
  nextLabel,
  orientation = 'auto',
  completing = false,
  className,
}: SetupFlowProps) {
  const T = useTheyaI18n().t.apps.setupFlow;
  const portalForm = useForm<PortalValues>({ defaultValues: { portal: '' }, resolver: portalResolver });
  const [plan, setPlan] = useState<PlanId>('pro');
  const [ownCurrent, setOwnCurrent] = useState(0);
  const titleId = useId();
  const headingId = useId();
  const nextId = useId();
  const panelId = useId();
  const pendingFocus = useRef(false);

  const steps: SetupStep[] = stepsProp ?? [
    {
      id: 'portal',
      label: 'Portal',
      description: 'Name your portal',
      content: <PortalStep form={portalForm} />,
      validate: async () => {
        const ok = await portalForm.trigger('portal');
        if (!ok) portalForm.setFocus('portal');
        return ok;
      },
    },
    { id: 'plan', label: 'Plan', description: 'Pick a tier', content: <PlanStep plan={plan} setPlan={setPlan} /> },
    { id: 'review', label: 'Review', description: 'Confirm and create', content: <ReviewStep portal={portalForm.watch('portal')} plan={plan} /> },
  ];

  const last = steps.length - 1;
  const current = Math.min(Math.max(controlledCurrent ?? ownCurrent, 0), Math.max(last, 0));
  const step = steps[current];
  const stepName = T.step(current + 1, steps.length, step?.label ?? '');

  const moveTo = (index: number) => {
    const target = Math.min(Math.max(index, 0), last);
    if (target === current) return;
    pendingFocus.current = true;
    if (controlledCurrent === undefined) setOwnCurrent(target);
    onStepChange?.(target);
  };

  const next = async () => {
    if (completing) return;
    if (step?.validate && !(await step.validate())) return;
    if (current === last) onComplete?.();
    else moveTo(current + 1);
  };

  const goTo = (target: number | string) => {
    if (completing) return;
    moveTo(typeof target === 'number' ? target : steps.findIndex((s, i) => (s.id ?? String(i)) === target));
  };

  // After a step change (2.4.3): when the control that moved us is gone or disabled,
  // focus the first field of the new step, or Next when the step has none.
  useEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    const active = document.activeElement as HTMLElement | null;
    const lost = !active || active === document.body || !active.isConnected || active.closest('[hidden]') || (active as HTMLButtonElement).disabled;
    if (!lost) return;
    const panel = document.getElementById(panelId);
    const field = panel?.querySelector<HTMLElement>(':scope > :not([hidden]) :is(input, textarea, select):not([type=hidden]):not(:disabled)');
    (field ?? document.getElementById(nextId))?.focus();
  }, [current, panelId, nextId]);

  const isLast = current === last;

  return (
    <div role="group" aria-labelledby={titleId} className={cn('flex w-full flex-col gap-4', className)}>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {stepName}
      </p>
      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <h2 id={titleId} className="font-body text-heading-s font-semibold leading-tight text-[var(--color-text-text)]">
            {title}
          </h2>
          {description && <p className="mt-1 font-body text-body-s text-[var(--color-text-text-subtler)]">{description}</p>}
        </div>
        <Stepper
          steps={steps.map((s) => ({ label: s.label, description: s.description }))}
          current={current}
          orientation={orientation}
          aria-label={T.progress(title)}
          // Completed steps link back; no jumping ahead, and no clicks while creating.
          onStepClick={(index) => index < current && goTo(index)}
        />
      </div>
      <Separator />
      <div id={panelId} role="group" aria-labelledby={headingId} className="flex flex-col gap-4">
        <h3 id={headingId} className="sr-only">
          {stepName}
        </h3>
        <SetupFlowContext.Provider value={{ goTo, next }}>
          {/* Every step stays mounted (inactive ones hidden), so going back keeps what was entered. */}
          {steps.map((s, i) => (
            <div key={s.id ?? i} hidden={i !== current} className={i === current ? 'contents' : undefined}>
              {s.content}
            </div>
          ))}
        </SetupFlowContext.Provider>
      </div>
      <Separator />
      <div className="flex flex-wrap justify-between gap-3">
        <Button
          appearance="outlined"
          tone="secondary"
          size="2xl"
          disabled={current === 0 || completing}
          onClick={() => goTo(current - 1)}
          className="max-sm:w-full"
          leftIcon={<ArrowLeft className="rtl:-scale-x-100" />}
        >
          {backLabel ?? T.back}
        </Button>
        <Button
          id={nextId}
          appearance="filled"
          tone="primary"
          size="2xl"
          onClick={next}
          loading={isLast && completing}
          className="max-sm:w-full"
          leftIcon={isLast ? <Check /> : undefined}
          rightIcon={isLast ? undefined : <ArrowRight className="rtl:-scale-x-100" />}
        >
          {isLast ? completeLabel : (nextLabel ?? T.next)}
        </Button>
      </div>
    </div>
  );
}
