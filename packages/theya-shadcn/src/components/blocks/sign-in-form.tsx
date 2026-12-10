'use client';

import { useId, useState } from 'react';
import type { ComponentProps, FormEvent, FormEventHandler, ReactNode } from 'react';
import { Github, WarningCircle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { emailProblem } from '../../lib/email';
import { Alert, AlertDescription } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Link } from '../ui/link';
import { Password } from '../ui/password';
import { Separator } from '../ui/separator';
import { TextField } from '../ui/text-field';

export interface SignInFormProps extends Omit<ComponentProps<'div'>, 'onSubmit'> {
  /** Called only after the fields pass the local check. */
  onSubmit?: FormEventHandler<HTMLFormElement>;
  /** Product name in the heading and on the brand mark. */
  appName?: string;
  forgotHref?: string;
  signupHref?: string;
  /** The "or continue with" row and the GitHub button. */
  showSso?: boolean;
  onSso?: () => void;
  /** Wrap the fields in a bordered Card. Turn off when the form already sits in its own area (the right half of SignInFormSplit). */
  card?: boolean;
  /** Spinner on the submit button while signing in. */
  loading?: boolean;
  /** Sign-in error from the server, shown above the fields; the typed email stays. Say what happened and what to do. */
  error?: ReactNode;
}

const EMPTY_EMAIL = 'Enter your email.';
const EMPTY_PASSWORD = 'Enter your password.';

/** Empty is an error here: the field is required. */
const checkEmail = (value: string) => (value.trim() ? emailProblem(value) : EMPTY_EMAIL);

/** A ready sign-in block: brand, heading, email and password with local checks, remember-me, SSO and a sign-up link. */
export function SignInForm({
  className,
  onSubmit,
  appName = 'Aether',
  forgotHref = '#',
  signupHref = '#',
  showSso = true,
  onSso,
  card = true,
  loading = false,
  error,
  ...props
}: SignInFormProps) {
  // Per-instance ids: two forms on one page must not share them.
  const base = useId();
  const ids = { email: `${base}-email`, password: `${base}-password`, remember: `${base}-remember` };
  const [emailError, setEmailError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nextEmail = checkEmail(String(data.get('email') ?? ''));
    const nextPassword = String(data.get('password') ?? '') ? undefined : EMPTY_PASSWORD;
    setEmailError(nextEmail);
    setPasswordError(nextPassword);
    if (nextEmail || nextPassword) {
      // Focus the first field with a problem, in screen order.
      document.getElementById(nextEmail ? ids.email : ids.password)?.focus();
      return;
    }
    onSubmit?.(event);
  };

  const fields = (
    <>
      {error && (
        <Alert tone="danger" live="assertive">
          <WarningCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor={ids.email}>Email</Label>
        <TextField
          id={ids.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@aether.photo"
          required
          widthSize="full"
          error={emailError}
          // Check on leaving the field, but never pick on an untouched one.
          onBlur={(e) => e.currentTarget.value.trim() && setEmailError(emailProblem(e.currentTarget.value))}
          // While an error shows, re-check live so it clears as soon as the address is fixed.
          onChange={(e) => emailError && setEmailError(checkEmail(e.currentTarget.value))}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={ids.password}>Password</Label>
        <Password
          id={ids.password}
          name="password"
          autoComplete="current-password"
          required
          widthSize="full"
          error={passwordError}
          onChange={() => passwordError && setPasswordError(undefined)}
        />
        {/* Under the field, not beside its label: there it sat between email and password in tab order. */}
        <Link href={forgotHref} size="sm" className="self-start font-medium">
          Forgot password?
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id={ids.remember} name="remember" defaultChecked />
        <Label htmlFor={ids.remember} className="font-normal text-[var(--color-text-text-subtler)]">
          Keep me signed in for 30 days
        </Label>
      </div>
      <Button type="submit" appearance="filled" tone="primary" size="2xl" loading={loading} className="w-full">
        Sign in
      </Button>
      {showSso && (
        <>
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="font-body text-body-xs text-[var(--color-text-text-subtler)]">or continue with</span>
            <Separator className="flex-1" />
          </div>
          <Button appearance="outlined" tone="secondary" size="2xl" className="w-full" leftIcon={<Github />} onClick={onSso}>
            Continue with GitHub
          </Button>
        </>
      )}
    </>
  );

  return (
    <div className={cn('flex w-full max-w-sm flex-col gap-6', className)} {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <div
          aria-hidden="true"
          className="grid size-11 place-content-center rounded-[var(--size-border-radius-border-radius-xl)] bg-[var(--color-bg-primary-bg-primary)] font-body text-body-l font-semibold text-[var(--color-text-text-on-primary)]"
        >
          {appName.charAt(0).toUpperCase()}
        </div>
        <h1 className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">Sign in to {appName}</h1>
        <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">Welcome back. Enter your details to continue.</p>
      </div>
      {card ? (
        <Card>
          <form onSubmit={handleSubmit} noValidate>
            <CardContent className="flex flex-col gap-4">{fields}</CardContent>
          </form>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          {/* No card around the fields, so a hidden heading still names the form. */}
          <h2 className="sr-only">Sign in</h2>
          {fields}
        </form>
      )}
      <p className="text-center font-body text-body-s text-[var(--color-text-text-subtler)]">
        Don&apos;t have an account?{' '}
        <Link href={signupHref} className="font-body font-semibold">
          Create one
        </Link>
      </p>
    </div>
  );
}
