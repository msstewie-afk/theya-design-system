import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ArrowRight, ArrowUpRight } from 'iconoir-react';
import { Avatar, AvatarImage } from '../../ui/avatar';
import { Button } from '../../ui/button';
import { LayoutGrid, LayoutGridItem } from '../../ui/layout-grid';
import { SiteFooter } from '../navigation/site-footer';
import { Hero } from './hero';
import { LandingCard, type LandingCardHue } from './landing-cards';
import { StickyStack } from './landing-scroll';
import { CtaBand, FaqSection, TestimonialCase } from './landing-sections';
import { StatsRow } from './landing-stats';
import { MediaStage } from './media-stage';
import { HorizontalScroll, ScrollHighlight } from './scroll-effects';
import { TeamGrid } from './team-grid';
import { Wordmark } from './wordmark';
import { demoFilm } from './demo-data';

/**
 * The two whole pages of the Awwwards 2026 atlas (ld-02; project doc
 * landing-trends-2026-11-15): the restrained mode (an app, calm, one family,
 * 10–16 screens) and the presentational one (a brand, one deep fill, a
 * display face, a film). Both are Theya blocks put together, nothing
 * written for the page alone. They show how far the same blocks stretch,
 * not a template to copy (Maria 24.11: Theya gives bricks and rules, the
 * designer composes). Brands are invented: Daybook continues first screen
 * 03, Halden first screen 02.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Full pages',
  parameters: {
    layout: 'fullscreen',
    docs: { source: { type: 'code' } },
  },
};
export default meta;
type Story = StoryObj;

const landmarks: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  await expect(canvas.getByRole('main')).toBeInTheDocument();
  await expect(canvas.getByRole('contentinfo')).toBeInTheDocument();
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
};

/* ------------------------------------------------------------------------ */
/* Restrained: Daybook, a notes app                                         */
/* ------------------------------------------------------------------------ */

const TILES = [
  // One frame colour for all four, the primary's subtle tint (Maria 24.12: no green, yellow and grey).
  { bg: 'bg-[var(--color-bg-primary-bg-primary-subtle)]', img: 'asset-examples/silk/1-square.webp', offset: '' },
  { bg: 'bg-[var(--color-bg-primary-bg-primary-subtle)]', img: 'asset-examples/silk/4-square.webp', offset: 'sm:translate-y-[50%]' },
  { bg: 'bg-[var(--color-bg-primary-bg-primary-subtle)]', img: 'asset-examples/silk/5-square.webp', offset: '' },
  { bg: 'bg-[var(--color-bg-primary-bg-primary-subtle)]', img: 'asset-examples/silk/2-square.webp', offset: 'sm:translate-y-[50%]' },
];

const DAYS: { title: string; text: string; hue: LandingCardHue; img: string }[] = [
  { title: 'Every page knows its day', text: 'Write, and the page files itself under today. Find last Tuesday by scrolling, not by searching.', hue: 'primary', img: 'asset-examples/silk/3-square.webp' },
  { title: 'Sketch where you write', text: 'Draw over a note with your finger or a pencil; the drawing stays part of the page.', hue: 'secondary', img: 'asset-examples/silk/6-square.webp' },
  { title: 'Quiet by default', text: 'No streaks, no badges, no reminders unless you ask for one.', hue: 'neutral', img: 'asset-examples/backgrounds/peach-pink-glow.webp' },
];

/**
 * Restrained (the atlas's "Noho" mode): one family in two weights, a warm
 * plain page, the phrase and a stepped mosaic on the first screen, then one
 * statement read while scrolling, three cards that stack, numbers, one
 * customer, questions and a closing line. Motion is scroll-led and quiet;
 * with reduced motion the page reads the same, still.
 */
export const Restrained: Story = {
  name: 'Restrained · Daybook',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-text-text)]">
      <a href="#daybook-main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-10">
        Skip to content
      </a>
      <header className="flex items-center justify-between px-[var(--display-gutter)] py-5">
        <span className="font-landing text-[22px] font-semibold tracking-[-0.04em]">daybook</span>
        <nav aria-label="Main" className="flex items-center gap-6">
          <a href="#daybook-how" className="font-body text-body-m text-[var(--color-text-text)] no-underline hover:underline max-sm:hidden">
            How it works
          </a>
          <a href="#daybook-faq" className="font-body text-body-m text-[var(--color-text-text)] no-underline hover:underline max-sm:hidden">
            Questions
          </a>
          <Button size="sm" appearance="outlined" tone="neutral">
            Get the app
          </Button>
        </nav>
      </header>

      <main id="daybook-main" tabIndex={-1} className="outline-none">
        {/* First screen: the phrase on the columns, the mosaic beside it. */}
        <LayoutGrid asChild className="gap-y-10 pb-16 pt-8 lg:pt-16">
          <section aria-labelledby="daybook-title">
            <LayoutGridItem lg={{ from: 1, to: 5 }} className="flex flex-col justify-center gap-8">
              {/* The heading tokens, so a theme sets its own case and size (iris capitals); the column has room for 3xl (Maria 24.12). */}
              <h1 id="daybook-title" className="m-0 max-w-[12ch] font-landing text-heading-2xl font-semibold lg:text-heading-3xl">
                Notes that keep the shape of your day
              </h1>
              <p className="m-0 max-w-[34ch] font-body text-body-l text-[var(--color-text-text-subtle)]">
                Write, sketch and file in one place. Daybook sorts your pages by the day they belong to.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="xl">Download for iPhone</Button>
                <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">Free · iOS 18+</span>
              </div>
            </LayoutGridItem>
            <LayoutGridItem asChild lg={{ from: 7, to: 12 }}>
              <ul aria-label="Daybook, pictures of the app" className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:pb-[25%]">
                {TILES.map((t, i) => (
                  <li key={i} className={`${t.bg} ${t.offset} aspect-square p-[12%]`}>
                    <img src={t.img} alt="" className="size-full object-cover" />
                  </li>
                ))}
              </ul>
            </LayoutGridItem>
          </section>
        </LayoutGrid>

        <section aria-label="Why Daybook" data-scale="display" className="section-display">
          <div className="container-display">
            <ScrollHighlight className="m-0 max-w-[24ch] font-landing text-heading-2xl font-semibold">
              Most notes apps ask where a page goes. Daybook only asks what happened today, and keeps the rest in order for you.
            </ScrollHighlight>
          </div>
        </section>

        <section id="daybook-how" aria-label="How it works" data-scale="display" className="section-display !pt-0">
          <div className="container-display">
            <StickyStack>
              {DAYS.map((d, i) => (
                <LandingCard key={d.title} surface="tonal" hue={d.hue} className="grid min-h-[24rem] items-center gap-8 p-6 lg:grid-cols-2 lg:p-12">
                  <div className="flex flex-col gap-4">
                    <p className="m-0 font-body text-body-s font-medium tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                    <h2 className="m-0 font-landing text-heading-xl font-semibold">{d.title}</h2>
                    <p className="m-0 font-body text-body-l">{d.text}</p>
                  </div>
                  <img src={d.img} alt="" className="aspect-square w-full max-w-[22rem] justify-self-center object-cover" />
                </LandingCard>
              ))}
            </StickyStack>
          </div>
        </section>

        <section aria-label="In numbers" data-scale="display" className="section-display !pt-0">
          <div className="container-display">
            <StatsRow
              items={[
                { value: '1.2M', label: 'pages written this year' },
                { value: '4.9', label: 'average rating on the App Store' },
                { value: '0', label: 'notifications you did not ask for' },
              ]}
            />
          </div>
        </section>

        <section aria-label="Customer story" data-scale="display" className="section-display !pt-0">
          <div className="container-display">
            <TestimonialCase
              surface="tonal"
              hue="neutral"
              quote="I stopped making folders. I write, and a month later the page is exactly where I remember it."
              name="Ana Ruiz"
              role="Teacher, writes every evening"
              avatar={
                <Avatar>
                  <AvatarImage src="asset-examples/photos/team-10-face.webp" alt="" />
                </Avatar>
              }
            />
          </div>
        </section>

        <FaqSection
          id="daybook-faq"
          title="Questions"
          items={[
            { question: 'Is there an Android version?', answer: 'Not yet. Daybook is on iPhone and iPad; Android is planned for next year.' },
            { question: 'Where are my pages kept?', answer: 'On your device and in your own iCloud. We never see them.' },
            { question: 'Can I move my notes in?', answer: 'Yes, from Apple Notes, plain text and Markdown files.' },
          ]}
        />

        <CtaBand title="Start with today" actions={<Button size="2xl">Download for iPhone</Button>} note="Free. No account needed." />
      </main>

      <SiteFooter
        appName="Daybook"
        logo={<span className="font-landing text-[18px] font-semibold tracking-[-0.04em]">daybook</span>}
        tagline="Notes that keep the shape of your day."
        columns={[
          { title: 'App', links: [{ label: 'How it works', href: '#daybook-how' }, { label: 'Questions', href: '#daybook-faq' }] },
          { title: 'Company', links: [{ label: 'About', href: '#about' }, { label: 'Contact', href: 'mailto:hello@daybook.example' }] },
        ]}
        legal={[
          { label: 'Privacy', href: '#privacy' },
          { label: 'Terms', href: '#terms' },
        ]}
        year={2026}
        contentClassName="container-display"
      />
    </div>
  ),
  play: landmarks,
};

/* ------------------------------------------------------------------------ */
/* Presentational: Halden, a lamp workshop                                  */
/* ------------------------------------------------------------------------ */

const LAMPS = [
  { name: 'Halden 01', note: 'Paper shade, oak base', img: 'asset-examples/backgrounds/orange-paper-waves.webp' },
  { name: 'Halden 02', note: 'Linen drum, brass stem', img: 'asset-examples/backgrounds/cream-silk-ribbons.webp' },
  { name: 'Halden 03', note: 'Glass globe, wall arm', img: 'asset-examples/backgrounds/olive-blur.webp' },
  { name: 'Halden 04', note: 'Pleated shade, floor', img: 'asset-examples/backgrounds/silk-waves-amber.webp' },
];

/**
 * Presentational (the atlas's brand mode): the whole page on one deep fill
 * (the dark theme in both site themes), a statement over a scene, a film with
 * its Pause, a manifesto in display caps, products passing sideways, a
 * collection on the column grid with the photo to the screen edge, the
 * people, and the name across the full width to close. Every movement
 * stops with reduced motion or Pause.
 */
export const Presentational: Story = {
  name: 'Presentational · Halden',
  render: (_args, { globals }) => (
    <div data-theme="dark" className="bg-[var(--color-bg-surface-bg-surface-sunken)] text-[var(--color-text-text)] [color-scheme:dark]">
      <a href="#halden-main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-10">
        Skip to content
      </a>
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[var(--display-gutter)] py-5">
        {/* A soft dark band behind the bar, so its links read over a bright picture. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-bg-surface-bg-surface-sunken)_88%,transparent),transparent)]" />
        <span className="caption-mono">Halden</span>
        <nav aria-label="Main">
          <ul className="m-0 flex list-none gap-6 p-0">
            {['Lamps', 'Workshop', 'Repairs'].map((l, i) => (
              <li key={l} className={i < 2 ? 'max-sm:hidden' : undefined}>
                <a href={`#halden-${l.toLowerCase()}`} className="caption-mono text-[var(--color-text-text)] no-underline hover:underline">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="halden-main" tabIndex={-1} className="outline-none">
        <Hero
          layout="statement"
          eyebrow="Field notes, winter"
          title="Light that stays when the days get short"
          description="Lamps made in one workshop, from the shade to the switch, and repaired there for as long as you keep them."
          media={<img src="asset-examples/backgrounds/peach-pink-glow.webp" alt="" />}
          actions={
            <Button asChild size="xl" rightIcon={<ArrowRight />}>
              <a href="#halden-lamps">See the lamps</a>
            </Button>
          }
        />

        <section aria-label="The workshop" id="halden-workshop">
          <MediaStage
            video={demoFilm(globals.brand)}
            caption="Every shade is cut, pleated and glued at one table."
          />
        </section>

        <section aria-label="What we believe" data-scale="display" className="section-display">
          <div className="container-display-wide">
            <p className="m-0 font-display text-display-xl uppercase leading-[0.9] tracking-[-0.02em] text-[var(--color-text-text)] [text-wrap:balance]">
              Fewer lamps. <span className="text-[var(--color-text-text-subtle)]">Made slowly.</span> Mended for life.
            </p>
          </div>
        </section>

        <HorizontalScroll id="halden-lamps" aria-label="Lamps" header={<h2 className="m-0 font-landing text-heading-2xl">The lamps</h2>}>
          {LAMPS.map((l) => (
            <LandingCard key={l.name} surface="outlined" className="h-[28rem] w-[min(22rem,80vw)] justify-between gap-4 overflow-hidden p-0">
              <img src={l.img} alt="" className="h-[70%] w-full object-cover" />
              <div className="flex flex-col gap-1 px-5 pb-5">
                <h3 className="m-0 font-landing text-heading-s">{l.name}</h3>
                <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">{l.note}</p>
              </div>
            </LandingCard>
          ))}
        </HorizontalScroll>

        <LayoutGrid asChild gap="none" className="py-16">
          <section id="halden-repairs" aria-labelledby="halden-repairs-title">
            <LayoutGridItem lg={{ from: 1, to: 7 }} bleed="both" bleedLg="start">
              <img src="asset-examples/backgrounds/graphite-lines.webp" alt="" className="block aspect-[4/3] size-full object-cover" />
            </LayoutGridItem>
            <LayoutGridItem lg={{ from: 8, to: 12 }} className="flex flex-col justify-center gap-6 p-8 lg:ps-12">
              <h2 id="halden-repairs-title" className="m-0 font-landing text-heading-2xl heading-long">
                Repairs, for as long as you keep it
              </h2>
              <p className="m-0 font-body text-body-l text-[var(--color-text-text-subtle)]">
                Send any Halden lamp back and we replace the shade, the cord or the switch. No receipt needed.
              </p>
              <Button asChild size="xl" appearance="outlined" tone="neutral" rightIcon={<ArrowUpRight />} className="self-start">
                <a href="#repair">Book a repair</a>
              </Button>
            </LayoutGridItem>
          </section>
        </LayoutGrid>

        <TeamGrid
          eyebrow="The workshop"
          title="Four of us, one table"
          members={[
            { id: 'm', name: 'Mira Holm', role: 'Shades', photo: 'asset-examples/photos/team-05.webp' },
            { id: 'j', name: 'Jon Eik', role: 'Wiring and repairs', photo: 'asset-examples/photos/team-06.webp' },
            { id: 's', name: 'Sara Lind', role: 'Bases and turning', photo: 'asset-examples/photos/team-09.webp' },
            { id: 'k', name: 'Kai Berg', role: 'Orders', photo: 'asset-examples/photos/team-08.webp' },
          ]}
        />
      </main>

      <footer className="flex flex-col gap-8 px-[var(--display-gutter)] pb-[var(--display-gutter)] pt-16">
        <div className="flex flex-wrap justify-between gap-6 font-body text-body-s text-[var(--color-text-text-subtle)]">
          <span>Halden workshop · Bergen</span>
          <a href="mailto:hello@halden.example" className="text-[var(--color-text-text)]">
            hello@halden.example
          </a>
        </div>
        <Wordmark className="text-[var(--color-text-text)]" aria-hidden>
          Halden
        </Wordmark>
      </footer>
    </div>
  ),
  play: landmarks,
};
