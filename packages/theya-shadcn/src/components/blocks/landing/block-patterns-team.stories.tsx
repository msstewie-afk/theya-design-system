import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, Search } from 'iconoir-react';
import { useId, useMemo, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { Chip } from '../../ui/chip';
import { EmptyState } from '../../ui/empty-state';
import { TextField } from '../../ui/text-field';
import { DEMO_TEAM } from './demo-data';
import { SectionHead } from './feature-shared';
import { LandingCard } from './landing-cards';
import { TeamGrid } from './team-grid';

/**
 * Team blocks: the familiar SaaS schemes from Awwwards Elements 2026 (32
 * team shots) and Muzli about pages, 14.12. Catalogue: project doc
 * claude/landing-block-schemes.md. People and copy are invented; every
 * face is shown whole (Maria's rule: never cut the crown).
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Team',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const oneSection: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(1);
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

/** A display-scale section with its heading as the label. */
function Block({ children, className, fit }: { children: (titleId: string) => ReactNode; className?: string; fit?: boolean }) {
  const id = useId();
  return (
    <section data-scale="display" data-fit={fit ? 'screen' : undefined} aria-labelledby={`${id}-title`} className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}

/* 1 · Portrait grid ---------------------------------------------------------- */

/**
 * The most common team block (8 of 32 + Muzli): portraits four across,
 * name and role under each. TeamGrid as it is.
 */
export const PortraitGrid: Story = {
  name: '1 · Portrait grid',
  render: () => (
    <TeamGrid
      eyebrow="Team"
      title="The people behind Daybook"
      description="Ten of us, in four cities, reading more than is healthy."
      action={
        <Button appearance="outlined" rightIcon={<ArrowRight />}>
          Open roles
        </Button>
      }
      members={DEMO_TEAM.slice(0, 8).map((p) => ({ id: p.id, name: p.name, role: p.role, photo: p.portrait, href: `#${p.id}` }))}
      className="bg-[var(--color-bg-surface-bg-surface)]"
    />
  ),
  play: oneSection,
};

/* 2 · Large portrait cards ------------------------------------------------------ */

/**
 * Fewer people, more room (4 of 32): three tall cards with a line each,
 * for founders or a small studio. LandingCard (media) per person.
 */
export const LargeCards: Story = {
  name: '2 · Large portrait cards',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Who builds it</span>} description="Daybook started with three people and a shared reading list." />
          <ul role="list" className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
            {DEMO_TEAM.slice(0, 3).map((p) => (
              <li key={p.id}>
                <LandingCard surface="outlined" className="h-full overflow-hidden">
                  <img src={p.portrait} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover object-[50%_20%]" />
                  <div className="flex flex-col gap-1 p-6">
                    <h3 className="m-0 font-heading text-heading-s text-[var(--color-text-text)]">{p.name}</h3>
                    <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{p.role}</p>
                    <p className="m-0 mt-2 font-body text-body-m text-[var(--color-text-text)]">{p.bio}</p>
                  </div>
                </LandingCard>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Founder spotlight ----------------------------------------------------------- */

/**
 * One person and a short letter (3 of 32): why the product exists, in the
 * founder's own words, signed. Portrait + quote + signature line.
 */
export const FounderSpotlight: Story = {
  name: '3 · Founder spotlight',
  render: () => {
    const nora = DEMO_TEAM[0]!;
    return (
      <Block fit className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
        {(id) => (
          <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] lg:gap-20">
            <img src={nora.portrait} alt="" className="aspect-[4/5] w-full max-w-[min(28rem,57svh)] rounded-[var(--size-border-radius-border-radius-5xl)] object-cover object-[50%_20%]" />
            <div className="flex flex-col gap-6">
              <p className="m-0 font-body text-body-m font-semibold text-[var(--color-text-text-subtle)]">A letter from our founder</p>
              <h2 id={id} className="m-0 font-heading text-heading-2xl text-balance text-[var(--color-text-text)]">
                I saved a thousand links and could never find one
              </h2>
              <div className="flex max-w-[40rem] flex-col gap-4 font-body text-body-l text-[var(--color-text-text-subtle)]">
                <p className="m-0">For years my bookmarks were a drawer I never opened. The articles I meant to read again were in there somewhere, under the ones I'd forgotten saving.</p>
                <p className="m-0">Daybook is the drawer that reads for you: every page kept whole, every word searchable, nothing sold. We'll keep it that way.</p>
              </div>
              <p className="m-0 flex flex-col">
                <span className="font-heading text-heading-xs text-[var(--color-text-text)]">{nora.name}</span>
                <span className="font-body text-body-m text-[var(--color-text-text-subtle)]">{nora.role}</span>
              </p>
            </div>
          </div>
        )}
      </Block>
    );
  },
  play: oneSection,
};

/* 4 · Round avatars in a row --------------------------------------------------------- */

/**
 * A light touch (2 of 32): faces in a row with names, the rest as a count
 * and a way to join. Square face crops in circles.
 */
export const AvatarRow: Story = {
  name: '4 · Avatars in a row',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col items-center gap-10 text-center">
          <SectionHead align="center" title={<span id={id}>Small team, real people</span>} description="Write to any of us: the address is first name at daybook.example." />
          <ul role="list" className="m-0 flex list-none flex-wrap justify-center gap-x-6 gap-y-8 p-0 sm:gap-x-10">
            {DEMO_TEAM.slice(0, 6).map((p) => (
              <li key={p.id} className="flex w-36 flex-col items-center gap-3">
                <img src={p.avatar} alt="" loading="lazy" className="size-28 rounded-full object-cover sm:size-32" />
                <span className="flex flex-col">
                  <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{p.name}</span>
                  <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">{p.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">
            And four more. We're hiring an engineer: see the{' '}
            {/* A link inside a sentence: underlined, not told by colour alone, and at most three words (1.4.1). */}
            <a href="#jobs" className="font-semibold text-[var(--color-text-text-link)] underline underline-offset-2">
              open roles
            </a>
            .
          </p>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Directory with search and filters -------------------------------------------- */

const TEAMS = ['All', ...Array.from(new Set(DEMO_TEAM.map((p) => p.team)))];

/**
 * Everyone, findable (2 of 32): a search by name or role and chips by
 * team; the list narrows as you type, the count is announced.
 * TextField + Chip (toggleable) + EmptyState.
 */
export const Directory: Story = {
  name: '5 · Directory with search',
  render: function Render() {
    const [query, setQuery] = useState('');
    const [team, setTeam] = useState('All');
    const shown = useMemo(() => {
      const q = query.trim().toLowerCase();
      return DEMO_TEAM.filter((p) => (team === 'All' || p.team === team) && (!q || `${p.name} ${p.role}`.toLowerCase().includes(q)));
    }, [query, team]);
    return (
      <Block>
        {(id) => (
          <div className="flex flex-col gap-8">
            <SectionHead title={<span id={id}>Find a person</span>} description="Search by name or by what they do." />
            <div className="flex flex-col gap-4">
              <TextField type="search" name="team-search" aria-label="Search people" placeholder="Name or role" leftIcon={<Search />} value={query} onChange={(e) => setQuery(e.target.value)} widthSize="full" className="max-w-[28rem]" />
              <div role="group" aria-label="Team" className="flex flex-wrap gap-2">
                {TEAMS.map((t) => (
                  <Chip key={t} toggleable pressed={team === t} onPressedChange={() => setTeam(t)}>
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
            <p role="status" className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">
              {shown.length === 1 ? '1 person' : `${shown.length} people`}
            </p>
            {shown.length ? (
              <ul role="list" className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((p) => (
                  <li key={p.id}>
                    <LandingCard surface="outlined" className="flex-row items-center gap-4 p-4">
                      <img src={p.avatar} alt="" loading="lazy" className="size-14 shrink-0 rounded-full object-cover" />
                      <span className="flex min-w-0 flex-col">
                        <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{p.name}</span>
                        <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">
                          {p.role} · {p.team}
                        </span>
                      </span>
                    </LandingCard>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState filtered title="No one matches" description="Try another name, or pick All." />
            )}
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.type(c.getByRole('searchbox', { name: 'Search people' }), 'engineer');
    await expect(c.getByRole('status')).toHaveTextContent('2 people');
    await userEvent.click(c.getByRole('button', { name: 'Sales' }));
    await expect(c.getByRole('status')).toHaveTextContent('0 people');
    // Back to everyone, so the story rests on the full list.
    await userEvent.click(c.getByRole('button', { name: 'All' }));
    await userEvent.clear(c.getByRole('searchbox', { name: 'Search people' }));
    await expect(c.getByRole('status')).toHaveTextContent(`${DEMO_TEAM.length} people`);
  },
};
