import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Eye, Leaf, Lock, ShareIos } from 'iconoir-react';
import { useId, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { DEMO_TEAM } from './demo-data';
import { SectionHead } from './feature-shared';
import { FeatureCard } from './landing-cards';

/**
 * About blocks: the familiar SaaS schemes from Muzli (58 about pages) and
 * Awwwards Elements 2026 (36), 14.12. Catalogue: project doc
 * claude/landing-block-schemes.md. Muzli about pages stack these: mission
 * → stats → story → team → values → logos → CTA; stats and team have
 * their own categories. Product and copy are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/About',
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

const photo = (name: string) => `asset-examples/photos/${name}.webp`;
const rounded = 'rounded-[var(--size-border-radius-border-radius-5xl)]';

/* 1 · Mission + team photo ------------------------------------------------------ */

/**
 * The opening of nearly every about page (Muzli): what the company is for,
 * in one large sentence, and the people in one wide photo.
 */
export const MissionPhoto: Story = {
  name: '1 · Mission and a team photo',
  render: () => (
    <Block fit>
      {(id) => (
        <div className="flex flex-col gap-12">
          <div className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
            <h2 id={id} className="m-0 font-heading text-heading-3xl text-balance text-[var(--color-text-text)]">
              We help people keep what they read
            </h2>
            <p className="m-0 font-body text-body-l text-[var(--color-text-text-subtle)]">
              Daybook is a small, independent company. No investors to please, no ads to sell: the people who pay for it are the people we build it for.
            </p>
          </div>
          <img src={photo('office-01')} alt="Four of the team around one screen in the studio" className={cn('h-[clamp(14rem,40svh,40rem)] w-full object-cover object-[50%_35%]', rounded)} />
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 2 · Values ------------------------------------------------------------------------ */

const VALUES = [
  { icon: <Lock />, hue: 'primary' as const, title: 'Your library is yours', description: 'We never read, sell or train on what you save. Export everything in one click.' },
  { icon: <Eye />, hue: 'success' as const, title: 'Quiet by design', description: 'No streaks, no badges, no “you haven’t read this” emails.' },
  { icon: <ShareIos />, hue: 'info' as const, title: 'Open formats', description: 'Plain HTML and JSON in, plain HTML and JSON out.' },
  { icon: <Leaf />, hue: 'secondary' as const, title: 'Built to last', description: 'Ten years from now your links should still open. We keep a copy of every page.' },
];

/**
 * What the company won't trade away (Muzli 4): three or four cards with an
 * icon, a short title and a line. FeatureCard on tonal surfaces.
 */
export const Values: Story = {
  name: '2 · Values',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>What we stand by</span>} description="Four rules every decision has to pass." />
          <ul role="list" className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.title} className="flex">
                <FeatureCard surface="tonal" hue={v.hue} className="w-full" icon={v.icon} title={v.title} description={v.description} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Story by year ------------------------------------------------------------------- */

const YEARS = [
  { year: '2019', title: 'A shared reading list', text: 'Three friends, one spreadsheet of links, and a lot of "where was that article?".' },
  { year: '2021', title: 'The first app', text: 'Full-text search over every saved page. 400 people on the waiting list.' },
  { year: '2023', title: 'Folders that sort themselves', text: 'Rules by site, tag or length. Libraries and schools join.' },
  { year: '2025', title: '100,000 readers', text: 'Still ten people, still no ads. The team page has more names than the office has chairs.' },
];

/**
 * The company's story as a line of years (Muzli 3, Awwwards 4): each a
 * year, a short title and a sentence. An ordered list with a rail; one
 * column on a phone.
 */
export const StoryByYear: Story = {
  name: '3 · Story by year',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHead title={<span id={id}>How we got here</span>} description="Six years, one idea, very few meetings." />
          </div>
          <ol className="m-0 flex list-none flex-col p-0">
            {YEARS.map((y, i) => (
              <li key={y.year} className="relative grid grid-cols-[5rem_1fr] gap-6 pb-10 last:pb-0 sm:grid-cols-[7rem_1fr]">
                {/* The rail: a dot on each year and a line to the next. */}
                <span aria-hidden className="absolute top-3 left-[calc(5rem+0.75rem-5px)] size-2.5 rounded-full bg-[var(--color-icon-icon-primary)] sm:left-[calc(7rem+0.75rem-5px)]" />
                {i < YEARS.length - 1 && <span aria-hidden className="absolute top-6 bottom-0 left-[calc(5rem+0.75rem-0.5px)] w-px bg-[var(--color-border-border-subtle)] sm:left-[calc(7rem+0.75rem-0.5px)]" />}
                <p className="m-0 font-heading text-heading-l tabular-nums text-[var(--color-text-text)]">{y.year}</p>
                <div className="flex flex-col gap-1 ps-6">
                  <h3 className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">{y.title}</h3>
                  <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{y.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · Photo collage + text ------------------------------------------------------------- */

/**
 * Life at the company in a few photos (Muzli 5, Awwwards 3): a tall one
 * and two short beside the text. The photos are decoration; the text says it.
 */
export const Collage: Story = {
  name: '4 · Photo collage and text',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div aria-hidden className="grid grid-cols-2 grid-rows-2 gap-4">
            <img src={photo('office-04')} alt="" className={cn('row-span-2 size-full min-h-[18rem] object-cover object-[50%_55%]', rounded)} />
            <img src={photo('office-03')} alt="" className={cn('aspect-square size-full object-cover object-[55%_40%]', rounded)} />
            <img src={photo('office-02')} alt="" className={cn('aspect-square size-full object-cover object-[55%_30%]', rounded)} />
          </div>
          <div className="flex flex-col gap-6">
            <SectionHead title={<span id={id}>A studio, not an office</span>} description="We meet in Lisbon twice a year and work from wherever the rest of the time. Fridays are for reading: no calls, no tickets, just the backlog of things we saved." />
            <a href="#jobs" className="font-body text-body-m font-semibold text-[var(--color-text-text-link)]">
              See how we work
            </a>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Portrait + biography --------------------------------------------------------------- */

/**
 * A person's story in third person (Awwwards 4): portrait on one side, the
 * biography and a few facts on the other. Unlike the founder's letter
 * (Team · 3), this is told about them.
 */
export const PortraitBio: Story = {
  name: '5 · Portrait and biography',
  render: () => {
    const ingrid = DEMO_TEAM.find((p) => p.id === 'ingrid')!;
    return (
      <Block fit className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
        {(id) => (
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
            <div className="flex flex-col gap-6 md:order-last">
              <SectionHead eyebrow="Advisor" title={<span id={id}>{ingrid.name}</span>} />
              <div className="flex flex-col gap-4 font-body text-body-l text-[var(--color-text-text-subtle)]">
                <p className="m-0">Ingrid moved the catalogue of a city's 42 public libraries online, from paper cards to a search box, before she was thirty.</p>
                <p className="m-0">She joined Daybook in 2023 to help schools keep their reading lists in one place, and still answers every librarian who writes in.</p>
              </div>
              <dl className="m-0 grid grid-cols-2 gap-6 border-t border-solid border-x-0 border-b-0 border-[var(--color-border-border-subtle)] pt-6">
                <div className="flex flex-col gap-1">
                  <dt className="font-body text-body-s text-[var(--color-text-text-subtle)]">Libraries led</dt>
                  <dd className="m-0 font-heading text-heading-l text-[var(--color-text-text)]">42</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-body text-body-s text-[var(--color-text-text-subtle)]">With Daybook since</dt>
                  <dd className="m-0 font-heading text-heading-l text-[var(--color-text-text)]">2023</dd>
                </div>
              </dl>
            </div>
            <img src={ingrid.portrait} alt="" className={cn('aspect-[4/5] w-full max-w-[min(30rem,57svh)] object-cover object-[50%_20%]', rounded)} />
          </div>
        )}
      </Block>
    );
  },
  play: oneSection,
};
