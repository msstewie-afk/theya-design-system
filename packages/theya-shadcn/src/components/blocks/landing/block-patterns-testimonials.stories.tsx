import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ArrowRight } from 'iconoir-react';
import { useId, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Avatar } from '../../ui/avatar';
import { AvatarGroup } from '../../ui/avatar-group';
import { Button } from '../../ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../../ui/carousel';
import { Rating } from '../../ui/rating';
import { DEMO_LOGOS, DemoLogos } from './demo-data';
import { SectionHead } from './feature-shared';
import { LandingCard, StoryCard } from './landing-cards';
import { TestimonialCase } from './landing-sections';
import { LogoStrip } from './logo-strip';

/**
 * Testimonial blocks: the familiar SaaS schemes from a review of Muzli's
 * testimonial pages (24 shots, 13.12) and Awwwards Elements 2026. Catalogue:
 * project doc claude/landing-block-schemes.md. Each story is one section
 * built from Theya blocks; where a scheme needed markup of its own, the story
 * says so. People, companies and words are invented. Switch the theme in the
 * toolbar: every scheme should hold in each one.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Testimonials',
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

/* Shared pieces ----------------------------------------------------------- */

const portrait = (n: number) => `asset-examples/photos/portrait-${String(n).padStart(2, '0')}.webp`;
/**
 * Square face crops of the portraits for Avatar (Maria 13.12: the whole
 * face in the circle, never a cut-off crown). A portrait in Avatar is
 * centre-cropped, and these faces sit high and small in the frame.
 */
const avatar = (n: number) => `asset-examples/photos/avatar-${String(n).padStart(2, '0')}.webp`;

interface Review {
  quote: string;
  name: string;
  role: string;
  photo: number;
  stars?: number;
}

const REVIEWS: Review[] = [
  { quote: 'I stopped losing the article I meant to cite. Every link I save lands in the right folder before I even think about it.', name: 'Lena Ortiz', role: 'Research lead, Lumen', photo: 1, stars: 5 },
  { quote: 'Search by a word I half remember, and there it is.', name: 'Marcus Webb', role: 'Editor, Kestrel', photo: 4, stars: 5 },
  { quote: 'Our team keeps one reading list now instead of six. Onboarding a new writer takes an afternoon, not a week of forwarded links.', name: 'Priya Natarajan', role: 'Head of content, Orbitly', photo: 6, stars: 5 },
  { quote: 'The browser import moved eight years of bookmarks in a minute. Nothing got lost.', name: 'Tom Eriksen', role: 'Product designer, Quartz', photo: 9, stars: 5 },
  { quote: 'Folders that sort themselves sounded like a gimmick. It is the reason I open the app every morning.', name: 'Aiko Tanaka', role: 'Founder, Bloom', photo: 2, stars: 5 },
  { quote: 'Quiet, fast, and it never asks me to tidy up.', name: 'Daniel Moreau', role: 'Writer', photo: 3, stars: 4 },
  { quote: 'We share folders with clients instead of sending a list of links in an email. They actually read them now.', name: 'Sofia Lind', role: 'Strategist, Greenhouse', photo: 5, stars: 5 },
  { quote: 'Exactly what I wanted from bookmarks for years.', name: 'Omar Haddad', role: 'Engineer, Loop & Co', photo: 7, stars: 5 },
  { quote: 'I keep sources for a book here. Three hundred links, and I can still find the one about winter wheat in two seconds.', name: 'Clara Novak', role: 'Author', photo: 8, stars: 5 },
];

const stars = (value: number) => <Rating readOnly value={value} size="sm" formatLabel={(v, m) => `Rated ${v} out of ${m}`} />;

/**
 * A review card: stars, the words, who said them. QuoteCard has no place
 * for stars (a rating inside the blockquote would be read as part of the
 * quote), so the card is composed here from LandingCard: gap.
 */
function ReviewCard({ review, className }: { review: Review; className?: string }) {
  return (
    <LandingCard className={cn('flex flex-col gap-5 p-6', className)}>
      {review.stars ? stars(review.stars) : null}
      <figure className="m-0 flex flex-1 flex-col justify-between gap-6">
        <blockquote className="m-0 text-pretty font-body text-body-l text-[var(--color-text-text)]">{review.quote}</blockquote>
        <figcaption className="flex items-center gap-3">
          <Avatar src={avatar(review.photo)} alt="" size="md" />
          <span className="flex flex-col">
            <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{review.name}</span>
            <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">{review.role}</span>
          </span>
        </figcaption>
      </figure>
    </LandingCard>
  );
}

/** A display-scale section with its heading as the label. */
function Block({ children, className, label, fit }: { children: (titleId: string) => ReactNode; className?: string; label?: string; fit?: boolean }) {
  const id = useId();
  return (
    <section data-scale="display" data-fit={fit ? 'screen' : undefined} aria-labelledby={label ? undefined : `${id}-title`} aria-label={label} className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}

/* 1 · Wall of cards -------------------------------------------------------- */

/**
 * The most common scheme (6 of 24): a centred heading and a masonry wall of
 * short and long quotes in three columns, one on a phone. CSS columns keep
 * the cards their own height; the reading order runs down each column.
 */
export const Wall: Story = {
  name: '1 · Wall of cards',
  render: () => (
    <Block>
      {(id) => (
        <>
          <SectionHead align="center" eyebrow="Reviews" title={<span id={id}>Loved by people who read for a living</span>} description="Writers, researchers and whole editorial teams keep their reading in one place." />
          <div className="mt-12 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
            {REVIEWS.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Button appearance="outlined" rightIcon={<ArrowRight />}>
              Read all 1,200 reviews
            </Button>
          </div>
        </>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 2 · One quote, logos under ---------------------------------------------- */

/**
 * One large quote in the middle, the person under it, the customers' logos
 * below (4 of 24). The quote is the heading's neighbour, not the heading: an
 * eyebrow-sized h2 names the section for screen readers and the outline.
 */
export const OneQuote: Story = {
  name: '2 · One quote, logos under',
  render: () => (
    <Block fit>
      {(id) => (
        <div className="flex flex-col items-center text-center">
          <h2 id={id} className="m-0 font-body text-body-s font-semibold uppercase tracking-[0.08em] text-[var(--color-text-text-subtle)]">
            What customers say
          </h2>
          <div className="mt-8">{stars(5)}</div>
          <figure className="m-0 mt-6 flex max-w-[52rem] flex-col items-center gap-8">
            <blockquote className="m-0 text-balance font-heading text-heading-2xl text-[var(--color-text-text)]">
              <span aria-hidden>“</span>
              Eight years of research moved in a minute. Now the whole team finds what anyone saved.
              <span aria-hidden>”</span>
            </blockquote>
            <figcaption className="flex items-center gap-3 text-start">
              <Avatar src={avatar(6)} alt="" size="lg" />
              <span className="flex flex-col">
                <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">Priya Natarajan</span>
                <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">Head of content, Orbitly</span>
              </span>
            </figcaption>
          </figure>
          <LogoStrip motion="static" label="Teams that read with Daybook" className="mt-10 w-full">
            <DemoLogos count={6} />
          </LogoStrip>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Three in a row -------------------------------------------------------- */

/** Three cards in a row with stars, one under another on a phone (3 of 24). */
export const ThreeCards: Story = {
  name: '3 · Three cards in a row',
  render: () => (
    <Block>
      {(id) => (
        <>
          <SectionHead title={<span id={id}>What readers tell us</span>} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[REVIEWS[0], REVIEWS[2], REVIEWS[6]].map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
        </>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · Carousel ------------------------------------------------------------- */

/**
 * A row of cards that scrolls, arrows beside the heading (4 of 24). The
 * arrows of Carousel sit over the slides by default; here they are moved into
 * the header row (className "static"), which works but is a story override:
 * a header placement for the arrows would be a Carousel option (gap).
 */
export const CarouselRow: Story = {
  name: '4 · Carousel',
  render: () => (
    <Block>
      {(id) => (
        <Carousel aria-label="Reviews" className="w-full">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHead title={<span id={id}>Stories from the reading room</span>} description="Swipe, or use the arrows." />
            <div className="flex gap-2">
              <CarouselPrevious className="static my-0" />
              <CarouselNext className="static my-0" />
            </div>
          </div>
          <CarouselContent>
            {REVIEWS.map((r, i) => (
              <CarouselItem key={r.name} aria-label={`${i + 1} of ${REVIEWS.length}`} className="md:basis-1/2 lg:basis-1/3">
                <ReviewCard review={r} className="h-full" />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Rating left, quotes right ------------------------------------------- */

/**
 * The score and the faces on one side, a few quotes on the other (1 of 24,
 * and common on pricing pages). The second column of quotes starts lower, so
 * the two columns do not line up into a table.
 */
export const RatingSplit: Story = {
  name: '5 · Rating left, quotes right',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="flex flex-col items-start gap-8 lg:sticky lg:top-24 lg:self-start">
            <SectionHead title={<span id={id}>Rated 4.9 by 1,200 readers</span>} description="From solo writers to editorial teams of forty." />
            <div className="flex flex-wrap items-center gap-3">
              <AvatarGroup size="md">
                {[1, 4, 6, 9, 2].map((n) => (
                  <Avatar key={n} src={avatar(n)} alt="" />
                ))}
              </AvatarGroup>
              {stars(4.9)}
            </div>
            <Button rightIcon={<ArrowRight />}>Start reading free</Button>
          </div>
          {/* The second column starts lower; items-start lets each column keep
              its own height, so its cards are never squeezed by the row. */}
          <div className="grid items-start gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <ReviewCard review={REVIEWS[0]} />
              <ReviewCard review={REVIEWS[3]} />
            </div>
            <div className="flex flex-col gap-6 md:mt-12">
              <ReviewCard review={REVIEWS[4]} />
              <ReviewCard review={REVIEWS[7]} />
            </div>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 6 · Customer stories ------------------------------------------------------ */

/**
 * Case cards with a result as a number (4 of 24): who, the number, one line
 * in their words, a link to the story. StoryCard as it is.
 */
export const Stories: Story = {
  name: '6 · Customer stories',
  render: () => (
    <Block>
      {(id) => (
        <>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead title={<span id={id}>Customer stories</span>} description="How teams changed the way they keep what they read." />
            <Button appearance="outlined" rightIcon={<ArrowRight />}>
              All stories
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StoryCard
              media={<img src="asset-examples/photos/office-05.webp" alt="" />}
              label="Publishing"
              company="Orbitly"
              stat={{ value: '6 → 1', label: 'reading lists for the whole newsroom' }}
              quote="New writers find our sources on day one."
              cite="Priya Natarajan, Head of content"
              href="#orbitly"
            />
            <StoryCard
              media={<img src="asset-examples/photos/office-02.webp" alt="" />}
              label="Research"
              company="Lumen"
              stat={{ value: '40%', label: 'less time looking for a source' }}
              quote="Search by a half-remembered word works."
              cite="Lena Ortiz, Research lead"
              href="#lumen"
            />
            <StoryCard
              media={<img src="asset-examples/photos/office-03.webp" alt="" />}
              label="Agency"
              company="Greenhouse"
              stat={{ value: '3×', label: 'more client folders opened' }}
              quote="Clients read shared folders; they never read link emails."
              cite="Sofia Lind, Strategist"
              href="#greenhouse"
            />
          </div>
        </>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 7 · Portrait and quote --------------------------------------------------- */

/**
 * One person large: the quote, and beside it their photo with two results
 * (4 of 24; video testimonials use the same frame). TestimonialCase as it is.
 */
export const Portrait: Story = {
  name: '7 · Portrait and quote',
  render: () => (
    <Block>
      {(id) => (
        <>
          <SectionHead align="center" title={<span id={id}>Why Lumen switched</span>} />
          <TestimonialCase
            className="mt-12"
            quote="I stopped losing the article I meant to cite. The folders sort themselves, and search finds what I half remember."
            name="Lena Ortiz"
            role="Research lead, Lumen"
            avatar={<Avatar src={avatar(1)} alt="" size="md" />}
            media={<img src={portrait(1)} alt="Lena Ortiz at her desk" className="!object-[50%_15%]" />}
            results={[
              { value: '40%', label: 'less time looking for a source' },
              { value: '12', label: 'researchers on one library' },
            ]}
          />
        </>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 8 · Logo wall with stories ----------------------------------------------- */

const LOGO_STORIES = [
  'One reading list for the whole newsroom.',
  'Sources found in seconds, not minutes.',
  'Eight years of bookmarks moved in a minute.',
  'Client folders instead of link emails.',
  'A shared library for twelve researchers.',
  'New writers onboard in an afternoon.',
];

/**
 * A grid of customers, each with one line and a link (2 of 24). The cells
 * share hairlines (a 1 px gap over the border colour). DEMO_LOGOS was made
 * public for this: DemoLogos renders all logos as one fragment.
 */
export const LogoWall: Story = {
  name: '8 · Logo wall with stories',
  render: () => (
    <Block>
      {(id) => (
        <>
          <SectionHead align="center" title={<span id={id}>Teams that read with Daybook</span>} />
          <ul className="m-0 mt-12 grid list-none gap-px overflow-hidden rounded-[var(--size-border-radius-border-radius-3xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-border-border-subtle)] p-0 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_LOGOS.slice(0, 6).map(({ name, icon: Icon, style }, i) => (
              <li key={name} className="flex flex-col gap-6 bg-[var(--color-bg-surface-bg-surface)] p-8">
                <span className={cn('inline-flex items-center gap-2 text-heading-s text-[var(--color-text-text)]', style)}>
                  <Icon aria-hidden className="size-7 shrink-0" />
                  {name}
                </span>
                <p className="m-0 flex-1 font-body text-body-l text-[var(--color-text-text)]">{LOGO_STORIES[i]}</p>
                <a href={`#story-${i}`} className="inline-flex items-center gap-1 font-body text-body-m font-semibold text-[var(--color-text-text-link)] no-underline hover:underline">
                  Read {name}’s story
                  <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </Block>
  ),
  play: oneSection,
};
