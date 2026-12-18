'use client';

import { useId, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Key, Plus, Trash } from 'iconoir-react';
import { toast } from '../ui/sonner';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { StatusDot } from '../ui/status-dot';
import { TextField } from '../ui/text-field';
import { Label } from '../ui/label';
import { CardDescription } from '../ui/card';
import { Separator } from '../ui/separator';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { actionToast } from '../ui/action-toast';
import { SecretField } from '../ui/secret-field';
import { EmptyState } from '../ui/empty-state';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '../ui/dialog';

/**
 * A reusable API key management screen: a "Create key" form that
 * opens a dialog, a table of existing keys (name, masked value with
 * copy, created/last-used dates, revoke behind a ConfirmDialog +
 * undo-toast), and an empty state. Once created, a key's full value
 * is shown exactly once (SecretField, revealed) inside a confirmation
 * dialog, then only its masked form persists in the table.
 *
 * Every prop is optional and defaults to a realistic, populated set
 * of keys, so `<AccessTokens/>` renders standalone.
 */
export interface AccessToken {
  id: string;
  name: string;
  /** The masked value shown in the table; the real secret exists only at creation time. */
  maskedValue: string;
  createdAt: string;
  lastUsedAt?: string | null;
}

const SEEDED_KEYS: AccessToken[] = [
  { id: 'key-1', name: 'Portfolio website', maskedValue: '••••••••••3f9a', createdAt: 'Jan 12, 2026', lastUsedAt: '2h ago' },
  { id: 'key-2', name: 'Print lab sync', maskedValue: '••••••••••7d21', createdAt: 'Feb 3, 2026', lastUsedAt: 'yesterday' },
  { id: 'key-3', name: 'Legacy script', maskedValue: '••••••••••0c88', createdAt: 'Nov 8, 2025', lastUsedAt: null },
];

function maskKey(secret: string): string {
  const tail = secret.length > 4 ? secret.slice(-4) : secret;
  return `${'•'.repeat(10)}${tail}`;
}

function generateSecret(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export interface AccessTokensProps {
  title?: string;
  description?: ReactNode;
  keys?: AccessToken[];
  onCreate?: (name: string) => string | Promise<string>;
  onRevoke?: (key: AccessToken) => void;
}

// Long enough for VoiceOver to finish the focused button's name first.
const TOAST_AFTER_FOCUS_MS = 600;

export function AccessTokens({ title = 'API keys', description = 'Keys used to authenticate requests to the API on your behalf.', keys: keysProp, onCreate, onRevoke }: AccessTokensProps) {
  const [keys, setKeys] = useState<AccessToken[]>(keysProp ?? SEEDED_KEYS);
  const [name, setName] = useState('');
  const nameId = useId();
  const [createdSecret, setCreatedSecret] = useState<{ name: string; secret: string } | null>(null);
  // Where focus goes after a revoke: the dialog's opener row is gone, and the
  // dialog's own fallback (the whole section) makes a screen reader read the
  // page block and lose the "Key revoked" toast (2.4.3, 4.1.3).
  const revokeButtons = useRef(new Map<string, HTMLButtonElement>());
  const keysHeading = useRef<HTMLHeadingElement>(null);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const secret = onCreate ? await onCreate(trimmed) : generateSecret();
    const key: AccessToken = { id: `key-${Date.now()}`, name: trimmed, maskedValue: maskKey(secret), createdAt: 'Just now', lastUsedAt: null };
    setKeys((prev) => [key, ...prev]);
    setCreatedSecret({ name: trimmed, secret });
    setName('');
  };

  // The next key's Revoke button, else the previous one, else the list heading.
  const focusAfterRevoke = (key: AccessToken) => {
    const index = keys.findIndex((k) => k.id === key.id);
    const neighbour = keys[index + 1] ?? keys[index - 1];
    return (neighbour && revokeButtons.current.get(neighbour.id)) || keysHeading.current;
  };

  const revokeKey = (key: AccessToken) => {
    const index = keys.findIndex((k) => k.id === key.id);
    setKeys((prev) => prev.filter((k) => k.id !== key.id));
    onRevoke?.(key);
    // The toast's live region speaks only after focus has settled on the next
    // key: VoiceOver drops a polite message that a focus move overtakes.
    window.setTimeout(
      () =>
        actionToast({
          title: 'Key revoked',
          description: key.name,
          icon: <Trash width={16} height={16} />,
          onUndo: () =>
            setKeys((prev) => {
              const next = [...prev];
              next.splice(Math.min(index, next.length), 0, key);
              return next;
            }),
        }),
      TOAST_AFTER_FOCUS_MS,
    );
  };

  return (
    <section className="flex flex-col gap-5 sm:gap-8">
      {(title || description) && (
        <header className="min-w-0">
          {title && <h2 className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">{title}</h2>}
          {description && <p className="mt-1 max-w-2xl font-body text-body-s text-[var(--color-text-text-subtler)]">{description}</p>}
        </header>
      )}

      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <h3 className="font-body text-body-l font-semibold leading-tight text-[var(--color-text-text)]">Create a new key</h3>
          <CardDescription>Name it after what will use it, so you can identify it later.</CardDescription>
        </div>
        <form onSubmit={handleCreate} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Label htmlFor={nameId}>Key name</Label>
            <TextField id={nameId} placeholder="Portfolio website" value={name} onChange={(e) => setName(e.target.value)} widthSize="full" />
          </div>
          <Button type="submit" appearance="filled" tone="primary" disabled={!name.trim()} className="max-sm:w-full" leftIcon={<Plus />}>
            Create key
          </Button>
        </form>
      </div>

      <Separator />

      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <h3 ref={keysHeading} tabIndex={-1} className="font-body text-body-l font-semibold leading-tight text-[var(--color-text-text)] outline-none focus-visible:focus-ring">
            Your keys
          </h3>
          <CardDescription>
            <span className="tabular-nums">{keys.length}</span> active {keys.length === 1 ? 'key' : 'keys'}
          </CardDescription>
        </div>
        {keys.length === 0 ? (
          <div className="rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]">
            <EmptyState icon={<Key />} title="No API keys yet" titleAs="h4" description="Create your first key to start making authenticated requests." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Key</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="sm:max-md:hidden">Last used</TableHead>
                <TableHead className="w-11">
                  <span className="sr-only">Revoke</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keys.map((key) => (
                <TableRow key={key.id}>
                  <TableCell className="font-medium">{key.name}</TableCell>
                  <TableCell label="Key" className="whitespace-nowrap font-mono text-[var(--color-text-text-subtler)]">{key.maskedValue}</TableCell>
                  <TableCell label="Created" className="whitespace-nowrap text-[var(--color-text-text-subtler)]">{key.createdAt}</TableCell>
                  <TableCell label="Last used" className="whitespace-nowrap sm:max-md:hidden">
                    {key.lastUsedAt ? (
                      <span className="flex items-center gap-1 text-[var(--color-text-text-subtler)]">
                        <StatusDot tone="success" />
                        {key.lastUsedAt}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[var(--color-text-text-subtler)]">
                        <StatusDot tone="neutral" />
                        Never used
                      </span>
                    )}
                  </TableCell>
                  <TableCell stackAction>
                    <ConfirmDialog
                      title={`Revoke "${key.name}"?`}
                      description="Any requests using this key will immediately start failing. You can undo this for a short time after."
                      confirmLabel="Revoke"
                      confirmIcon={<Trash width={16} height={16} />}
                      trigger={
                        <Button
                          ref={(el) => {
                            if (el) revokeButtons.current.set(key.id, el);
                            else revokeButtons.current.delete(key.id);
                          }}
                          appearance="ghost"
                          tone="danger"
                          iconOnly
                          size="md"
                          aria-label={`Revoke ${key.name}`}
                          leftIcon={<Trash />}
                        />
                      }
                      focusAfterConfirm={() => focusAfterRevoke(key)}
                      onConfirm={() => revokeKey(key)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={createdSecret != null} onOpenChange={(open) => !open && setCreatedSecret(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Copy your new key</DialogTitle>
            <DialogDescription>This is the only time you'll see the full value of "{createdSecret?.name}". Store it somewhere safe.</DialogDescription>
          </DialogHeader>
          {createdSecret && <SecretField value={createdSecret.secret} label={createdSecret.name} defaultRevealed className="mx-6" />}
          <DialogFooter>
            <DialogClose asChild>
              <Button
                appearance="filled"
                tone="primary"
                onClick={() => {
                  toast.success('Key created', { description: createdSecret?.name });
                  setCreatedSecret(null);
                }}
              >
                Done
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
