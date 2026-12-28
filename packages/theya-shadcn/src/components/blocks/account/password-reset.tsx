'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { CheckCircle, Mail, WarningTriangle } from 'iconoir-react';
import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';
import { Label } from '../../ui/label';
import { Password } from '../../ui/password';
import { TextField } from '../../ui/text-field';
import { emailProblem } from '../../../lib/email';
import { announce } from '../../../lib/announce';
import { AuthFrame, AuthHeader, MIN_PASSWORD, passwordProblem } from './auth-shared';
import { Link } from '../../ui/link';
import { fillNode, useTheyaI18n } from '../../../lib/i18n';

export type ResetStep = 'request' | 'sent' | 'expired' | 'reset' | 'done';

export interface PasswordResetProps {
  appName?: string;
  /** Where the flow starts — 'reset' / 'expired' when opened from the emailed link. */
  initialStep?: ResetStep;
  defaultEmail?: string;
  onRequest?: (email: string) => void;
  onReset?: (password: string) => void;
  signInHref?: string;
  /** Seconds before "Resend" is offered again. */
  resendAfter?: number;
  className?: string;
}

/**
 * The whole "forgot password" path on one component, step by step:
 * ask for the email → say a link was sent (without revealing whether an
 * account exists), with a resend after a short wait and a way to fix a
 * typo → set a new password, the rule shown up front → done, with the
 * way back to sign in. An expired link isn't a dead end: it offers a new
 * one for the same address.
 */
export function PasswordReset({ appName = 'Theya', initialStep = 'request', defaultEmail = '', onRequest, onReset, signInHref = '#sign-in', resendAfter = 30, className }: PasswordResetProps) {
  const A = useTheyaI18n().t.account;
  const T = A.reset;
  const uid = useId();
  const [step, setStep] = useState<ResetStep>(initialStep);
  const [email, setEmail] = useState(defaultEmail);
  const [emailError, setEmailError] = useState<string>();
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string>();
  const [wait, setWait] = useState(0);
  const headingRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Each step change moves focus to the new heading, so the change is heard.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.querySelector('h1')?.focus();
  }, [step]);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const send = () => {
    const problem = email.trim() ? emailProblem(email.trim(), A.emailErrors) : A.enterEmail;
    setEmailError(problem);
    if (problem) {
      document.getElementById(`${uid}-email`)?.focus();
      return;
    }
    onRequest?.(email.trim());
    setWait(resendAfter);
    // A resend stays on the same step, so no heading takes focus: say it (WCAG 4.1.3).
    if (step === 'sent') announce(T.sentAgain(email.trim()));
    setStep('sent');
  };

  const back = (
    <Link href={signInHref} size="md" className="self-center font-medium">
      {T.back}
    </Link>
  );

  return (
    <AuthFrame data-slot="password-reset" className={className}>
      <div ref={headingRef} className="[&_h1]:outline-none">
        <AuthHeader appName={appName} title={T.titles[step]} />
      </div>
      <Card>
        <CardContent className="flex flex-col gap-4">
          {step === 'request' && (
            <form
              noValidate
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">{T.intro}</p>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`${uid}-email`}>{A.email}</Label>
                <TextField
                  id={`${uid}-email`}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  widthSize="full"
                  value={email}
                  error={emailError}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(e.target.value.trim() ? emailProblem(e.target.value.trim(), A.emailErrors) : A.enterEmail);
                  }}
                  onBlur={() => email.trim() && setEmailError(emailProblem(email.trim(), A.emailErrors))}
                />
              </div>
              <Button type="submit" appearance="filled" tone="primary" size="2xl" className="w-full">
                {T.send}
              </Button>
            </form>
          )}

          {step === 'sent' && (
            <>
              <div className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--color-icon-icon-primary)]" />
                <p className="font-body text-body-m text-[var(--color-text-text)]">
                  {fillNode(T.sent, <strong className="font-semibold">{email}</strong>)}
                </p>
              </div>
              <p className="font-body text-body-s text-[var(--color-text-text-subtle)]">{T.noEmail}</p>
              <div className="flex flex-wrap gap-2">
                <Button appearance="outlined" tone="secondary" size="md" softDisabled={wait > 0} onClick={send} aria-describedby={`${uid}-wait`}>
                  {T.resend}
                </Button>
                <Button appearance="ghost" tone="secondary" size="md" onClick={() => setStep('request')}>
                  {T.otherEmail}
                </Button>
              </div>
              <p id={`${uid}-wait`} className="font-body text-body-s text-[var(--color-text-text-subtler)]" aria-live="off">
                {wait > 0 ? T.wait(wait) : T.ready}
              </p>
            </>
          )}

          {step === 'expired' && (
            <>
              <div className="flex items-start gap-3">
                <WarningTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--color-icon-icon-warning)]" />
                <p className="font-body text-body-m text-[var(--color-text-text)]">{T.expired}</p>
              </div>
              {/* The address goes under the button, not in it: an email can be any length. */}
              <div className="flex flex-col gap-2">
                <Button appearance="filled" tone="primary" size="2xl" className="w-full" onClick={() => (email ? send() : setStep('request'))} aria-describedby={email ? `${uid}-to` : undefined}>
                  {T.sendNew}
                </Button>
                {email && (
                  <p id={`${uid}-to`} className="text-center font-body text-body-s text-[var(--color-text-text-subtle)]">
                    {fillNode(T.to, <span className="break-all font-medium text-[var(--color-text-text)]">{email}</span>)}
                  </p>
                )}
              </div>
            </>
          )}

          {step === 'reset' && (
            <form
              noValidate
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const problem = passwordProblem(password, A);
                setPasswordError(problem);
                if (problem) {
                  document.getElementById(`${uid}-password`)?.focus();
                  return;
                }
                onReset?.(password);
                setStep('done');
              }}
            >
              {email && (
                <p className="font-body text-body-m text-[var(--color-text-text-subtle)]">
                  {fillNode(T.for, <strong className="font-semibold text-[var(--color-text-text)]">{email}</strong>)}
                </p>
              )}
              {/* For password managers: the account this password belongs to. */}
              <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
              <div className="flex flex-col gap-2">
                <Label htmlFor={`${uid}-password`}>{T.newPassword}</Label>
                <Password
                  id={`${uid}-password`}
                  autoComplete="new-password"
                  widthSize="full"
                  value={password}
                  description={passwordError ? undefined : password && password.length < MIN_PASSWORD ? A.passwordMissing(MIN_PASSWORD - password.length) : A.passwordRule(MIN_PASSWORD)}
                  error={passwordError}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError(passwordProblem(e.target.value, A));
                  }}
                  onBlur={() => password && setPasswordError(passwordProblem(password, A))}
                />
              </div>
              <Button type="submit" appearance="filled" tone="primary" size="2xl" className="w-full">
                {T.save}
              </Button>
            </form>
          )}

          {step === 'done' && (
            <>
              <div className="flex items-start gap-3">
                <CheckCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--color-icon-icon-success)]" />
                <p className="font-body text-body-m text-[var(--color-text-text)]">{T.done}</p>
              </div>
              <Button asChild appearance="filled" tone="primary" size="2xl" className="w-full">
                <a href={signInHref}>{A.signIn}</a>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
      {step !== 'done' && back}
    </AuthFrame>
  );
}
