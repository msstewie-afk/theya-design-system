'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowDown, Download, Pause, Undo, WarningTriangle, Xmark } from 'iconoir-react';
import { cn } from '../../../lib/utils';
import { Alert, AlertDescription } from '../../ui/alert';
import { Button } from '../../ui/button';
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from '../../ui/description-list';
import { Label } from '../../ui/label';
import { OptionCard, OptionCardGroup } from '../../ui/option-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { CompletionScreen } from './completion-screen';
import { useTheyaI18n } from '../../../lib/i18n';

export type CancellationOutcome = 'cancelled' | 'downgraded' | 'paused';

export interface CancellationFlowProps {
  planName?: string;
  /** Last day the paid period covers, already formatted ("Nov 3, 2026"). */
  accessUntil?: string;
  /** The cheaper plan offered instead, e.g. { name: 'Starter', price: '$8 / mo' }. Omit to hide the option. */
  downgradeTo?: { name: string; price: string };
  /** Offer a pause; omit to hide it. */
  pauseMonths?: number;
  onFinish?: (outcome: CancellationOutcome, reason?: string) => void;
  /** "Keep my plan" on any step. */
  onKeep?: () => void;
  className?: string;
}

// `value` goes to onFinish and stays English in every language; the label is translated.
const REASONS = [
  { id: 'price', value: 'Too expensive' },
  { id: 'feature', value: 'Missing a feature I need' },
  { id: 'moving', value: 'Moving to another platform' },
  { id: 'oneProject', value: 'Only needed it for one project' },
  { id: 'other', value: 'Something else' },
] as const;

/**
 * Cancelling stays a clear three-step path: what happens and when, the
 * alternatives (cheaper plan, pause) — offered once, skippable, no guilt
 * copy — then a confirmation that states the end date. "Keep my plan" is
 * always one click away, and the done screen says how to come back.
 */
export function CancellationFlow({ planName = 'Pro', accessUntil = 'Nov 3, 2026', downgradeTo = { name: 'Starter', price: '$8 / mo' }, pauseMonths = 3, onFinish, onKeep, className }: CancellationFlowProps) {
  const T = useTheyaI18n().t.commerce.cancel;
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<'cancel' | 'downgrade' | 'pause'>('cancel');
  const [reason, setReason] = useState<string>();
  const [outcome, setOutcome] = useState<CancellationOutcome | null>(null);
  const titleId = useId();
  const reasonId = useId();
  // The step's buttons are replaced on every move, so focus would drop to
  // <body>; move it to the new step's heading instead (not on first render).
  // `outcome` is a dependency too: "Resume plan" brings back the same step,
  // so `step` alone wouldn't change and focus would be lost on the way back.
  // While an outcome is shown, CompletionScreen focuses its own title.
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    if (outcome) return;
    document.getElementById(titleId)?.focus();
  }, [step, outcome, titleId]);

  const finish = (o: CancellationOutcome) => {
    setOutcome(o);
    onFinish?.(o, reason);
  };
  const keep = (
    <Button appearance="outlined" tone="secondary" size="xl" onClick={onKeep} className="max-sm:w-full">
      {T.keep}
    </Button>
  );

  if (outcome) {
    const copy = {
      cancelled: { title: T.cancelled(planName), description: T.cancelledText(accessUntil) },
      downgraded: { title: T.switched(downgradeTo?.name ?? ''), description: T.switchedText(downgradeTo?.price ?? '') },
      paused: { title: T.paused(planName), description: T.pausedText(pauseMonths, accessUntil) },
    }[outcome];
    return (
      // Replaces the step whose button was just pressed: focus the result
      // title so it isn't lost to <body> and the outcome is read out.
      <CompletionScreen data-slot="cancellation-flow"
        focusOnMount
        className={className}
        title={copy.title}
        description={copy.description}
        primaryAction={outcome === 'cancelled' ? { label: T.resume, icon: <Undo className="rtl:-scale-x-100" />, onClick: () => setOutcome(null) } : undefined}
        secondaryActions={outcome === 'cancelled' ? [{ label: T.download, icon: <Download /> }] : []}
      />
    );
  }

  return (
    <section data-slot="cancellation-flow" aria-labelledby={titleId} className={cn('mx-auto flex w-full max-w-xl flex-col gap-6', className)}>
      <div>
        <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">{T.step(step + 1, 3)}</p>
        <h2 id={titleId} tabIndex={-1} className="mt-1 font-body text-heading-s font-semibold text-[var(--color-text-text)] outline-none">
          {step === 0 ? T.title(planName) : step === 1 ? T.before : T.confirm}
        </h2>
      </div>

      {step === 0 && (
        <>
          <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">{T.intro}</p>
          <DescriptionList>
            <DescriptionItem>
              <DescriptionTerm>{T.until(accessUntil)}</DescriptionTerm>
              <DescriptionDetails>{T.untilText}</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>{T.after}</DescriptionTerm>
              <DescriptionDetails>{T.afterText}</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>{T.licenses}</DescriptionTerm>
              <DescriptionDetails>{T.licensesText}</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>{T.charges}</DescriptionTerm>
              <DescriptionDetails>{T.chargesText}</DescriptionDetails>
            </DescriptionItem>
          </DescriptionList>
        </>
      )}

      {step === 1 && (
        <>
          <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">{T.alternatives}</p>
          <OptionCardGroup aria-label={T.question} value={choice} onValueChange={(v) => setChoice(v as typeof choice)} className="sm:grid-cols-1">
            {downgradeTo && <OptionCard value="downgrade" icon={<ArrowDown />} title={T.switchTo(downgradeTo.name)} description={T.switchText(downgradeTo.price)} />}
            {/* Ternary, not &&: pauseMonths={0} would render a literal "0". */}
            {pauseMonths ? <OptionCard value="pause" icon={<Pause />} title={T.pauseFor(pauseMonths)} description={T.pauseText} /> : null}
            <OptionCard value="cancel" icon={<Xmark />} title={T.cancelOption} description={T.cancelText(accessUntil)} />
          </OptionCardGroup>
          <div className="flex flex-col gap-2">
            <Label htmlFor={reasonId} optional>
              {T.why}
            </Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger id={reasonId} widthSize="lg">
                <SelectValue placeholder={T.chooseReason} />
              </SelectTrigger>
              <SelectContent>
                {REASONS.map((r) => (
                  <SelectItem key={r.id} value={r.value}>
                    {T.reasons[r.id]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <Alert tone="warning">
            <WarningTriangle />
            <AlertDescription>{T.warning(accessUntil)}</AlertDescription>
          </Alert>
          <DescriptionList>
            <DescriptionItem>
              <DescriptionTerm>{T.plan}</DescriptionTerm>
              <DescriptionDetails>{planName}</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>{T.accessUntil}</DescriptionTerm>
              <DescriptionDetails>{accessUntil}</DescriptionDetails>
            </DescriptionItem>
            <DescriptionItem>
              <DescriptionTerm>{T.finalCharge}</DescriptionTerm>
              <DescriptionDetails>{T.none}</DescriptionDetails>
            </DescriptionItem>
          </DescriptionList>
        </>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        {keep}
        {step === 0 && (
          <Button appearance="filled" tone="primary" size="xl" onClick={() => setStep(1)} className="max-sm:w-full">
            {T.next}
          </Button>
        )}
        {step === 1 &&
          (choice === 'cancel' ? (
            <Button appearance="filled" tone="primary" size="xl" onClick={() => setStep(2)} className="max-sm:w-full">
              {T.toCancel}
            </Button>
          ) : (
            <Button appearance="filled" tone="primary" size="xl" onClick={() => finish(choice === 'pause' ? 'paused' : 'downgraded')} className="max-sm:w-full">
              {choice === 'pause' ? T.pause : T.switchTo(downgradeTo?.name ?? '')}
            </Button>
          ))}
        {step === 2 && (
          <Button appearance="filled" tone="danger" size="xl" onClick={() => finish('cancelled')} className="max-sm:w-full">
            {T.cancelPlan}
          </Button>
        )}
      </div>
    </section>
  );
}
