import { en, type TheyaMessages } from './locale-en';

/**
 * Specific email validation messages. A generic "Enter a valid email"
 * leaves people guessing what's wrong; each message here names the actual
 * problem and how to fix it (forms audit, 2026-10-02).
 *
 * Returns undefined for an empty value — whether empty is allowed is the
 * caller's call (required vs optional field). `text`: the messages in the
 * reader's language, `t.account.emailErrors`; English without it.
 */
export function emailProblem(raw: string, text: TheyaMessages['account']['emailErrors'] = en.account.emailErrors): string | undefined {
  const value = raw.trim();
  if (!value) return undefined;
  if (/\s/.test(value)) return text.space;
  const at = value.split('@').length - 1;
  if (at === 0) return text.noAt;
  if (at > 1) return text.manyAt;
  const [local, domain] = value.split('@');
  if (!local) return text.noLocal;
  if (!domain) return text.noDomain;
  if (!domain.includes('.')) return text.shortDomain(domain);
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return text.dots;
  // \p{L}: internationalised domains (пример.рф) are valid too.
  if (!/^[\p{L}\p{N}.-]+$/u.test(domain)) return text.characters;
  if (/\.\p{L}$/u.test(domain)) return text.ending;
  return undefined;
}
