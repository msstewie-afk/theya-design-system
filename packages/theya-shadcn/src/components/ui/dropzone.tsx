'use client';

import { useRef, useState, useId, useEffect } from 'react';
import { CloudUpload, Xmark, Page, Check, WarningCircle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { announce } from '../../lib/announce';
import { Spinner } from './spinner';
import { matchesAccept } from '../../lib/accept';
import { Button } from './button';
import { Separator } from './separator';
import { useTheyaI18n } from '../../lib/i18n';
import { FieldErrorIcon } from './field-error-icon';

export interface StagedFile {
  name: string;
  size: number;
  error?: string;
}

export interface DropzoneProps {
  onFiles: (files: File[]) => void;
  /** Accepted types, same syntax as `<input accept>` (".pdf,image/*"). Applied to dropped files too, not only the picker. */
  accept?: string;
  /** Called with dropped files that don't match `accept` (they are not passed to onFiles). Use it to show an error. */
  onReject?: (files: File[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  hint?: string;
  error?: string;
  /** Replaces the drag/or/Browse content with a single-file success confirmation (checkmark, name, upload date) — for single-file flows like a resume upload. Ignored while `error` is set. */
  successFile?: { name: string; uploadedAt: string };
  /** Zone shows a spinner + "Uploading…" and becomes non-interactive. Takes priority over error/successFile while true. */
  loading?: boolean;
  files?: StagedFile[];
  onRemove?: (index: number) => void;
  'aria-label'?: string;
  className?: string;
}

function humanSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const rounded = value < 10 ? Math.round(value * 10) / 10 : Math.round(value);
  return `${rounded} ${units[unit]}`;
}

function Dropzone({
  onFiles,
  accept,
  onReject,
  multiple = true,
  disabled = false,
  hint,
  error,
  successFile,
  loading = false,
  files,
  onRemove,
  className,
  'aria-label': ariaLabel,
}: DropzoneProps) {
  const { t } = useTheyaI18n();
  // "Uploading…" and the uploaded file swap in where the prompt was; that
  // isn't read by itself, so both are announced (WCAG 4.1.3).
  // Changes only: a dropzone that renders already uploaded says nothing.
  const status = loading && !error ? t.dropzone.uploading : !error ? successFile?.name : undefined;
  const lastStatus = useRef(status);
  useEffect(() => {
    if (status && status !== lastStatus.current) announce(status);
    lastStatus.current = status;
  }, [status]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const errorId = useId();
  const hintId = useId();
  const labelId = useId();
  const contextId = useId();
  const actionId = useId();
  const dragDepth = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  // Index of a just-removed row: once the parent drops it from `files`,
  // focus moves to the row that took its place (or the previous one, or
  // the zone) instead of falling to <body> with the unmounted button.
  const pendingFocus = useRef<number | null>(null);
  useEffect(() => {
    const index = pendingFocus.current;
    if (index === null) return;
    pendingFocus.current = null;
    const root = rootRef.current;
    if (!root) return;
    const removes = root.querySelectorAll<HTMLElement>('[data-dropzone-remove]');
    const target = removes[Math.min(index, removes.length - 1)] ?? root.querySelector<HTMLElement>('[data-dropzone-trigger]');
    target?.focus();
  }, [files]);

  // The hint gives way to the error (only one is rendered): describe by the one shown.
  const describedBy = (error ? errorId : hint ? hintId : null) ?? undefined;

  const openPicker = () => {
    if (!disabled && !loading) inputRef.current?.click();
  };

  return (
    <div data-slot="dropzone" ref={rootRef} className={cn('flex w-full max-w-md min-w-0 flex-col gap-3', className)}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          const list = e.target.files ? Array.from(e.target.files) : [];
          if (list.length > 0) onFiles(list);
          e.target.value = '';
        }}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
      <div
        onDragEnter={(e) => {
          if (disabled || loading) return;
          e.preventDefault();
          dragDepth.current += 1;
          setIsDragging(true);
        }}
        onDragOver={(e) => {
          if (!disabled && !loading) e.preventDefault();
        }}
        onDragLeave={(e) => {
          if (disabled || loading) return;
          e.preventDefault();
          dragDepth.current = Math.max(0, dragDepth.current - 1);
          if (dragDepth.current === 0) setIsDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          dragDepth.current = 0;
          setIsDragging(false);
          if (disabled || loading) return;
          const list = e.dataTransfer.files ? Array.from(e.dataTransfer.files) : [];
          // The picker enforces `accept` itself; a drop bypassed it and
          // handed any file type to onFiles.
          const accepted = list.filter((file) => matchesAccept(file, accept));
          const rejected = list.filter((file) => !matchesAccept(file, accept));
          if (rejected.length > 0) onReject?.(rejected);
          if (accepted.length > 0) onFiles(multiple ? accepted : accepted.slice(0, 1));
        }}
        className={cn(
          'group relative flex w-full h-[280px] flex-col items-center justify-center gap-4 text-center cursor-pointer outline-none',
          'rounded-[var(--size-border-radius-border-radius-2xl)] border border-dashed',
          'border-[var(--color-border-border-strong)] bg-[var(--color-bg-neutral-bg-neutral-subtle)]',
          'p-[var(--size-margin-margin-3xl)]',
          'transition-[border-color,background-color,box-shadow] duration-standard ease-enter motion-reduce:transition-none',
          // Hover/focus were unconditionally primary, painting over an
          // error or success dropzone on hover — gated off both states below,
          // each with its own matching hover treatment (2026-09-26 fix).
          !error && !successFile && 'hover:not-disabled:border-[var(--color-border-border-primary)] hover:not-disabled:bg-[var(--color-bg-primary-bg-primary-subtle)]',
          // focus-within, not focus-visible: the real focusable control is
          // now the stretched overlay <button> below (a nested-interactive
          // fix — this div used to carry role="button" itself, with the
          // "Browse" Button nested inside it, which axe flags), not this div.
          !error && !successFile && 'focus-within:border-[var(--color-border-border-primary)]',
          'focus-within:focus-ring',
          error && 'border-[var(--color-border-border-danger)] bg-[var(--color-bg-danger-bg-danger-subtle)]',
          error && 'hover:not-disabled:border-[var(--color-border-border-danger-hover)] hover:not-disabled:bg-[var(--color-bg-danger-bg-danger-subtle-hover)]',
          !error && successFile && 'border-[var(--color-border-border-success)] bg-[var(--color-bg-success-bg-success-subtle)]',
          !error && successFile && 'hover:not-disabled:border-[var(--color-border-border-success-hover)] hover:not-disabled:bg-[var(--color-bg-success-bg-success-subtle-hover)]',
          isDragging && 'border-[var(--color-border-border-primary)] bg-[var(--color-bg-primary-bg-primary-subtle)]',
          loading && 'pointer-events-none cursor-default',
          disabled && 'pointer-events-none cursor-not-allowed opacity-50',
        )}
      >
        {/* Stretched hit-target: a real <button>, not role="button" on the
            outer div — that would nest the "Browse" Button inside another
            interactive-role element (axe: nested-interactive). Sits behind
            "Browse" (which gets its own `relative z-10` below) so both stay
            independently clickable; everything else in the zone is
            non-interactive, so covering it is fine. */}
        <button
          type="button"
          data-dropzone-trigger
          disabled={disabled || loading}
          // Named by what it does ("Choose files"); the status line ("Drag files
          // here", the uploaded file, the error) describes it (WCAG 2.4.6) —
          // as the name it read "File is uploaded with error".
          aria-labelledby={ariaLabel ? `${contextId} ${actionId}` : actionId}
          aria-invalid={error ? true : undefined}
          aria-describedby={[labelId, describedBy].filter(Boolean).join(' ')}
          onClick={openPicker}
          className="absolute inset-0 cursor-pointer outline-none disabled:cursor-not-allowed"
        />
        {ariaLabel && (
          <span id={contextId} className="sr-only">
            {ariaLabel}
          </span>
        )}
        <span id={actionId} className="sr-only">
          {t.dropzone.choose}
        </span>
        <span
          className={cn(
            'grid size-14 place-items-center rounded-full transition-colors duration-standard ease-enter motion-reduce:transition-none',
            // Error / success: a tonal circle one step denser than the tinted zone
            // (subtle-pressed on subtle), so it reads as the same hue, not a white hole
            // (Maria, 2026-11-07; the plain surface circle looked wrong in both themes).
            error
              ? 'bg-[var(--color-bg-danger-bg-danger-subtle-pressed)] text-[var(--color-icon-icon-danger)]'
              : loading
                ? 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-primary)]'
                : successFile
                  ? 'bg-[var(--color-bg-success-bg-success-subtle-pressed)] text-[var(--color-icon-icon-success)]'
                  : 'bg-[var(--color-bg-neutral-bg-neutral-subtler)] text-[var(--color-icon-icon-subtle)] group-hover:text-[var(--color-icon-icon-primary)]',
          )}
        >
          {error ? (
            <WarningCircle width={24} height={24} aria-hidden="true" />
          ) : loading ? (
            <Spinner className="size-6 text-[var(--color-icon-icon-primary)]" />
          ) : successFile ? (
            <Check width={24} height={24} aria-hidden="true" />
          ) : (
            <CloudUpload width={24} height={24} aria-hidden="true" />
          )}
        </span>
        {/* Every branch carries labelId: the overlay button is labelled by
            it, and the loading/success branches used to have no element
            with that id, leaving the button without a name. */}
        {loading && !error ? (
          <p id={labelId} className="font-body text-heading-s text-[var(--color-text-text)]">
            {t.dropzone.uploading}
          </p>
        ) : successFile && !error ? (
          <div className="flex flex-col items-center gap-1">
            <p id={labelId} className="font-body text-heading-s text-[var(--color-text-text)]">
              {successFile.name}
            </p>
            {/* text-text-subtler doesn't clear AA against this state's
                tinted bg-success-subtle background (axe: color-contrast) —
                text-text-success is the pairing every other success surface
                in this codebase uses with that same background (see Alert,
                Badge, Button's tonal-success variant). */}
            {/* -on-tonal: text-success was 3.59:1 on the translucent dark tint. */}
            <p className="font-body text-body-xs text-[var(--color-text-text-success-on-tonal)]">{t.dropzone.uploadedOn(String(successFile.uploadedAt))}</p>
          </div>
        ) : (
          /* Label/or/Browse read as one tight group — the outer gap-4 above
             is for icon-to-group and group-to-hint spacing; this inner gap
             is deliberately smaller so the three lines feel like a unit.
             Only the heading line's wording changes on error — or/Browse
             stay so the person can still retry. */
          <div className="flex flex-col items-center gap-0">
            <p id={labelId} className="font-body text-heading-s text-[var(--color-text-text)]">
              {error ? t.dropzone.error : t.dropzone.drag}
            </p>
            <p className="font-body text-body-m text-[var(--color-text-text-subtler)]">{t.dropzone.or}</p>
            {/* Pointer target only: the overlay button already opens the
                picker from the keyboard, so a second tab stop doing the
                same thing is hidden from the tab order and from AT. */}
            <Button
              appearance="filled"
              tone="primary"
              size="lg"
              className="relative z-10 mt-2"
              disabled={disabled}
              tabIndex={-1}
              aria-hidden="true"
              onClick={(e) => {
                e.stopPropagation();
                openPicker();
              }}
            >
              {t.dropzone.browse}
            </Button>
          </div>
        )}
        {error ? (
          <p id={errorId} role="alert" className="mt-2 flex items-center gap-1 font-body text-body-xs text-[var(--color-text-text-danger)]">
            <FieldErrorIcon size={14} className="shrink-0 text-[var(--color-icon-icon-danger)]" />
            <span className="min-w-0">{error}</span>
          </p>
        ) : (
          hint && (
            // On the success tint text-subtler drops under 4.5:1 (dark Theya
            // 4.14, light Iris 4.24), so the hint takes the success state's
            // on-tonal text like the upload date above it (#308).
            <p
              id={hintId}
              className={cn(
                'mt-2 font-body text-body-xs',
                successFile ? 'text-[var(--color-text-text-success-on-tonal)]' : 'text-[var(--color-text-text-subtler)]',
              )}
            >
              {hint}
            </p>
          )
        )}
      </div>

      {files && files.length > 0 && (
        <ul className="flex flex-col" aria-label={t.dropzone.staged}>
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} aria-invalid={file.error ? true : undefined}>
              {index > 0 && <Separator className="my-2" />}
              {/* Icon + two-line text stack (name, then a lighter/smaller
                  size line) + a remove icon on the right. No horizontal
                  padding or per-row border anymore — rows sit flush with
                  the dropzone's own edges; Separator marks the boundary
                  between rows instead of a box per row. */}
              <div className="flex min-w-0 flex-col gap-1 py-[var(--size-margin-margin-xs)]">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      'flex shrink-0 items-center justify-center size-8 rounded-[var(--size-border-radius-border-radius-md)]',
                      file.error
                        ? 'bg-[var(--color-bg-danger-bg-danger-subtle)] text-[var(--color-icon-icon-danger)]'
                        : 'bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-icon-icon-subtle)]',
                    )}
                  >
                    <Page width={16} height={16} aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={cn(
                        'min-w-0 truncate font-body text-body-m font-medium',
                        file.error ? 'text-[var(--color-text-text-danger)]' : 'text-[var(--color-text-text)]',
                      )}
                    >
                      {file.name}
                    </span>
                    <span className="shrink-0 font-body text-body-xs text-[var(--color-text-text-subtler)]">
                      {humanSize(file.size)}
                    </span>
                  </div>
                  {onRemove && (
                    <Button
                      appearance="ghost"
                      size="sm"
                      iconOnly
                      disabled={disabled}
                      aria-label={t.common.remove(file.name)}
                      data-dropzone-remove
                      onClick={() => {
                        pendingFocus.current = index;
                        onRemove(index);
                      }}
                      leftIcon={<Xmark />}
                    />
                  )}
                </div>
                {file.error && (
                  <p role="alert" className="flex items-start gap-1 font-body text-body-xs text-[var(--color-text-text-danger)]">
                    <FieldErrorIcon size={14} className="mt-px shrink-0 text-[var(--color-icon-icon-danger)]" />
                    <span className="min-w-0">{file.error}</span>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { Dropzone, humanSize };
