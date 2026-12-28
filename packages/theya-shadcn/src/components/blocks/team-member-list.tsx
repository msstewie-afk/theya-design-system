'use client';

import { useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { Mail, Send, SendMail, Trash, UserPlus } from 'iconoir-react';
import { useTheyaI18n } from '../../lib/i18n';
import { emailProblem } from '../../lib/email';
import { Avatar } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { CardDescription } from '../ui/card';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { EmptyState } from '../ui/empty-state';
import { Label } from '../ui/label';
import { Radio, RadioGroup } from '../ui/radio';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { StatusDot } from '../ui/status-dot';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { TextField } from '../ui/text-field';
import { toast } from '../ui/sonner';
import { actionToast } from '../ui/action-toast';

type BadgeTone = NonNullable<ComponentProps<typeof Badge>['tone']>;

export interface TeamRoleOption {
  value: string;
  label: string;
  description?: string;
  tone?: BadgeTone;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  /** Minutes since last activity; null or missing — never. */
  lastActiveMins?: number | null;
  initials?: string;
}

export interface TeamInvite {
  id: string;
  email: string;
  role: string;
  /** How long ago it was sent, already worded: "2d ago". */
  invitedAgo?: string;
}

export interface TeamMemberListProps {
  /** Section heading. */
  title?: string;
  /** Supporting copy under the title. */
  description?: ReactNode;
  /** Active team members listed in the table. */
  members?: TeamMember[];
  /** Pending invitations listed below the members table. */
  invites?: TeamInvite[];
  /** Selectable roles offered in the role picker. The owner is fixed and never offered. */
  roles?: TeamRoleOption[];
  /** Id of the signed-in member: its row shows "You" and locks role + removal. */
  currentUserId?: string;
  /** Called with the email and role when a new invite is sent. */
  onInvite?: (email: string, role: string) => void;
  /** Called when a pending invite is resent. */
  onResendInvite?: (invite: TeamInvite) => void;
  /** Called when a pending invite is revoked (after the undo window). */
  onRevokeInvite?: (invite: TeamInvite) => void;
  /** Called with the member and new role when a member's role is changed. */
  onChangeRole?: (member: TeamMember, role: string) => void;
  /** Called when a member is removed (after the undo window). */
  onRemoveMember?: (member: TeamMember) => void;
}

const OWNER = 'owner';

const DEFAULT_ROLES: TeamRoleOption[] = [
  { value: 'admin', label: 'Admin', description: 'Full access to settings and billing', tone: 'primary' },
  { value: 'member', label: 'Member', description: 'Manage galleries and exports', tone: 'neutral' },
  { value: 'billing', label: 'Billing', description: 'View invoices and usage only', tone: 'info' },
];

const DEFAULT_MEMBERS: TeamMember[] = [
  { id: 'u-1', name: 'Thea Marlow', email: 'thea@aether.photo', role: OWNER, lastActiveMins: 4 },
  { id: 'u-2', name: 'Ian Hyde', email: 'ian@aether.photo', role: 'admin', lastActiveMins: 90 },
  { id: 'u-3', name: 'Elio Sanz', email: 'elio@aether.photo', role: 'member', lastActiveMins: 1560 },
  { id: 'u-4', name: 'Phoebe Lark', email: 'phoebe@aether.photo', role: 'billing', lastActiveMins: 7200 },
];

const DEFAULT_INVITES: TeamInvite[] = [
  { id: 'inv-1', email: 'dawn@aether.photo', role: 'member', invitedAgo: '2d ago' },
  { id: 'inv-2', email: 'mina@aether.photo', role: 'admin', invitedAgo: '5h ago' },
];

const initialsOf = (m: TeamMember) =>
  m.initials ??
  m.name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

const insertAt = <T,>(list: T[], at: number, item: T) => {
  const next = [...list];
  next.splice(Math.min(Math.max(at, 0), next.length), 0, item);
  return next;
};

/** The count inside a sentence gets tabular figures, wherever the locale puts it. */
const withTabularCount = (text: string, n: number) => {
  const at = text.indexOf(String(n));
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="tabular-nums">{n}</span>
      {text.slice(at + String(n).length)}
    </>
  );
};

/** Managing a team: invite by email with a role, change roles, remove members with an undo, and resend or revoke pending invites. Every prop is optional. */
export function TeamMemberList({
  title,
  description,
  members: membersProp = DEFAULT_MEMBERS,
  invites: invitesProp = DEFAULT_INVITES,
  roles = DEFAULT_ROLES,
  currentUserId = 'u-1',
  onInvite,
  onChangeRole,
  onRemoveMember,
  onResendInvite,
  onRevokeInvite,
}: TeamMemberListProps) {
  const { t } = useTheyaI18n();
  const T = t.teamMemberList;
  const [members, setMembers] = useState(membersProp);
  const [invites, setInvites] = useState(invitesProp);
  const [role, setRole] = useState(roles[0]?.value ?? '');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const emailId = useId();
  const errorId = useId();
  const roleLabelId = useId();

  const roleLabel = (value: string) => (value === OWNER ? T.owner : (roles.find((r) => r.value === value)?.label ?? value));
  const roleTone = (value: string): BadgeTone => (value === OWNER ? 'primary' : (roles.find((r) => r.value === value)?.tone ?? 'neutral'));
  const lastActive = (mins?: number | null) => {
    if (mins === null || mins === undefined) return T.never;
    if (mins < 60) return T.minutesAgo(Math.max(1, Math.round(mins)));
    if (mins < 60 * 24) return T.hoursAgo(Math.round(mins / 60));
    return T.daysAgo(Math.round(mins / (60 * 24)));
  };

  // A duplicate is flagged as soon as it is typed; an empty or malformed
  // address only after the first submit attempt, then live from there on.
  const check = (value: string, strict: boolean) => {
    const v = value.trim().toLowerCase();
    if (v && members.some((m) => m.email.toLowerCase() === v)) return T.errorMember;
    if (v && invites.some((i) => i.email.toLowerCase() === v)) return T.errorInvited;
    if (!strict) return null;
    if (!v) return T.errorEmpty;
    return emailProblem(value, t.account.emailErrors) ?? null;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const problem = check(email, true);
    setError(problem);
    if (problem) {
      emailRef.current?.focus();
      return;
    }
    const v = email.trim();
    setInvites((all) => [{ id: `inv-${Date.now()}`, email: v, role, invitedAgo: T.justNow }, ...all]);
    onInvite?.(v, role);
    toast.success(T.inviteSent, { description: `${v} · ${roleLabel(role)}` });
    setEmail('');
    setTried(false);
    emailRef.current?.focus();
  };

  const changeRole = (m: TeamMember, next: string) => {
    if (next === m.role) return;
    setMembers((all) => all.map((x) => (x.id === m.id ? { ...x, role: next } : x)));
    onChangeRole?.(m, next);
    toast(T.roleUpdated, { description: T.roleIsNow(m.name, roleLabel(next)) });
  };

  const removeMember = (m: TeamMember) => {
    const at = members.findIndex((x) => x.id === m.id);
    setMembers((all) => all.filter((x) => x.id !== m.id));
    actionToast({
      title: T.memberRemoved,
      description: T.noLongerHasAccess(m.name),
      onUndo: () => setMembers((all) => insertAt(all, at, m)),
      onCommit: () => onRemoveMember?.(m),
    });
  };

  const resend = (inv: TeamInvite) => {
    setInvites((all) => all.map((x) => (x.id === inv.id ? { ...x, invitedAgo: T.justNow } : x)));
    onResendInvite?.(inv);
    toast.success(T.inviteResent, { description: inv.email });
  };

  const revoke = (inv: TeamInvite) => {
    const at = invites.findIndex((x) => x.id === inv.id);
    setInvites((all) => all.filter((x) => x.id !== inv.id));
    actionToast({
      title: T.inviteRevoked,
      description: inv.email,
      onUndo: () => setInvites((all) => insertAt(all, at, inv)),
      onCommit: () => onRevokeInvite?.(inv),
    });
    // The Revoke button just left the page: park focus on the invite form,
    // the nearest place to carry on from, instead of letting it fall to <body>.
    requestAnimationFrame(() => {
      const form = formRef.current;
      if (!form) return;
      form.tabIndex = -1;
      form.focus();
    });
  };

  const sectionHeading = (heading: string, sub: ReactNode) => (
    <div className="min-w-0">
      <h3 className="font-body text-body-l font-semibold leading-tight text-[var(--color-text-text)]">{heading}</h3>
      <CardDescription>{sub}</CardDescription>
    </div>
  );

  return (
    <section className="flex flex-col gap-5 sm:gap-8">
      <header className="min-w-0">
        <h2 className="font-body text-heading-s font-semibold text-[var(--color-text-text)]">{title ?? T.title}</h2>
        {(description ?? T.description) && (
          <p className="mt-1 max-w-2xl font-body text-body-s text-[var(--color-text-text-subtler)]">{description ?? T.description}</p>
        )}
      </header>

      <div className="flex flex-col gap-4">
        {sectionHeading(T.inviteTitle, T.inviteDescription)}
        <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-2 sm:max-w-md">
            <Label htmlFor={emailId}>{T.emailLabel}</Label>
            <TextField
              ref={emailRef}
              id={emailId}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="teammate@aether.photo"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(check(e.target.value, tried));
              }}
              onBlur={() => setError(check(email, tried))}
              widthSize="full"
              aria-describedby={error ? errorId : undefined}
              aria-invalid={error ? true : undefined}
            />
            {error && (
              <p id={errorId} role="alert" className="font-body text-body-s font-medium text-[var(--color-text-text-danger)]">
                {error}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label id={roleLabelId}>{T.roleLabel}</Label>
            <RadioGroup aria-labelledby={roleLabelId} orientation="horizontal" value={role} onValueChange={(v: string | string[]) => setRole(Array.isArray(v) ? v[0] : v)}>
              {roles.map((r) => (
                <Radio key={r.value} value={r.value} label={r.label} />
              ))}
            </RadioGroup>
          </div>
          <Button type="submit" appearance="filled" tone="primary" leftIcon={<UserPlus />} className="max-sm:w-full self-start max-sm:self-stretch">
            {T.sendInvite}
          </Button>
        </form>
      </div>

      <Separator />

      <div className="flex flex-col gap-4">
        {sectionHeading(T.membersTitle, withTabularCount(T.membersCount(members.length), members.length))}
        <Table mobileLayout="stack">
          <TableHeader>
            <TableRow>
              <TableHead>{T.name}</TableHead>
              <TableHead>{T.lastActive}</TableHead>
              <TableHead className="w-44">{T.role}</TableHead>
              <TableHead className="w-11">
                <span className="sr-only">{T.remove}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => {
              const isYou = m.id === currentUserId;
              const locked = isYou || m.role === OWNER;
              return (
                <TableRow key={m.id}>
                  <TableCell label={false}>
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar size="sm" initials={initialsOf(m)} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-medium">{m.name}</span>
                          {isYou && <Badge tone="neutral">{T.you}</Badge>}
                        </div>
                        <span className="truncate text-body-s text-[var(--color-text-text-subtler)]">{m.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell label={T.lastActive} className="whitespace-nowrap text-[var(--color-text-text-subtler)]">
                    {lastActive(m.lastActiveMins)}
                  </TableCell>
                  <TableCell label={T.role}>
                    {locked ? (
                      <Badge tone={roleTone(m.role)}>{roleLabel(m.role)}</Badge>
                    ) : (
                      <Select value={m.role} onValueChange={(v) => changeRole(m, v)}>
                        <SelectTrigger widthSize="full" aria-label={T.roleFor(m.name)}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((r) => (
                            <SelectItem key={r.value} value={r.value}>
                              {r.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </TableCell>
                  <TableCell stackAction>
                    {!locked && (
                      <ConfirmDialog
                        title={T.removeTitle(m.name)}
                        description={T.removeDescription}
                        confirmLabel={T.remove}
                        confirmIcon={<Trash />}
                        onConfirm={() => removeMember(m)}
                        trigger={<Button appearance="ghost" tone="danger" iconOnly size="md" aria-label={T.removeMember(m.name)} leftIcon={<Trash />} />}
                      />
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <Separator />

      <div className="flex flex-col gap-4">
        {sectionHeading(T.pendingTitle, T.pendingDescription)}
        {invites.length === 0 ? (
          <div className="rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]">
            <EmptyState icon={<Mail />} title={T.noInvites} titleAs="h4" description={T.noInvitesDescription} />
          </div>
        ) : (
          <ul role="list" className="flex flex-col divide-y divide-[var(--color-border-border-subtler)]">
            {invites.map((inv) => (
              <li key={inv.id} className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg-neutral-bg-neutral-subtle)] text-[var(--color-icon-icon-subtle)]">
                    <SendMail className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate font-medium">{inv.email}</span>
                      <Badge tone={roleTone(inv.role)}>{roleLabel(inv.role)}</Badge>
                    </div>
                    {inv.invitedAgo && (
                      <span className="flex items-center gap-1 font-body text-body-xs text-[var(--color-text-text-subtler)]">
                        <StatusDot tone="warning" />
                        {T.invitedAgo(inv.invitedAgo)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 max-sm:w-full">
                  {/* The visible word stays first in each name (2.5.3). */}
                  <Button appearance="ghost" size="md" className="max-sm:flex-1" aria-label={T.resendFor(inv.email)} onClick={() => resend(inv)} leftIcon={<Send />}>
                    {T.resend}
                  </Button>
                  <ConfirmDialog
                    title={T.revokeTitle}
                    description={T.revokeDescription(inv.email)}
                    confirmLabel={T.revoke}
                    confirmIcon={<Trash />}
                    onConfirm={() => revoke(inv)}
                    trigger={
                      <Button appearance="ghost" tone="danger" size="md" className="max-sm:flex-1" aria-label={T.revokeFor(inv.email)}>
                        {T.revoke}
                      </Button>
                    }
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
