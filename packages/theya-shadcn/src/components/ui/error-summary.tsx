'use client';

import * as React from 'react';
import { WarningCircle } from 'iconoir-react';

import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { Alert, AlertDescription } from './alert';

export interface ErrorSummaryError {
  /** id of the field the link moves focus to. For a radio group, the first radio's id. */
  id: string;
  /** What is wrong, as the field's own error says it. */
  message: React.ReactNode;
}

export interface ErrorSummaryProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** The problems, in the order of the fields on the page. Nothing renders when empty. */
  errors: ErrorSummaryError[];
  /** Title. Default: "Fix 1 field to continue" / "Fix 3 fields to continue" (singular for one). */
  title?: React.ReactNode;
  /** Heading level of the title in the page outline. Default 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /**
   * Move focus to the summary when it appears, and again each time this value
   * changes (pass a submit counter so a second failed submit focuses it again).
   * Default: focus on mount. `false`: never move focus.
   */
  focusKey?: React.Key | false;
}

/**
 * Error summary for a form: after a failed submit, a box at the top lists every
 * problem as a link to its field and takes focus. Shown from one error, not
 * only from two (GOV.UK: "Always show an error summary when there is a
 * validation error, even if there's only one") — one question per page has
 * one error, and the summary is still where the person lands.
 *
 * Read once: the box is a focusable region named by its title and described
 * by its list, not a live region, so focus reads the title and errors once
 * (a live region plus focus read them twice).
 */
export const ErrorSummary = React.forwardRef<HTMLElement, ErrorSummaryProps>(function ErrorSummary(
  { errors, title, headingLevel = 2, focusKey, className, ...props },
  forwardedRef,
) {
  const { t } = useTheyaI18n();
  const ref = React.useRef<HTMLElement>(null);
  React.useImperativeHandle(forwardedRef, () => ref.current as HTMLElement);
  const base = React.useId();
  const titleId = `${base}-title`;
  const listId = `${base}-list`;
  const count = errors.length;

  // Focus on mount and whenever focusKey changes; a frame later so the box is
  // laid out (a submit button's loading state may still be settling).
  React.useEffect(() => {
    if (focusKey === false || count === 0) return;
    const id = requestAnimationFrame(() => ref.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [focusKey, count > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  if (count === 0) return null;
  const Heading = `h${headingLevel}` as const;

  return (
    <section
      ref={ref}
      data-slot="error-summary"
      tabIndex={-1}
      aria-labelledby={titleId}
      aria-describedby={listId}
      className={cn('rounded-[var(--size-border-radius-border-radius-2xl)] outline-none focus-visible:focus-ring', className)}
      {...props}
    >
      <Alert tone="danger">
        <WarningCircle />
        <div className="min-w-0 flex-1">
          <Heading id={titleId} className="m-0 font-body text-body-m font-semibold">
            {title ?? t.errorSummary.title(count)}
          </Heading>
          <AlertDescription>
            <ul id={listId} className="mt-1 flex list-disc flex-col gap-2 ps-5">
              {errors.map((e) => (
                <li key={e.id}>
                  <a
                    href={`#${e.id}`}
                    onClick={(event) => {
                      const field = document.getElementById(e.id);
                      if (!field) return;
                      event.preventDefault();
                      field.focus();
                      // Bring the field's label into view too, not only the control.
                      field.scrollIntoView({ block: 'center' });
                    }}
                    className="rounded-[var(--size-border-radius-border-radius-sm)] underline underline-offset-4 focus-visible:outline-none focus-visible:focus-ring"
                  >
                    {e.message}
                  </a>
                </li>
              ))}
            </ul>
          </AlertDescription>
        </div>
      </Alert>
    </section>
  );
});
