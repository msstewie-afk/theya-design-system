import type { ReactNode } from 'react';
import type { TheyaMessages } from '../../../lib/i18n';
import { cn } from '../../../lib/utils';

/** Logo mark + heading + one line, centred above an auth form (same as SignInForm). */
export function AuthHeader({ appName, title, children }: { appName: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div aria-hidden="true" className="grid size-11 place-content-center rounded-[var(--size-border-radius-border-radius-xl)] bg-[var(--color-bg-primary-bg-primary)] font-body text-body-l font-semibold text-[var(--color-text-text-on-primary)]">
        {appName.charAt(0)}
      </div>
      <h1 tabIndex={-1} className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">{title}</h1>
      {children && <div className="font-body text-body-m text-[var(--color-text-text-subtle)]">{children}</div>}
    </div>
  );
}

// Links inside auth sentences sit one weight step above the body text, so they
// are not marked by color alone (WCAG 1.4.1).
export const authLink = 'font-semibold';

// Other props (data-slot) go on the frame: it is the root of SignUpForm and PasswordReset.
export function AuthFrame({ className, children, ...props }: React.ComponentProps<'div'>) {
  return <div {...props} className={cn('flex w-full max-w-sm flex-col gap-6', className)}>{children}</div>;
}

export const MIN_PASSWORD = 8;
export const passwordProblem = (v: string, text: Pick<TheyaMessages['account'], 'enterPassword' | 'passwordShort'>) => (!v ? text.enterPassword : v.length < MIN_PASSWORD ? text.passwordShort(MIN_PASSWORD, MIN_PASSWORD - v.length) : undefined);
