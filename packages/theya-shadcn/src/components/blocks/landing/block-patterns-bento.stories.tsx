import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Import, Search, Folder, Copy, Lock, Phone } from 'iconoir-react';
import { useId, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { CountUp } from '../../ui/count-up';
import { ProgressRing } from '../../ui/progress-ring';
import { DEMO_FEATURES, DemoFeatureVisual, type DemoFeatureId } from './demo-data';
import { FeatureShowcase } from './feature-showcase';
import { SectionHead } from './feature-shared';
import { BentoGrid, BentoItem, FeatureCard, LandingCard, StatCard, type LandingCardHue } from './landing-cards';

/**
 * Features and bento blocks: the familiar SaaS schemes from Muzli (45
 * bento shots) and Awwwards Elements 2026 (content and layout), 14.12.
 * Catalogue: project doc claude/landing-block-schemes.md. The product
 * slices are drawn with Theya components (DemoFeatureVisual), each one
 * picture with what it shows in its name. Product and copy are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Bento',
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
function Block({ children, className }: { children: (titleId: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <section data-scale="display" aria-labelledby={`${id}-title`} className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}

const feature = (id: DemoFeatureId) => DEMO_FEATURES.find((f) => f.id === id)!;

/** A tile: title and a line on top, the product slice under them. */
function Tile({ id, hue = 'primary', large, className }: { id: DemoFeatureId; hue?: LandingCardHue; large?: boolean; className?: string }) {
  const f = feature(id);
  return (
    <LandingCard surface="tonal" hue={hue} className={cn('h-full justify-between gap-6 overflow-hidden p-6 lg:p-8', className)}>
      <div className="flex flex-col gap-2">
        <h3 className={cn('m-0 font-heading font-semibold', large ? 'text-heading-m' : 'text-heading-xs')}>{f.title}</h3>
        <p className="m-0 max-w-[36rem] font-body text-body-m">{f.description}</p>
      </div>
      {/* In the large tile the slice is centred in the free room and drawn bigger (layout untouched). */}
      <div className={cn('flex justify-center', large && 'grow items-center lg:[&>[role=img]]:scale-[1.35]')}>
        <DemoFeatureVisual id={id} />
      </div>
    </LandingCard>
  );
}

/* 1 · Bento with one large tile --------------------------------------------- */

/**
 * The most common bento (Muzli 12): the headline feature takes two by two,
 * two smaller ones beside it. BentoGrid (3 columns) + BentoItem spans.
 */
export const OneLargeTile: Story = {
  name: '1 · Bento with one large tile',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Everything you saved, at hand</span>} description="Four things Daybook does that a bookmarks folder can't." />
          <BentoGrid columns={3}>
            <BentoItem colSpan={2} rowSpan={2}>
              <Tile id="search" hue="primary" large />
            </BentoItem>
            <BentoItem>
              <Tile id="import" hue="success" />
            </BentoItem>
            <BentoItem>
              <Tile id="duplicates" hue="secondary" />
            </BentoItem>
          </BentoGrid>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 2 · Bento of product fragments ----------------------------------------------------- */

/**
 * Pieces of the real interface instead of icons (Muzli 10): every tile
 * shows the feature at work. Two rows of a wide and a narrow tile,
 * alternating.
 */
export const ProductFragments: Story = {
  name: '2 · Bento of product fragments',
  render: () => (
    <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead align="center" title={<span id={id}>See it working</span>} description="Every picture here is the app itself, not a drawing of it." />
          <BentoGrid columns={3}>
            <BentoItem colSpan={2}>
              <Tile id="folders" hue="info" />
            </BentoItem>
            <BentoItem>
              <Tile id="import" hue="success" />
            </BentoItem>
            <BentoItem>
              <Tile id="duplicates" hue="secondary" />
            </BentoItem>
            <BentoItem colSpan={2}>
              <Tile id="search" hue="primary" />
            </BentoItem>
          </BentoGrid>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Bento with stats tiles ------------------------------------------------------------- */

/**
 * Features and the numbers that prove them in one grid (Muzli 5): a
 * number tile beside each feature tile. Tile + StatCard + ProgressRing.
 */
export const WithStats: Story = {
  name: '3 · Bento with numbers',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Less looking, more reading</span>} description="What changed for 2,000 teams in their first month." />
          <BentoGrid columns={3}>
            <BentoItem colSpan={2}>
              <Tile id="search" hue="primary" />
            </BentoItem>
            <BentoItem>
              <StatCard surface="primary" className="h-full" value={<CountUp to={9} suffix=" s" />} label="to find any saved page" source="Median search, December 2026" />
            </BentoItem>
            <BentoItem>
              <LandingCard surface="outlined" className="h-full items-center justify-center gap-4 p-6 text-center">
                <ProgressRing value={75} label="New links sorted automatically" />
                <p className="m-0 font-body text-body-m text-[var(--color-text-text)]">of new links land in the right folder by themselves</p>
              </LandingCard>
            </BentoItem>
            <BentoItem colSpan={2}>
              <Tile id="folders" hue="info" />
            </BentoItem>
          </BentoGrid>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · Alternating rows ------------------------------------------------------------------------ */

/**
 * The classic feature page: text and a product slice side by side, the
 * sides swapping row by row so the eye zigzags down. One section, a row
 * per feature (h3); stacked on a phone, the text first.
 */
export const AlternatingRows: Story = {
  name: '4 · Alternating rows',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-16 lg:gap-24">
          <SectionHead align="center" title={<span id={id}>How Daybook works</span>} description="Three steps, from a messy folder to a library you can search." />
          {(['import', 'folders', 'search'] as const).map((fid, i) => {
            const f = feature(fid);
            return (
              <div key={fid} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={cn('flex flex-col gap-3', i % 2 === 1 && 'lg:order-last')}>
                  <p className="m-0 font-body text-body-m font-semibold text-[var(--color-text-text-subtle)]">Step {i + 1}</p>
                  <h3 className="m-0 font-heading text-heading-l text-balance text-[var(--color-text-text)]">{f.title}</h3>
                  <p className="m-0 max-w-[32rem] font-body text-body-l text-[var(--color-text-text-subtle)]">{f.description}</p>
                </div>
                <LandingCard surface="tonal" hue={(['success', 'info', 'primary'] as const)[i]} className="items-center p-6 sm:p-10">
                  <DemoFeatureVisual id={fid} />
                </LandingCard>
              </div>
            );
          })}
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Feature cards with icons -------------------------------------------------------------------- */

const CARDS = [
  { icon: <Import />, title: 'Import from anywhere', text: 'Every browser at once, or a bookmarks file. Folders come with it.', href: '#import' },
  { icon: <Search />, title: 'Full-text search', text: 'Find a page by a phrase inside it, not just by its title.', href: '#search' },
  { icon: <Folder />, title: 'Folders that sort themselves', text: 'Rules by site, tag or length file new links for you.', href: '#folders' },
  { icon: <Copy />, title: 'No more duplicates', text: 'The same link saved twice is merged, notes and all.', href: '#duplicates' },
  { icon: <Lock />, title: 'Private by default', text: 'Nobody sees your library unless you share a folder.', href: '#privacy' },
  { icon: <Phone />, title: 'On every device', text: 'Phone, tablet and any browser, always in step.', href: '#apps' },
];

/**
 * The plain feature grid (Muzli 6): icon, short title, one line and a link,
 * three across. FeatureCard with the lift hover; each card is one link.
 */
export const FeatureCards: Story = {
  name: '5 · Feature cards with icons',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Made for people who save a lot</span>} description="The small things that add up when you keep a thousand links." />
          <ul role="list" className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {CARDS.map((c) => (
              <li key={c.title} className="flex">
                <FeatureCard surface="outlined" hover="lift" className="w-full [&>span:first-child]:bg-[var(--color-bg-primary-bg-primary-subtle)]" icon={c.icon} title={c.title} description={c.text} href={c.href} linkLabel="Learn more" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 6 · Tabs with a screenshot per tab ----------------------------------------------------------------- */

/**
 * Many features, one panel (Theya's FeatureShowcase, chips): a chip per
 * feature above one panel that shows its text and product slice.
 */
export const TabsPerFeature: Story = {
  name: '6 · Tabs with a picture per tab',
  render: () => (
    <FeatureShowcase
      variant="chips"
      title="One app for your whole reading pile"
      description="Pick a feature to see it."
      items={DEMO_FEATURES.map((f) => ({ id: f.id, title: f.title, description: f.description, media: <DemoFeatureVisual id={f.id} /> }))}
      className="bg-[var(--color-bg-surface-bg-surface)]"
    />
  ),
  play: oneSection,
};
