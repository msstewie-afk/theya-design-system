'use client';

import { useId, useState } from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import { useTheyaI18n } from '../../lib/i18n';

/**
 * SwatchPicker — pick a color/material/pattern by its look: product
 * variants (PDP), a color facet in a catalog filter, a label or theme color.
 *
 * - `type="single"` (default) is a Radix RadioGroup — arrow keys move, one
 *   value, works as a form field (`name`).
 * - `type="multiple"` is a Radix ToggleGroup of pressed buttons — for filters.
 *
 * Each swatch is a plain color, a two-tone split (`colors`) or an image
 * (fabric, finish). `unavailable` swatches stay selectable but are struck
 * through — shoppers still want to see the variant exists.
 * With a `legend` the group shows "Color: Midnight" — the selected name,
 * because swatches alone don't tell which shade "navy" vs "midnight" is.
 */

export interface SwatchOption {
  value: string;
  /** Human name — tooltip, accessible name and the legend value. */
  label: string;
  /** Any CSS color. */
  color?: string;
  /** Two or more colors, split diagonally (e.g. a two-tone product). */
  colors?: string[];
  /** Image URL (fabric, wood, pattern) — fills the swatch. */
  image?: string;
  /** Out of stock: struck through, still selectable. */
  unavailable?: boolean;
  disabled?: boolean;
}

const itemVariants = cva(
  [
    'group/swatch relative shrink-0 cursor-pointer p-0 outline-none disabled:cursor-not-allowed disabled:opacity-40',
    // Selection ring — a pseudo border with a gap, so it reads on any swatch color.
    'before:pointer-events-none before:absolute before:rounded-[inherit] before:border-2 before:border-solid before:border-[var(--color-border-border-primary)] before:opacity-0 before:content-[""]',
    // The selected state reads from ARIA, not data-state: with tooltips on, Radix's
    // TooltipTrigger (asChild) overwrites the item's data-state with its own
    // ("closed" / "delayed-open"), which hid the selection ring.
    'aria-checked:before:opacity-100 aria-pressed:before:opacity-100',
    // The picked swatch springs up a size (Kinetics' Swatch Picker, MIT).
    'transition-[scale] duration-slower ease-spring aria-checked:scale-110 aria-pressed:scale-110 motion-reduce:transition-none',
    'not-disabled:hover:before:opacity-100 not-disabled:hover:before:border-[var(--color-border-border-neutral)] aria-checked:hover:before:border-[var(--color-border-border-primary)] aria-pressed:hover:before:border-[var(--color-border-border-primary)]',
    // Focus as an outline outside the selection ring (box-shadow would sit under it).
    'focus-visible:outline-4 focus-visible:outline-solid focus-visible:outline-[var(--color-focus-focus-ring)]',
  ],
  {
    variants: {
      size: {
        sm: 'size-5 before:-inset-[3px] focus-visible:outline-offset-[3px]',
        md: 'size-8 before:-inset-1 focus-visible:outline-offset-4',
        lg: 'size-10 before:-inset-1 focus-visible:outline-offset-4',
      },
      shape: {
        circle: 'rounded-full',
        square: 'rounded-[var(--size-border-radius-border-radius-md)]',
      },
    },
    defaultVariants: { size: 'md', shape: 'circle' },
  },
);

const GAP: Record<'sm' | 'md' | 'lg', string> = { sm: 'gap-2', md: 'gap-3', lg: 'gap-3' };

function fillStyle(option: SwatchOption): React.CSSProperties {
  if (option.image) return { backgroundImage: `url(${option.image})`, backgroundSize: 'cover', backgroundPosition: 'center' };
  if (option.colors?.length) {
    const step = 100 / option.colors.length;
    const stops = option.colors.map((c, i) => `${c} ${i * step}% ${(i + 1) * step}%`).join(', ');
    return { background: `linear-gradient(135deg, ${stops})` };
  }
  return { background: option.color };
}

function SwatchFill({ option }: { option: SwatchOption }) {
  return (
    <>
      <span
        aria-hidden
        style={fillStyle(option)}
        // Inner edge in the field-border color, 3:1 on the surface in both themes
        // (WCAG 1.4.11): a pale swatch on white or a dark one on the dark surface
        // still shows its shape. The translucent hairline it replaces was ~1.3:1.
        className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_var(--color-border-border)]"
      />
      {option.unavailable && (
        <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <span className="absolute left-1/2 top-1/2 h-[2px] w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[var(--color-white)] shadow-[0_0_0_1px_var(--color-gray-gray-400)]" />
        </span>
      )}
    </>
  );
}

interface SwatchPickerBaseProps extends VariantProps<typeof itemVariants> {
  options: SwatchOption[];
  /** Group label, e.g. "Color". Shown as "Color: <selected name>". */
  legend?: React.ReactNode;
  /** Hides the selected name after the legend. */
  hideValueLabel?: boolean;
  /** Shows the swatch name in a tooltip on hover/focus. */
  tooltips?: boolean;
  /** Text appended to the accessible name of unavailable swatches. */
  unavailableLabel?: string;
  /** Display only the first N swatches, then a "+K" counter (product cards). */
  max?: number;
  className?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export interface SwatchPickerSingleProps extends SwatchPickerBaseProps {
  type?: 'single';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  required?: boolean;
}

export interface SwatchPickerMultipleProps extends SwatchPickerBaseProps {
  type: 'multiple';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type SwatchPickerProps = SwatchPickerSingleProps | SwatchPickerMultipleProps;

export function SwatchPicker(props: SwatchPickerProps) {
  const { t } = useTheyaI18n();
  const {
    options,
    legend,
    hideValueLabel = false,
    tooltips = true,
    unavailableLabel = t.swatchPicker.unavailable,
    max,
    size = 'md',
    shape,
    className,
    disabled,
    'aria-label': ariaLabel,
  } = props;
  const legendId = useId();

  const shown = max !== undefined ? options.slice(0, max) : options;
  const hiddenCount = options.length - shown.length;

  // Always drive Radix as controlled so the legend can show the live selection.
  const [inner, setInner] = useState<string | string[] | undefined>(props.defaultValue);
  const current = props.value ?? inner;
  const selected = Array.isArray(current) ? current : current ? [current] : [];
  const selectedLabel = options
    .filter((o) => selected.includes(o.value))
    .map((o) => o.label)
    .join(', ');

  const accessibleName = (o: SwatchOption) => (o.unavailable ? `${o.label}, ${unavailableLabel}` : o.label);

  const renderItem = (o: SwatchOption, Item: typeof RadioGroupPrimitive.Item | typeof ToggleGroupPrimitive.Item) => {
    const item = (
      <Item key={o.value} value={o.value} disabled={o.disabled} aria-label={accessibleName(o)} className={itemVariants({ size, shape })}>
        <SwatchFill option={o} />
      </Item>
    );
    if (!tooltips) return item;
    return (
      <Tooltip key={o.value}>
        <TooltipTrigger asChild>{item}</TooltipTrigger>
        <TooltipContent>{o.unavailable ? `${o.label} — ${unavailableLabel}` : o.label}</TooltipContent>
      </Tooltip>
    );
  };

  const more = hiddenCount > 0 && (
    <span className="self-center text-body-s text-[var(--color-text-text-subtle)]">
      +{hiddenCount}
      <span className="sr-only">{t.swatchPicker.more}</span>
    </span>
  );

  const groupClass = cn('flex flex-wrap items-center', GAP[size ?? 'md'], size === 'sm' ? 'p-[3px]' : 'p-1');
  const labelling = legend ? { 'aria-labelledby': legendId } : { 'aria-label': ariaLabel };

  const group =
    props.type === 'multiple' ? (
      <ToggleGroupPrimitive.Root
        type="multiple"
        value={(current as string[] | undefined) ?? []}
        onValueChange={(v: string[]) => {
          setInner(v);
          props.onValueChange?.(v);
        }}
        disabled={disabled}
        className={groupClass}
        {...labelling}
      >
        {shown.map((o) => renderItem(o, ToggleGroupPrimitive.Item))}
        {more}
      </ToggleGroupPrimitive.Root>
    ) : (
      <RadioGroupPrimitive.Root
        value={(current as string | undefined) ?? ''}
        onValueChange={(v: string) => {
          setInner(v);
          props.onValueChange?.(v);
        }}
        name={props.name}
        required={props.required}
        disabled={disabled}
        orientation="horizontal"
        className={groupClass}
        {...labelling}
      >
        {shown.map((o) => renderItem(o, RadioGroupPrimitive.Item))}
        {more}
      </RadioGroupPrimitive.Root>
    );

  if (!legend) return <div data-slot="swatch-picker" className={className}>{group}</div>;

  return (
    <div data-slot="swatch-picker" className={cn('flex flex-col gap-1', className)}>
      <div id={legendId} className="text-body-m text-[var(--color-text-text)]">
        <span className="font-medium">{legend}</span>
        {/* Same mark as Label: required shows on screen, not only to assistive tech (WCAG 3.3.2). */}
        {props.type !== 'multiple' && props.required && (
          <span aria-hidden="true" className="ms-0.5 text-[var(--color-text-text-danger)]">
            *
          </span>
        )}
        {!hideValueLabel && selectedLabel && (
          <>
            <span className="font-medium">:</span> <span className="text-[var(--color-text-text-subtle)]">{selectedLabel}</span>
          </>
        )}
      </div>
      {group}
    </div>
  );
}
