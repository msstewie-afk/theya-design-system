'use client';

import { useState } from 'react';
import { Eye, EyeClosed } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import { CopyButton } from './copy-button';
import { toast } from './sonner';
import { useTheyaI18n } from '../../lib/i18n';

export interface SecretFieldProps {
  value: string;
  defaultRevealed?: boolean;
  revealable?: boolean;
  label?: string;
  /** Title of the copy-success toast. Default "Copied". */
  copyToastTitle?: string;
  className?: string;
}

function maskTail(value: string) {
  return value.length > 4 ? value.slice(-4) : '';
}

function maskValue(value: string) {
  return '•'.repeat(10) + maskTail(value);
}

function SecretField({
  value,
  defaultRevealed = false,
  revealable = true,
  label,
  copyToastTitle,
  className,
}: SecretFieldProps) {
  const { t } = useTheyaI18n();
  if (label === undefined) label = t.secretField.label;
  if (copyToastTitle === undefined) copyToastTitle = t.secretField.copied;
  const [revealed, setRevealed] = useState(defaultRevealed);

  return (
    <div data-slot="secret-field"
      className={cn(
        // Grows when a long key wraps (phones); the buttons stay on the first line
        // (Maria, 2026-11-06), not centered on two. One line still reads as a 40px field:
        // the code's padding fills the rest of the control height around one line.
        // Inner heights subtract the 2px of border too, or one line came out 42px (pp-01).
        'flex min-h-[var(--size-size-control-size-control-2xl)] items-start gap-2 py-1 rounded-[var(--theme-radius-field,var(--size-border-radius-border-radius-lg))] border border-solid',
        'border-[var(--color-border-border)] bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
        // 12px start inset like every 40px field; the end keeps the buttons where they were.
        'ps-[var(--size-padding-padding-md)] pe-[var(--size-margin-margin-s)]',
        className,
      )}
    >
      <code className="min-w-0 flex-1 break-all py-[calc((var(--size-size-control-size-control-2xl)-0.5rem-2px-1lh)/2)] font-mono text-body-s text-[var(--color-text-text)]">
        {revealed ? (
          value
        ) : (
          <>
            <span aria-hidden="true">{maskValue(value)}</span>
            {/* The visible tail is how sighted users tell keys apart — say it too. */}
            <span className="sr-only">
              {t.secretField.hidden(String(label), maskTail(value) || undefined)}
            </span>
          </>
        )}
      </code>
      <span className="flex h-[calc(var(--size-size-control-size-control-2xl)-0.5rem-2px)] shrink-0 items-center gap-2">
      {revealable && (
        <Button
          appearance="ghost"
          size="sm"
          iconOnly
          // A step less round than the field (lg): md, pressed lg (nested corners, 2026-11-14).
          className={'[--btn-radius:var(--size-border-radius-border-radius-md)] [--btn-radius-pressed:var(--size-border-radius-border-radius-lg)]'}
          // A toggle keeps one stable name and reports state via aria-pressed.
          // Swapping the name as well announced "Hide API key, pressed" —
          // two conflicting signals. Label isn't lowercased: it breaks
          // acronyms ("API key" -> "api key").
          aria-label={t.secretField.show(String(label))}
          aria-pressed={revealed}
          onClick={() => setRevealed((r) => !r)}
          leftIcon={revealed ? <Eye /> : <EyeClosed />}
        />
      )}
      <CopyButton
        value={value}
        label={null}
        // Named after the label so several fields on one page stay distinct.
        aria-label={t.secretField.copy(String(label))}
        appearance="ghost"
        className={'[--btn-radius:var(--size-border-radius-border-radius-md)] [--btn-radius-pressed:var(--size-border-radius-border-radius-lg)]'}
        onCopied={() => toast.success(copyToastTitle, { description: t.secretField.copiedHint })}
        onCopyError={() => {
          // Clipboard blocked, denied, or unavailable. Reveal the value (when
          // allowed) so it can be copied by hand — masked, it isn't in the DOM.
          if (revealable) setRevealed(true);
          // toast.error persists until dismissed by default. When the value
          // is revealed the fallback is already on screen, so 6 s is enough;
          // when it can't be revealed the toast is the only explanation, so
          // it stays (WCAG 2.2.1).
          toast.error(t.secretField.copyFailed, {
            // raw-ok: 6s is how long the toast stays, not motion (WCAG 2.2.1).
            ...(revealable ? { duration: 6000 } : {}),
            description: revealable ? t.secretField.copyManually : t.secretField.insecure,
          });
        }}
      />
      </span>
    </div>
  );
}

export { SecretField };
