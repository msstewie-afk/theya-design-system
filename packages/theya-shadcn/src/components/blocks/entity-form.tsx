'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Controller, useForm, type FieldErrors, type Resolver, type UseFormReturn } from 'react-hook-form';
import { WarningCircle } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { emailProblem } from '../../lib/email';
import { warnDeprecated } from '../../lib/deprecation';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Field, FieldDescription, FieldError } from '../ui/field';
import { Label } from '../ui/label';
import { NumberField } from '../ui/number-field';
import { Password } from '../ui/password';
import { Radio, RadioGroup } from '../ui/radio';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { TextArea } from '../ui/textarea';
import { TextField } from '../ui/text-field';

export type EntityFieldKind = 'text' | 'email' | 'password' | 'textarea' | 'number' | 'select' | 'checkbox' | 'switch';

export interface EntityFieldOption {
  value: string;
  label: string;
}

export interface EntityFieldConfig {
  name: string;
  label: string;
  /** Default text. `switch` is deprecated here and renders a checkbox: the form only applies on Save. */
  kind?: EntityFieldKind;
  description?: ReactNode;
  placeholder?: string;
  required?: boolean;
  /** For `select`: up to 5 render as radios, more as a Select. */
  options?: EntityFieldOption[];
  min?: number;
  max?: number;
  step?: number;
  /** For `textarea`. */
  rows?: number;
  /** Monospace text, for ids and numbers. */
  mono?: boolean;
  defaultValue?: string | number | boolean;
}

export interface EntityFormSection {
  title?: string;
  description?: ReactNode;
  fields: EntityFieldConfig[];
}

export type EntityFormValues = Record<string, string | number | boolean>;

export interface EntityFormProps {
  title?: string;
  description?: ReactNode;
  sections: EntityFormSection[];
  /** Gets the values; may be async (the submit button shows a spinner meanwhile). */
  onSubmit: (values: EntityFormValues) => void | Promise<void>;
  /** Shows the Cancel button. */
  onCancel?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  className?: string;
}

/** Up to this many options a choice renders as radios: all visible, one click to pick. */
const MAX_RADIOS = 5;

const kindOf = (f: EntityFieldConfig): EntityFieldKind => f.kind ?? 'text';
const isToggle = (f: EntityFieldConfig) => kindOf(f) === 'checkbox' || kindOf(f) === 'switch';
const article = (word: string) => (/^[aeiou]/i.test(word) ? 'an' : 'a');

function initialValue(f: EntityFieldConfig): string | number | boolean | undefined {
  if (f.defaultValue !== undefined) return f.defaultValue;
  if (isToggle(f)) return false;
  // Numbers start empty: an untouched required number says "required" instead of sending a made-up 0.
  if (kindOf(f) === 'number') return undefined;
  return '';
}

/** The message for one field, or undefined when it is fine. */
function problemOf(f: EntityFieldConfig, raw: unknown): string | undefined {
  const kind = kindOf(f);
  if (isToggle(f)) return undefined;
  if (kind === 'number') {
    if (raw === undefined || raw === null || raw === '') return f.required ? `${f.label} is required.` : undefined;
    const n = Number(raw);
    if (Number.isNaN(n)) return `${f.label} must be a number.`;
    if (f.min !== undefined && n < f.min) return `${f.label} must be at least ${f.min}.`;
    if (f.max !== undefined && n > f.max) return `${f.label} must be at most ${f.max}.`;
    return undefined;
  }
  const text = String(raw ?? '');
  if (kind === 'select') {
    const noun = f.label.toLowerCase();
    return f.required && !text ? `Select ${article(noun)} ${noun}.` : undefined;
  }
  if (!text.trim()) return f.required ? `${f.label} is required.` : undefined;
  // Specific email messages instead of one "invalid"; an empty optional email passes.
  if (kind === 'email') return emailProblem(text);
  return undefined;
}

function resolverFor(fields: EntityFieldConfig[]): Resolver<EntityFormValues> {
  return async (values) => {
    const errors: FieldErrors<EntityFormValues> = {};
    for (const f of fields) {
      const message = problemOf(f, values[f.name]);
      if (message) errors[f.name] = { type: 'validate', message };
    }
    return Object.keys(errors).length ? { values: {}, errors } : { values, errors: {} };
  };
}

interface FieldProps {
  field: EntityFieldConfig;
  form: UseFormReturn<EntityFormValues>;
  id: string;
}

/** One configured field, drawn with the shared Field parts. The error is part of the control's description (3.3.1). */
function EntityField({ field, form, id }: FieldProps) {
  const kind = kindOf(field);
  const message = form.formState.errors[field.name]?.message as string | undefined;
  const invalid = Boolean(message);
  const descriptionId = field.description ? `${id}-description` : undefined;
  const errorId = message ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;
  const label = (
    <Label htmlFor={id} required={field.required} optional={!field.required}>
      {field.label}
    </Label>
  );
  const tail = (
    <>
      {field.description && <FieldDescription id={descriptionId}>{field.description}</FieldDescription>}
      {message && <FieldError id={errorId}>{message}</FieldError>}
    </>
  );

  if (isToggle(field)) {
    if (kind === 'switch') warnDeprecated('EntityForm field kind "switch"', 'use "checkbox": the form applies values on Save, a switch promises an instant effect.');
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: f }) => (
          <Field invalid={invalid} className="flex-row items-start gap-3">
            <Checkbox
              id={id}
              checked={Boolean(f.value)}
              onCheckedChange={(checked) => f.onChange(checked === true)}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              className="mt-0.5 shrink-0"
            />
            <div className="min-w-0">
              <Label htmlFor={id}>{field.label}</Label>
              {tail}
            </div>
          </Field>
        )}
      />
    );
  }

  if (kind === 'select') {
    const options = field.options ?? [];
    const labelId = `${id}-label`;
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: f }) =>
          options.length <= MAX_RADIOS ? (
            <Field invalid={invalid} required={field.required}>
              <Label id={labelId} required={field.required} optional={!field.required}>
                {field.label}
              </Label>
              <RadioGroup
                value={String(f.value ?? '')}
                onValueChange={f.onChange}
                aria-labelledby={labelId}
                aria-describedby={describedBy}
                aria-invalid={invalid}
                aria-required={field.required}
              >
                {options.map((o, i) => (
                  // The first radio carries the field id, so summary links and focus land in the group.
                  <Radio key={o.value} id={i === 0 ? id : undefined} value={o.value} label={o.label} />
                ))}
              </RadioGroup>
              {tail}
            </Field>
          ) : (
            <Field invalid={invalid} required={field.required}>
              {label}
              <Select value={String(f.value ?? '')} onValueChange={f.onChange}>
                <SelectTrigger id={id} aria-describedby={describedBy} aria-invalid={invalid} error={invalid} widthSize="lg">
                  <SelectValue placeholder={field.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {tail}
            </Field>
          )
        }
      />
    );
  }

  if (kind === 'number') {
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: f }) => (
          <Field invalid={invalid} required={field.required}>
            {label}
            <NumberField
              id={id}
              value={f.value as number | undefined}
              onValueChange={f.onChange}
              min={field.min}
              max={field.max}
              step={field.step}
              placeholder={field.placeholder}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              widthSize="md"
            />
            {tail}
          </Field>
        )}
      />
    );
  }

  const registered = form.register(field.name);
  return (
    <Field invalid={invalid} required={field.required}>
      {label}
      {kind === 'textarea' ? (
        <TextArea
          id={id}
          rows={field.rows}
          widthSize="lg"
          placeholder={field.placeholder}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          error={invalid}
          {...registered}
        />
      ) : kind === 'password' ? (
        <Password
          id={id}
          autoComplete="new-password"
          placeholder={field.placeholder}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          error={invalid}
          widthSize="lg"
          {...registered}
        />
      ) : (
        <TextField
          id={id}
          type={kind === 'email' ? 'email' : 'text'}
          autoComplete={kind === 'email' ? 'email' : undefined}
          placeholder={field.placeholder}
          className={field.mono ? 'font-mono' : undefined}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          error={invalid}
          widthSize="lg"
          {...registered}
        />
      )}
      {tail}
    </Field>
  );
}

/** A create/edit form built from field definitions: validation, Field parts, an error summary and Save / Cancel. */
export function EntityForm({
  title,
  description,
  sections,
  onSubmit,
  onCancel,
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  className,
}: EntityFormProps) {
  const base = useId();
  const fields = sections.flatMap((s) => s.fields);
  const idOf = (name: string) => `${base}-${name}`;
  const form = useForm<EntityFormValues>({
    defaultValues: Object.fromEntries(fields.map((f) => [f.name, initialValue(f)])),
    resolver: resolverFor(fields),
    // Focus is moved by id below: controlled fields don't hand their ref to the form.
    shouldFocusError: false,
  });
  const { errors, isSubmitting } = form.formState;
  const summaryId = `${base}-error-summary`;
  const summaryRef = useRef<HTMLDivElement>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [focusSummary, setFocusSummary] = useState(0);

  // Errors in screen order, updated live as fields are fixed.
  const errorList = fields.filter((f) => errors[f.name]?.message).map((f) => ({ name: f.name, message: String(errors[f.name]?.message) }));

  // Focus the summary once it is mounted and the button's loading state has settled
  // (earlier, focus fell to the page body).
  useEffect(() => {
    if (focusSummary && !isSubmitting) summaryRef.current?.focus();
  }, [focusSummary, isSubmitting]);

  const onInvalid = (found: FieldErrors<EntityFormValues>) => {
    const firstBad = fields.filter((f) => found[f.name]);
    if (firstBad.length >= 2) {
      // Two or more: a summary at the top, so errors below the fold are not missed.
      setShowSummary(true);
      setFocusSummary((n) => n + 1);
    } else if (firstBad[0]) {
      setShowSummary(false);
      document.getElementById(idOf(firstBad[0].name))?.focus();
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} noValidate className={cn('flex w-full flex-col gap-5 sm:gap-6', className)}>
      {(title || description) && (
        <div className="min-w-0">
          {title && <h2 className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">{title}</h2>}
          {description && <p className="mt-1 font-body text-body-s text-[var(--color-text-text-subtler)]">{description}</p>}
        </div>
      )}
      {showSummary && errorList.length > 0 && (
        <Alert ref={summaryRef} id={summaryId} tabIndex={-1} tone="danger" live="assertive" className="outline-none focus-visible:focus-ring">
          <WarningCircle />
          <div className="min-w-0 flex-1">
            <AlertTitle>
              Fix {errorList.length} {errorList.length === 1 ? 'field' : 'fields'} to continue
            </AlertTitle>
            <AlertDescription>
              <ul className="mt-1 flex list-disc flex-col gap-2 ps-5">
                {errorList.map((e) => (
                  <li key={e.name}>
                    <a
                      href={`#${idOf(e.name)}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(idOf(e.name))?.focus();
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
      )}
      <div className="flex flex-col gap-6">
        {sections.map((section, i) => (
          <div key={section.title ?? i} className="flex flex-col gap-4">
            {i > 0 && <Separator />}
            {(section.title || section.description) && (
              <div className="min-w-0">
                {section.title && <h3 className="font-body text-body-l font-semibold text-[var(--color-text-text)]">{section.title}</h3>}
                {section.description && <p className="mt-0.5 font-body text-body-s text-[var(--color-text-text-subtler)]">{section.description}</p>}
              </div>
            )}
            {section.fields.map((field) => (
              <EntityField key={field.name} field={field} form={form} id={idOf(field.name)} />
            ))}
          </div>
        ))}
      </div>
      <Separator />
      {/* Full width on a phone. */}
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button appearance="outlined" tone="secondary" size="2xl" onClick={onCancel} className="max-sm:w-full">
            {cancelLabel}
          </Button>
        )}
        <Button type="submit" appearance="filled" tone="primary" size="2xl" loading={isSubmitting} className="max-sm:w-full">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
