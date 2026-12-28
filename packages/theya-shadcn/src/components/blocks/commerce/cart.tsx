'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Bookmark, Cart as CartIcon, Trash } from 'iconoir-react';
import { cn } from '../../../lib/utils';
import { announce } from '../../../lib/announce';
import { Button } from '../../ui/button';
import { EmptyState } from '../../ui/empty-state';
import { Label } from '../../ui/label';
import { NumberField } from '../../ui/number-field';
import { TextField } from '../../ui/text-field';
import { actionToast } from '../../ui/action-toast';
import { OrderSummary, computeTotals, formatMoney, withDots, type OrderLine, type OrderTotals } from './shared';
import { useTheyaI18n } from '../../../lib/i18n';

export interface CartLine extends OrderLine {
  /** Lines bought one at a time (a plan, a photo book) hide the quantity field. */
  quantityEditable?: boolean;
  maxQuantity?: number;
}

export type PromoResult = { discount: number } | { error: string };

export interface CartProps {
  lines: CartLine[];
  /** Items parked with "Save for later". */
  saved?: CartLine[];
  taxRate?: number;
  taxLabel?: string;
  currency?: string;
  /** Checks a promo code against the current subtotal. Demo default: WELCOME10 = 10% off. */
  validatePromo?: (code: string, subtotal: number) => PromoResult;
  onCheckout?: (lines: CartLine[], totals: OrderTotals) => void;
  /** Where "Browse plans" goes from an empty cart. */
  onBrowse?: () => void;
  className?: string;
}

// Where focus goes after the next render, when an action removes the control
// that had it (a row leaving a list, the promo field closing).
type RowControl = 'quantity' | 'save' | 'remove' | 'move';
type PendingFocus = { kind: 'row'; list: 'lines' | 'saved'; index: number; control: RowControl } | { kind: 'remove-code' } | { kind: 'promo-link' };

/**
 * A held key auto-repeats. Several actions here move focus onto another
 * control that does something (the next row's Remove, "Remove code" after
 * Apply), so the repeats of one press would press that control too: holding
 * Enter on Apply removed the code at once, holding it on Remove emptied the
 * cart row by row. Repeats are ignored on those controls; a new press works.
 */
const ignoreHeldKey = (e: KeyboardEvent) => {
  if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
};

const ROW_CONTROL: Record<RowControl, string> = {
  quantity: '[data-cart-control="quantity"] input',
  save: '[data-cart-control="save"]',
  remove: '[data-cart-control="remove"]',
  move: '[data-cart-control="move"]',
};

const demoPromo = (code: string, subtotal: number): PromoResult =>
  code.trim().toUpperCase() === 'WELCOME10' ? { discount: Math.round(subtotal * 10) / 100 } : { error: `“${code.trim()}” isn't a valid code. Check the spelling, or the date it expires.` };

/**
 * The cart as a working list, not a dead end: quantities update the totals
 * instantly (0 removes the line, with undo), items can be parked with
 * "Save for later" and brought back, the promo field waits behind a link so
 * it doesn't send people off hunting for codes, and the full cost — tax
 * included — is visible before checkout.
 */
export function Cart({ lines: initialLines, saved: initialSaved = [], taxRate = 0, taxLabel = 'Tax', currency = 'USD', validatePromo = demoPromo, onCheckout, onBrowse, className }: CartProps) {
  const [lines, setLines] = useState(initialLines);
  const [saved, setSaved] = useState(initialSaved);
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promo, setPromo] = useState<{ code: string; rate: number } | null>(null);
  const [promoError, setPromoError] = useState<string>();
  // Announced through the polite status region below, which is always
  // mounted so the message is a change screen readers pick up.
  const [promoStatus, setPromoStatus] = useState('');
  const promoId = useId();
  const headingId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  // EmptyState is a plain function component (no ref on React 18): found by id.
  const emptyId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const removeCodeRef = useRef<HTMLButtonElement>(null);
  const promoLinkRef = useRef<HTMLButtonElement>(null);
  const pendingFocus = useRef<PendingFocus | null>(null);

  // Runs after every render; acts only when an action above queued a target.
  useEffect(() => {
    const pending = pendingFocus.current;
    if (!pending) return;
    pendingFocus.current = null;
    if (pending.kind === 'remove-code') return removeCodeRef.current?.focus();
    if (pending.kind === 'promo-link') return promoLinkRef.current?.focus();
    // A row left its list. Only step in if focus was actually lost with it:
    // a quantity typed down to 0 commits on blur, when focus has already
    // moved on to wherever the user tabbed.
    const active = document.activeElement;
    if (active && active !== document.body && active.isConnected) return;
    if (!rootRef.current) return document.getElementById(emptyId)?.focus();
    const rows = rootRef.current.querySelectorAll<HTMLElement>(`[data-cart-list="${pending.list}"] > li`);
    // Same control on the next row (it now sits at the removed row's index),
    // else on the previous one, else the cart heading.
    const row = rows[pending.index] ?? rows[pending.index - 1];
    const target = row?.querySelector<HTMLElement>(ROW_CONTROL[pending.control]) ?? row?.querySelector<HTMLElement>(ROW_CONTROL.remove);
    (target ?? headingRef.current)?.focus();
  });

  const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  const discount = promo ? Math.round(subtotal * promo.rate * 100) / 100 : 0;
  const totals = computeTotals(lines, { taxRate, discount });

  const remove = (line: CartLine, index: number, control: RowControl = 'remove') => {
    pendingFocus.current = { kind: 'row', list: 'lines', index, control };
    setLines((ls) => ls.filter((l) => l.id !== line.id));
    actionToast({
      title: `${line.name} removed`,
      onUndo: () => setLines((ls) => [...ls.slice(0, index), line, ...ls.slice(index)]),
    });
  };
  const setQuantity = (line: CartLine, index: number, quantity: number) => {
    if (quantity <= 0) remove(line, index, 'quantity');
    else setLines((ls) => ls.map((l) => (l.id === line.id ? { ...l, quantity } : l)));
  };
  const saveForLater = (line: CartLine, index: number) => {
    pendingFocus.current = { kind: 'row', list: 'lines', index, control: 'save' };
    setLines((ls) => ls.filter((l) => l.id !== line.id));
    setSaved((s) => [line, ...s]);
  };
  const moveToCart = (line: CartLine, index: number) => {
    pendingFocus.current = { kind: 'row', list: 'saved', index, control: 'move' };
    setSaved((s) => s.filter((l) => l.id !== line.id));
    setLines((ls) => [...ls, line]);
  };
  const applyPromo = () => {
    // The error shows under the field, but focus stays on Apply: announce it
    // too, or a screen reader user hears nothing (WCAG 4.1.3).
    if (!promoCode.trim()) {
      setPromoError('Enter a promo code.');
      announce('Enter a promo code.');
      return;
    }
    const result = validatePromo(promoCode, subtotal);
    if ('error' in result) {
      setPromoError(result.error);
      announce(result.error);
      return;
    }
    const code = promoCode.trim().toUpperCase();
    setPromo({ code, rate: subtotal ? result.discount / subtotal : 0 });
    setPromoError(undefined);
    setPromoOpen(false);
    setPromoStatus(`Code ${code} applied`);
    // The field and Apply button unmount; land on the control that takes
    // their place.
    pendingFocus.current = { kind: 'remove-code' };
  };
  const removePromo = () => {
    if (promo) setPromoStatus(`Code ${promo.code} removed`);
    setPromo(null);
    pendingFocus.current = { kind: 'promo-link' };
  };

  if (!lines.length && !saved.length) {
    return (
      <EmptyState
        // Focus target when the last line is removed and nothing is saved:
        // the whole cart view is replaced, so there's no row or heading left.
        id={emptyId}
        tabIndex={-1}
        className={cn('outline-none', className)}
        icon={<CartIcon />}
        title="Your cart is empty"
        description="Plans, prints and add-ons you pick show up here."
        action={
          onBrowse && (
            <Button appearance="filled" tone="primary" onClick={onBrowse}>
              Browse plans
            </Button>
          )
        }
      />
    );
  }

  return (
    <div ref={rootRef} className={cn('grid w-full gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start', className)}>
      <div className="flex min-w-0 flex-col gap-6">
        <section aria-labelledby={headingId} className="flex flex-col gap-3">
          {/* tabIndex={-1}: focus fallback when the last line is removed. */}
          <h2 ref={headingRef} id={headingId} tabIndex={-1} className="font-body text-heading-s font-semibold text-[var(--color-text-text)] outline-none">
            {`Cart (${lines.length})`}
          </h2>
          {lines.length ? (
            <ul data-cart-list="lines" className="flex flex-col">
              {lines.map((line, i) => (
                <CartRow key={line.id} line={line} currency={currency} first={i === 0}>
                  {line.quantityEditable && (
                    <div data-cart-control="quantity" className="flex items-center gap-2">
                      <Label htmlFor={`${line.id}-qty`} className="text-body-s text-[var(--color-text-text-subtle)]">
                        Qty
                      </Label>
                      <NumberField
                        id={`${line.id}-qty`}
                        value={line.quantity}
                        min={0}
                        max={line.maxQuantity}
                        onValueChange={(q) => setQuantity(line, i, q)}
                        widthSize="full"
                        heightSize="sm"
                        className="w-28"
                        decrementLabel={`Fewer ${line.name}`}
                        incrementLabel={`More ${line.name}`}
                      />
                    </div>
                  )}
                  <Button appearance="ghost" tone="secondary" size="sm" leftIcon={<Bookmark />} onClick={() => saveForLater(line, i)} onKeyDown={ignoreHeldKey} data-cart-control="save" aria-label={`Save for later: ${line.name}`}>
                    Save for later
                  </Button>
                  <Button appearance="ghost" tone="danger" size="sm" leftIcon={<Trash />} onClick={() => remove(line, i)} onKeyDown={ignoreHeldKey} data-cart-control="remove" aria-label={`Remove ${line.name}`}>
                    Remove
                  </Button>
                </CartRow>
              ))}
            </ul>
          ) : (
            <p className="font-body text-body-m text-[var(--color-text-text-subtler)]">Nothing in the cart right now. Move a saved item back to buy it.</p>
          )}
        </section>

        {saved.length > 0 && (
          <section aria-label="Saved for later" className="flex flex-col gap-3">
            <h2 className="font-body text-body-l font-semibold text-[var(--color-text-text)]">{`Saved for later (${saved.length})`}</h2>
            <ul data-cart-list="saved" className="flex flex-col">
              {saved.map((line, i) => (
                <CartRow key={line.id} line={line} currency={currency} first={i === 0}>
                  <Button appearance="outlined" tone="secondary" size="sm" onClick={() => moveToCart(line, i)} onKeyDown={ignoreHeldKey} data-cart-control="move" aria-label={`Move to cart: ${line.name}`}>
                    Move to cart
                  </Button>
                </CartRow>
              ))}
            </ul>
          </section>
        )}
      </div>

      <OrderSummary lines={lines} totals={totals} currency={currency} taxLabel={taxLabel} hideLines className="lg:sticky lg:top-6">
        <div className="flex flex-col gap-2">
          {/* Mounted before any message so the change is announced; sr-only
              (absolutely positioned) so it takes no space in the gap. */}
          <p role="status" data-slot="cart-promo-status" className="sr-only">
            {promoStatus}
          </p>
          {promo ? (
            <p className="flex items-center justify-between gap-2 font-body text-body-s text-[var(--color-text-text-subtle)]">
              <span>
                Code <span className="font-mono text-[var(--color-text-text)]">{promo.code}</span> applied
              </span>
              <Button ref={removeCodeRef} appearance="ghost" tone="secondary" size="sm" onClick={removePromo} onKeyDown={ignoreHeldKey}>
                Remove code
              </Button>
            </p>
          ) : promoOpen ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor={promoId}>Promo code</Label>
              <div className="flex items-start gap-2">
                <TextField
                  id={promoId}
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.currentTarget.value);
                    setPromoError(undefined);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (!e.repeat) applyPromo();
                    }
                  }}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  error={promoError}
                  widthSize="full"
                  className="font-mono"
                />
                <Button appearance="outlined" tone="secondary" onClick={applyPromo} onKeyDown={ignoreHeldKey}>
                  Apply
                </Button>
              </div>
            </div>
          ) : (
            // Behind a link: an open field invites people to leave and go
            // looking for a code they don't have.
            <button
              ref={promoLinkRef}
              type="button"
              onKeyDown={ignoreHeldKey}
              onClick={() => {
                setPromoOpen(true);
                requestAnimationFrame(() => document.getElementById(promoId)?.focus());
              }}
              // link-on-tonal: plain text-link is under 4.5:1 on the summary panel in dark.
              className="self-start rounded-[var(--size-border-radius-border-radius-sm)] font-body text-body-s font-medium text-[var(--color-text-text-link-on-tonal)] outline-none hover:text-[var(--color-text-text)] focus-visible:focus-ring"
            >
              Have a promo code?
            </button>
          )}
        </div>
        <Button appearance="filled" tone="primary" size="xl" fullWidth disabled={!lines.length} onClick={() => onCheckout?.(lines, totals)}>
          Continue to checkout
        </Button>
        <p className="text-center font-body text-body-s text-[var(--color-text-text-subtler)]">You won't be charged until you review the order.</p>
      </OrderSummary>
    </div>
  );
}

function CartRow({ line, currency, first, children }: { line: CartLine; currency: string; first: boolean; children: React.ReactNode }) {
  const { locale } = useTheyaI18n();
  return (
    <li className={cn('flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between', !first && 'border-t border-solid border-[var(--color-border-border-subtler)]')}>
      <div className="min-w-0">
        <p className="font-body text-body-m font-medium text-[var(--color-text-text)]">{line.name}</p>
        {line.detail && <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">{withDots(line.detail)}</p>}
        <p className="mt-1 font-body text-body-s tabular-nums text-[var(--color-text-text-subtle)]">
          {line.quantity > 1 ? withDots(`${formatMoney(line.unitPrice, currency, locale)} each · ${formatMoney(line.unitPrice * line.quantity, currency, locale)}`) : formatMoney(line.unitPrice, currency, locale)}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:justify-end">{children}</div>
    </li>
  );
}
