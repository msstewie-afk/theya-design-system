'use client';

import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react';
import { Slot } from '@radix-ui/react-slot';
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { cn } from '../../lib/utils';
import { Label } from './label';
import { FieldErrorIcon } from './field-error-icon';

/**
 * react-hook-form binding layer. `Form` is RHF's FormProvider; wrap
 * each control in `FormField` (a typed Controller) inside a `FormItem`.
 * `FormControl` wires id/aria-describedby/aria-invalid to FormLabel/
 * FormDescription/FormMessage.
 *
 * A11y note: FormLabel's htmlFor reliably names native controls
 * (TextField/TextArea/Select trigger). Radix controls exposed as
 * buttons — Switch, Checkbox, RadioGroupItem — aren't reliably named
 * by `<label for>`, so give those an explicit aria-label instead.
 */
const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = { name: TName };

const FormFieldContext = createContext<FormFieldContextValue>({} as FormFieldContextValue);

function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

function useFormField() {
  const fieldContext = useContext(FormFieldContext);
  const itemContext = useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });

  if (!fieldContext.name) {
    throw new Error('useFormField should be used within <FormField>');
  }

  const fieldState = getFieldState(fieldContext.name, formState);
  const { id, hasDescription, setHasDescription } = itemContext;

  return {
    id,
    hasDescription,
    setHasDescription,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
}

// hasDescription: a FormDescription is rendered, so FormControl may point
// aria-describedby at it (an id that doesn't exist is a broken reference:
// a11y-states, 2026-11-12).
type FormItemContextValue = { id: string; hasDescription?: boolean; setHasDescription?: (v: boolean) => void };
const FormItemContext = createContext<FormItemContextValue>({} as FormItemContextValue);

function FormItem({ className, ...props }: React.ComponentProps<'div'>) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const { name } = useContext(FormFieldContext);
  const [hasDescription, setHasDescription] = useState(false);
  const value = useMemo(() => ({ id, hasDescription, setHasDescription }), [id, hasDescription]);
  return (
    <FormItemContext.Provider value={value}>
      <div data-slot="form-item" ref={ref} className={cn('grid gap-1', className)} {...props} />
      {name && <ShakeOnFailedSubmit name={name} target={ref} />}
    </FormItemContext.Provider>
  );
}

/**
 * A submit that fails validation shakes each invalid field once (Kinetics' Error Shake,
 * MIT) — 450ms, decaying. The FormMessage is the real signal; the shake only draws the
 * eye to it. Skipped with reduced motion.
 */
function ShakeOnFailedSubmit({ name, target }: { name: string; target: RefObject<HTMLDivElement | null> }) {
  const { getFieldState } = useFormContext();
  const { submitCount, isSubmitting } = useFormState({ name });
  useEffect(() => {
    if (submitCount === 0 || isSubmitting) return;
    const el = target.current;
    if (!el?.animate || !getFieldState(name).invalid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.animate(
      [0, -1, 2, -4, 4, -4, 4, -4, 2, -1, 0].map((x) => ({ translate: `${x}px 0` })),
      // The duration is the --motion-duration-slower token; the shake curve has no token on purpose (raw-ok).
      { duration: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--motion-duration-slower')) || 450, easing: 'cubic-bezier(.36,.07,.19,.97)' },
    );
    // Once per submit: after validation has run (isSubmitting back to false).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitCount, isSubmitting]);
  return null;
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  const { error, formItemId } = useFormField();
  return (
    <Label data-slot="form-label"
      data-error={!!error}
      htmlFor={formItemId}
      className={cn('data-[error=true]:text-[var(--color-text-text-danger)]', className)}
      {...props}
    />
  );
}
// (required now flows straight through via {...props} into Label, which owns the asterisk rendering)

function FormControl(props: React.ComponentProps<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId, hasDescription } = useFormField();
  const describedBy = [hasDescription ? formDescriptionId : null, error ? formMessageId : null].filter(Boolean).join(' ') || undefined;
  return (
    <Slot
      id={formItemId}
      aria-describedby={describedBy}
      aria-invalid={!!error}
      {...props}
    />
  );
}

function FormDescription({ className, ...props }: React.ComponentProps<'p'>) {
  const { formDescriptionId, setHasDescription } = useFormField();
  useEffect(() => {
    setHasDescription?.(true);
    return () => setHasDescription?.(false);
  }, [setHasDescription]);
  return (
    <p data-slot="form-description"
      id={formDescriptionId}
      className={cn('font-body text-body-xs text-[var(--color-text-text-subtler)]', className)}
      {...props}
    />
  );
}

function FormMessage({ className, ...props }: React.ComponentProps<'p'>) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? '') : props.children;
  if (!body) return null;
  // Like FieldError: an error that appears as you leave the field is spoken
  // (role="alert", WCAG 4.1.3; found in the VoiceOver dry run) and carries the
  // error icon, so it doesn't rest on the red alone (WCAG 1.4.1).
  return (
    <p data-slot="form-message"
      id={formMessageId}
      role={error ? 'alert' : undefined}
      className={cn('flex items-start gap-1 font-body text-body-xs font-medium text-[var(--color-text-text-danger)]', className)}
      {...props}
    >
      {error && <FieldErrorIcon className="mt-px shrink-0 text-[var(--color-icon-icon-danger)]" />}
      <span>{body}</span>
    </p>
  );
}

export { useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField };
