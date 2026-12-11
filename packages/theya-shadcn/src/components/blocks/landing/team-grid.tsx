'use client';

import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { SectionHead } from './feature-shared';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** A portrait (4 : 5 works best). Decorative: the name names the person. Without one, the initials on a tonal field. */
  photo?: string;
  /** One line: what they do or care about. */
  bio?: ReactNode;
  /** Their page or profile; the whole card becomes one link (the name). */
  href?: string;
}

export interface TeamGridProps extends Omit<ComponentProps<'section'>, 'title'> {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  members: TeamMember[];
  /** "Join us" — a link to jobs. */
  action?: ReactNode;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');

/**
 * The people behind a product or a workshop: portrait, name, role and an
 * optional line. Two across on a phone, three from 768 px, four from 1280 px.
 * With `href` the card is one link, named by the person's name.
 */
export function TeamGrid({ eyebrow, title, description, members, action, className, ...props }: TeamGridProps) {
  const uid = useId();
  return (
    <section data-slot="team-grid" data-scale="display" aria-labelledby={`${uid}-title`} className={cn('section-display', className)} {...props}>
      <div className="container-display flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow={eyebrow} title={<span id={`${uid}-title`}>{title}</span>} description={description} />
          {action && <div className="shrink-0">{action}</div>}
        </div>
        <ul role="list" className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {members.map((m) => (
            <li key={m.id} className="relative flex min-w-0 flex-col gap-3">
              <div className="aspect-[4/5] overflow-hidden rounded-[var(--size-border-radius-border-radius-3xl)] bg-[var(--color-bg-neutral-bg-neutral-subtle)]">
                {m.photo ? (
                  <img src={m.photo} alt="" loading="lazy" className="size-full object-cover" />
                ) : (
                  <div aria-hidden="true" className="grid size-full place-items-center font-heading text-heading-xl text-[var(--color-text-text-subtle)]">
                    {initials(m.name)}
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">
                  {m.href ? (
                    // The name is the link; its ::after stretches over the card, so the whole card is one target.
                    <a href={m.href} className="text-inherit no-underline outline-none after:absolute after:inset-0 after:rounded-[var(--size-border-radius-border-radius-3xl)] hover:underline focus-visible:after:focus-ring">
                      {m.name}
                    </a>
                  ) : (
                    m.name
                  )}
                </h3>
                <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">{m.role}</p>
                {m.bio && <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtler)]">{m.bio}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
