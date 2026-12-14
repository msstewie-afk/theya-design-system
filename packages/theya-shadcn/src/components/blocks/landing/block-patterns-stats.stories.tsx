import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { useId, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { CountUp } from '../../ui/count-up';
import { SectionHead } from './feature-shared';
import { LandingCard, StatCard } from './landing-cards';
import { CompareBars, StatsRow } from './landing-stats';
import { GrowBars, TrendChart } from './landing-viz';

/**
 * Stats blocks: the familiar SaaS schemes from Awwwards Elements 2026 (47
 * stats shots) and the numbers inside Muzli about and bento pages, 14.12.
 * Catalogue: project doc claude/landing-block-schemes.md. Every number
 * says what it counts and, where it matters, where it comes from. Numbers
 * count up once when they come into view (not under reduced motion).
 * Product and figures are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Stats',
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

const rounded = 'rounded-[var(--size-border-radius-border-radius-5xl)]';

/* 1 · Row of big numbers ------------------------------------------------------ */

/**
 * Four numbers in a line with what each counts (6 of 47): proof in one
 * glance. StatsRow; two by two on a phone.
 */
export const Row: Story = {
  name: '1 · Row of numbers',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-12">
          <SectionHead align="center" title={<span id={id}>Daybook in numbers</span>} description="As of December 2026." />
          <StatsRow
            align="center"
            items={[
              { value: <CountUp to={100} suffix="k" />, label: 'readers' },
              { value: <CountUp to={48} suffix="M" />, label: 'pages kept' },
              { value: <CountUp to={4.8} format={{ maximumFractionDigits: 1 }} />, label: 'average rating' },
              { value: <CountUp to={0} />, label: 'ads, ever' },
            ]}
          />
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 2 · Tiles ------------------------------------------------------------------------ */

/**
 * Numbers as cards, two by two (5 of 47): room for a source line under
 * each. StatCard; the first one in the primary colour.
 */
export const Tiles: Story = {
  name: '2 · Number tiles',
  render: () => (
    <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      {(id) => (
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <SectionHead title={<span id={id}>What changes in a month</span>} description="Measured across 2,000 teams who moved their bookmarks to Daybook in 2026." />
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard surface="primary" value={<CountUp to={41} prefix="+" suffix="%" />} label="more saved links read" source="Reading time, first 30 days" />
            <StatCard surface="tonal" hue="success" value={<CountUp to={9} suffix=" s" />} label="to find any page by a word in it" source="Median search, December 2026" />
            <StatCard surface="tonal" hue="info" value={<CountUp to={32} prefix="−" suffix="%" />} label="duplicate links" source="After the first clean-up" />
            <StatCard surface="tonal" hue="secondary" value={<CountUp to={9} suffix=" in 10" />} label="teams still on Daybook a year later" source="Renewals, 2025" />
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Numbers beside a photo ------------------------------------------------------------ */

/**
 * A photo, a paragraph and a few numbers under it (Muzli about): the
 * numbers support the story rather than lead it. Photo + text + a small dl.
 */
export const SplitPhoto: Story = {
  name: '3 · Numbers beside a photo',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img src="asset-examples/photos/office-05.webp" alt="" className={cn('aspect-[4/3] w-full object-cover', rounded)} />
          <div className="flex flex-col gap-8">
            <SectionHead title={<span id={id}>Small on purpose</span>} description="We grow by word of mouth and keep the team small, so the people who build Daybook still answer its email." />
            <dl className="m-0 grid grid-cols-3 gap-6 border-t border-solid border-x-0 border-b-0 border-[var(--color-border-border-subtle)] pt-8">
              {[
                { v: '10', l: 'people' },
                { v: '4', l: 'cities' },
                { v: '1 h', l: 'to answer support' },
              ].map((s) => (
                <div key={s.l} className="flex flex-col gap-1">
                  <dt className="order-last font-body text-body-s text-[var(--color-text-text-subtle)]">{s.l}</dt>
                  <dd className="m-0 font-heading text-heading-xl tabular-nums text-[var(--color-text-text)]">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · One huge number ------------------------------------------------------------------------ */

/**
 * One number that carries the page (5 of 47), set as large as the display
 * scale allows, and the sentence that explains it.
 */
export const OneNumber: Story = {
  name: '4 · One huge number',
  render: () => (
    <Block fit>
      {(id) => (
        <div className="grid items-end gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <p className="m-0 font-heading text-[clamp(7rem,min(24vw,34svh),22rem)] leading-[0.85] font-semibold tracking-[-0.04em] tabular-nums text-[var(--color-text-text)]">
            <CountUp to={48} suffix="M" />
          </p>
          <div className="flex flex-col gap-4 lg:pb-6">
            <h2 id={id} className="m-0 font-heading text-heading-l text-balance text-[var(--color-text-text)]">
              Pages kept whole, so a link never goes dead on you
            </h2>
            <p className="m-0 font-body text-body-l text-[var(--color-text-text-subtle)]">Every page is saved as it was the day you kept it: text, pictures and all. One in five of them is already gone from the web.</p>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Bars and charts ---------------------------------------------------------------------------- */

const WEEKS = [180, 196, 214, 205, 231, 248, 262, 255, 281, 297, 310, 324, 318, 341, 356, 372, 368, 395, 410, 432, 447, 469, 488, 512, 602, 587];

/**
 * Numbers with a shape (5 of 47): a comparison and a trend, each one
 * picture with the whole story in its name. CompareBars + TrendChart +
 * GrowBars in cards.
 */
export const Charts: Story = {
  name: '5 · Bars and charts',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Faster than the folder you have now</span>} description="Time to find a page saved last year, from 40 readers in a test in November 2026." />
          <div className="grid gap-4 lg:grid-cols-2">
            <LandingCard surface="outlined" className="gap-6 p-6 lg:p-8">
              <h3 className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">Time to find a page</h3>
              <CompareBars
                items={[
                  { label: 'Scrolling through browser bookmarks', amount: 94, value: '94 s' },
                  { label: 'Searching browser history', amount: 51, value: '51 s' },
                  { label: 'Daybook search', amount: 9, value: '9 s', highlight: true },
                ]}
              />
            </LandingCard>
            <div className="grid gap-4">
              <LandingCard surface="tonal" hue="secondary" className="gap-6 p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="m-0 font-heading text-heading-xs">Links saved per week</h3>
                  <p className="m-0 font-heading text-heading-l tabular-nums">587</p>
                </div>
                <TrendChart values={WEEKS} periods={WEEKS.map((_, i) => `Week ${i + 1}`)} label="Links saved per week over 26 weeks: from 180 to 587, with a peak of 602 in week 25." caption="180 → 587 in 26 weeks" />
              </LandingCard>
              <LandingCard surface="tonal" hue="success" className="gap-4 p-6">
                <h3 className="m-0 font-heading text-heading-xs">Read within a week of saving</h3>
                <GrowBars values={[22, 26, 31, 35, 38, 44, 49, 53]} label="Share of links read within a week, eight months: 22% to 53%" caption="22% → 53% in 8 months" />
              </LandingCard>
            </div>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};
