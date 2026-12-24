import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ArrowRight, ArrowUpRight, MapPin, Search } from 'iconoir-react';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Avatar } from '../../ui/avatar';
import { AvatarGroup } from '../../ui/avatar-group';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { LayoutGrid, LayoutGridItem } from '../../ui/layout-grid';
import { Rating } from '../../ui/rating';
import { DatePicker, dateFieldTriggerClassName } from '../../ui/date-picker';
import { MapView } from '../../ui/map-view';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { MegaMenu } from '../navigation/mega-menu';
import { AmbientBlobs } from './ambient-blobs';
import { BookmarksPreview, DEMO_LANDING_MENU, DemoLogos, DemoProductLogo, demoFilm, hasThemeFilms } from './demo-data';
import { DeviceFrame } from './device-frame';
import { Hero, HeroAccent } from './hero';
import { ImageGround, type ImageGroundStep } from './image-ground';
import { FeatureCard, LandingCard, MediaCard, StatCard } from './landing-cards';
import { StatsRow } from './landing-stats';
import { LogoStrip } from './logo-strip';
import { MediaStage } from './media-stage';
import { CollageItem, ProductCollage } from './product-collage';
import { SiteHeader } from './site-header';
import { StoreButtons } from './store-buttons';

/**
 * Eight hero patterns, from a review of 60 hero sections on muz.li
 * (Maria, 11.12): the schemes that keep coming back once the custom art is
 * taken away. Each story builds one scheme from Theya blocks only, so the
 * gaps show: where a pattern needed markup of its own, the story says so.
 * Brands and copy are invented. Switch the theme in the toolbar: every
 * pattern should hold in each one.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Hero patterns',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const hasOneH1: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  await expect(canvas.getByRole('banner')).toBeInTheDocument();
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

/* Shared pieces ----------------------------------------------------------- */

/** The bar every pattern shares: logo, menu, "Log in" and the main action. */
function Header({ sticky = true, width, className }: { sticky?: boolean; width?: 'default' | 'wide'; className?: string }) {
  return (
    <SiteHeader
      className={className}
      sticky={sticky}
      width={width}
      skipToId="main"
      logo={<DemoProductLogo />}
      nav={<MegaMenu items={DEMO_LANDING_MENU} layout="bar" />}
      mobileNav={<MegaMenu items={DEMO_LANDING_MENU} layout="drawer" drawerTrigger="icon" />}
      actions={
        <>
          <Button appearance="ghost" tone="neutral" className="max-sm:hidden">
            Log in
          </Button>
          {/* Under 360 px the logo, this button and the menu button don't fit
              (345 px with the gutters): the action waits in the menu there. */}
          <Button className="max-[359px]:hidden">Get started</Button>
        </>
      }
    />
  );
}

/** "New" pill above a title: a link to the news it announces. */
function NewsPill({ children, href = '#news' }: { children: ReactNode; href?: string }) {
  return (
    // data-surface="card": a white pill with the theme's ink, also on a gradient canvas.
    // radius-4xl: a pill where the theme is round, 5 px in iris, square in ash.
    <a
      href={href}
      data-surface="card"
      className="inline-flex items-center gap-2 rounded-[var(--size-border-radius-border-radius-4xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] py-1 pe-3 ps-1 font-body text-body-s font-medium text-[var(--color-text-text)] no-underline hover:border-[var(--color-border-border)]"
    >
      {/* Concentric: the pill's radius less its 4 px inset, so the inner
          corner is always the smaller one (square in ash, 1 px in iris). */}
      <Badge tone="primary" appearance="filled" className="rounded-[max(0px,calc(var(--size-border-radius-border-radius-4xl)-4px))]">
        New
      </Badge>
      {children}
      <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
    </a>
  );
}

// Square face crops for Avatar: the whole face in the circle (Maria 13.12).
const PORTRAITS = ['01', '04', '06', '09'].map((n) => `asset-examples/photos/avatar-${n}.webp`);

/** Social proof under the actions: faces, stars, one line. */
function Proof({ align = 'center' }: { align?: 'center' | 'start' }) {
  return (
    <div data-slot="hero-proof" className={align === 'center' ? 'flex flex-wrap items-center justify-center gap-3' : 'flex flex-wrap items-center gap-3'}>
      <AvatarGroup size="sm">
        {PORTRAITS.map((src) => (
          <Avatar key={src} src={src} alt="" />
        ))}
      </AvatarGroup>
      <Rating readOnly value={4.8} size="sm" formatLabel={(v, m) => `Rated ${v} out of ${m}`} />
      <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">4.8 from 2,000 teams</span>
    </div>
  );
}

const primaryActions = (
  <>
    <Button size="2xl" rightIcon={<ArrowRight />}>
      Get started free
    </Button>
    <Button size="2xl" appearance="outlined">
      See how it works
    </Button>
  </>
);

function Page({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ?? 'bg-[var(--color-bg-surface-bg-surface)]'}>{children}</div>;
}

/* 1 · Centered, product below ------------------------------------------- */

/**
 * Themes with a gradient (profile field `gradient`, PROFILES.md "Gradient
 * canvas"). A product knows its theme and sets data-canvas itself; the story
 * reads the toolbar's theme so one story shows both grounds.
 */
const GRADIENT_THEMES = new Set(['dusk', 'lagoon', 'ochre', 'ember']);

/**
 * The most common scheme (11 of 60): a pill with news, a two-line title, one
 * sentence, two actions, proof, and the product right under it in a browser
 * frame, then the logo band. The product is live Theya components.
 *
 * Ground: in a gradient theme (dusk, lagoon, ochre, ember) the header and
 * the hero lie on the theme's gradient with its light patches
 * (data-canvas="gradient" + data-canvas-blooms); text and buttons on it turn
 * to the gradient's ink, the browser frame keeps the theme's own colors. In
 * other themes, the page surface with AmbientBlobs.
 *
 * Hero's `proof` slot (added for these patterns) holds the faces and stars:
 * `note` is a paragraph and cannot hold a group.
 */
export const CenteredProduct: Story = {
  name: '1 · Centered, product below',
  render: (_args, { globals }) => {
    const gradient = GRADIENT_THEMES.has(String(globals.brand ?? ''));
    return (
      <Page>
        <div data-canvas={gradient ? 'gradient' : undefined} data-canvas-blooms={gradient ? '' : undefined}>
          {/* On the gradient the header stays put: once scrolled, a sticky
              bar takes the page surface, and the canvas's white ink would
              sit on it. */}
          <Header sticky={!gradient} />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero
              className="pt-12 lg:pt-16"
              backdrop={gradient ? undefined : <AmbientBlobs tone="primary" />}
              eyebrow={<NewsPill>Import from any browser</NewsPill>}
              title={
                <>
                  Save what you read,
                  <HeroAccent variant="serif" line>
                    find it again
                  </HeroAccent>
                </>
              }
              description="Sort pages into folders as you save them, and find any of them again by a word you remember."
              actions={primaryActions}
              proof={<Proof />}
              media={
                <DeviceFrame type="browser" url="daybook.app/reading" className="mx-auto max-w-[60rem]">
                  <BookmarksPreview floating={false} />
                </DeviceFrame>
              }
            />
          </main>
        </div>
        <LogoStrip label="Readers at more than 2,000 teams keep their links here">
          <DemoLogos />
        </LogoStrip>
      </Page>
    );
  },
  play: hasOneH1,
};

/**
 * An eyebrow in two light colors from the ground under it (Maria 12.12):
 * the theme's gradient, kept light enough that both ends hold 4.5:1 there.
 * Forced colors: plain system text (a clipped background would vanish).
 */
function GradientEyebrow({ from, to, children }: { from: string; to: string; children: ReactNode }) {
  return (
    <p
      className="m-0 inline-block bg-clip-text font-body text-body-s font-semibold uppercase tracking-[0.08em] text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]"
      style={{ backgroundImage: `linear-gradient(90deg, ${from}, ${to})` }}
    >
      {children}
    </p>
  );
}

/* 2 · Centered over a ground --------------------------------------------- */

/**
 * The same silk in each theme's colors (Maria 12.12), for
 * every theme: versions Maria made in ChatGPT, under a neutral scrim at 60%.
 * (The recolors from scripts/recolor-silk.py stay in the folder.)
 * `pool`: how dark the pool behind the text is (the sunken surface's share at
 * its centre). Set per theme at the lowest value where, over the brightest 2%
 * of the ground behind them, the title keeps 3:1 and the lead 4.5:1
 * (measured 12.12; raise it if a ground changes). `spread`: the pool's
 * width and height, centred a little lower (60%) to take in the buttons;
 * wider in the base theme, dusk and lagoon, where a bright
 * wave ran past the buttons (Maria 12.12) — there the pool is also strong
 * enough that the brightest wave around the filled button is at most half
 * the button's luminance, so the button reads first.
 */
type Ground = { file: string; tint: 'deep' | 'scrim'; opacity: ImageGroundStep; pool: number; spread?: [string, string]; eyebrow: [string, string] };
const SILK: Record<string, Ground> = {
  '': { file: 'silk-waves-sapphire', tint: 'scrim', opacity: 60, pool: 48, spread: ['70%', '64%'], eyebrow: ['#1db0f9', '#f98927'] },
  lime: { file: 'silk-waves-green', tint: 'scrim', opacity: 60, pool: 68, eyebrow: ['#66c705', '#05c796'] },
  ember: { file: 'silk-waves-ember', tint: 'scrim', opacity: 60, pool: 24, eyebrow: ['#fa8c2c', '#e77efc'] },
  iris: { file: 'silk-waves-violet', tint: 'scrim', opacity: 60, pool: 40, eyebrow: ['#be92fc', '#fb8653'] },
  ash: { file: 'silk-waves-cocoa', tint: 'scrim', opacity: 60, pool: 48, eyebrow: ['#d79a5e', '#fb8756'] },
  dusk: { file: 'silk-waves-slate', tint: 'scrim', opacity: 60, pool: 48, spread: ['70%', '64%'], eyebrow: ['#f8937f', '#9bb1cf'] },
  lagoon: { file: 'silk-waves-teal', tint: 'scrim', opacity: 60, pool: 68, spread: ['70%', '64%'], eyebrow: ['#05c786', '#4cb2fa'] },
  ochre: { file: 'silk-waves-amber', tint: 'scrim', opacity: 60, pool: 4, eyebrow: ['#d39605', '#fa7f42'] },
};
const groundFor = (brand: string) => SILK[brand] ?? SILK[''];

/**
 * The title alone in the middle of a full-width image in the theme's colors
 * (see SILK), darkened by the
 * theme's own deep tint so the type always clears 4.5:1. No product: the
 * picture is the mood. ImageGround is the backdrop; the section switches to
 * the dark theme so text and buttons stay legible in either mode.
 */
export const CenteredOnGround: Story = {
  name: '2 · Centered over a ground',
  render: (_args, { globals }) => (
    <Page>
      <div data-theme="dark" className="relative isolate flex min-h-svh flex-col bg-[var(--color-bg-surface-bg-surface-sunken)] text-[var(--color-text-text)] [color-scheme:dark]">
        <ImageGround src={`asset-examples/backgrounds/${groundFor(String(globals.brand ?? '')).file}.webp`} tint={groundFor(String(globals.brand ?? '')).tint} tintOpacity={groundFor(String(globals.brand ?? '')).opacity} className="-z-10" />
        {/* A soft dark pool behind the text only, so the silk stays bright at
            the edges while the title and the lead clear 3:1 and 4.5:1 over
            the brightest streak behind them. */}
        <div
          aria-hidden
          data-slot="text-pool"
          style={{ '--pool': `${groundFor(String(globals.brand ?? '')).pool}%`, '--pool-w': groundFor(String(globals.brand ?? '')).spread?.[0] ?? '48%', '--pool-h': groundFor(String(globals.brand ?? '')).spread?.[1] ?? '42%', '--pool-y': groundFor(String(globals.brand ?? '')).spread ? '60%' : '54%' } as CSSProperties}
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_var(--pool-w)_var(--pool-h)_at_50%_var(--pool-y),color-mix(in_srgb,var(--color-bg-surface-bg-surface-sunken)_var(--pool),transparent)_0%,color-mix(in_srgb,var(--color-bg-surface-bg-surface-sunken)_calc(var(--pool)*0.67),transparent)_55%,transparent_100%)]"
        />
        <Header sticky={false} />
        <main id="main" tabIndex={-1} className="flex flex-1 outline-none">
          <Hero
            className="flex flex-1 items-center"
            eyebrow={
              <GradientEyebrow from={groundFor(String(globals.brand ?? '')).eyebrow[0]} to={groundFor(String(globals.brand ?? '')).eyebrow[1]}>
                Studio · Since 2014
              </GradientEyebrow>
            }
            titleSize="display"
            title="Quiet software for loud weeks"
            description="We design and build the tools a team opens every morning, and we stay on to look after them."
            actions={
              <>
                <Button size="2xl" rightIcon={<ArrowRight />}>
                  Start a project
                </Button>
                <Button size="2xl" appearance="outlined" tone="neutral">
                  See our work
                </Button>
              </>
            }
          />
        </main>
      </div>
    </Page>
  ),
  play: hasOneH1,
};

/**
 * A card laid on a photo: one surface, no border (the photo is its edge),
 * a soft shadow, text that wraps rather than truncates. data-surface="card"
 * keeps the theme's own colors on a gradient canvas.
 */
function PhotoCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      data-surface="card"
      className={cn(
        'flex items-center gap-3 rounded-[var(--size-border-radius-border-radius-3xl)] bg-[var(--color-bg-surface-bg-surface)] p-4 text-[var(--color-text-text)] shadow-elevation-md',
        className,
      )}
    >
      {children}
    </div>
  );
}

/* 3 · Split: text | visual ------------------------------------------------ */

/**
 * Text on the start side, a picture on the other with two cards laid on it
 * (ProductCollage; one surface each, no border, fully inside the photo), numbers under the actions in Hero's
 * `proof` slot. On a phone the text comes first, then the picture with the
 * cards stacked under it.
 */
export const Split: Story = {
  name: '3 · Split, text and visual',
  render: (_args, { globals }) => {
    const gradient = GRADIENT_THEMES.has(String(globals.brand ?? ''));
    return (
      <Page>
        <div data-canvas={gradient ? 'gradient' : undefined} data-canvas-blooms={gradient ? '' : undefined}>
          <Header sticky={!gradient} />
          <main id="main" tabIndex={-1} data-fit="screen" className="outline-none [--site-header-height:calc(4rem+1px)]">
            <Hero
              layout="split"
              className="pt-12 lg:pt-16"
              eyebrow="For research teams"
              title={
                <>
                  Every source your team <HeroAccent>already read</HeroAccent>
                </>
              }
              description="One shared shelf for papers, links and notes. Tag once, and the whole team finds it."
              actions={primaryActions}
              proof={
                <StatsRow
                  items={[
                    { value: '350+', label: 'teams' },
                    { value: '98%', label: 'stay after a year' },
                    { value: '6 s', label: 'to find a page' },
                  ]}
                />
              }
              media={
                <ProductCollage image={{ src: 'asset-examples/photos/office-04.webp', alt: 'Three friends gathered round a laptop' }} ratio="4 / 5" className="mx-auto w-full max-w-[min(100%,46svh)]">
                  <CollageItem x={6} y={7} width={52} depth={0.4}>
                    <PhotoCard>
                      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-[var(--size-border-radius-border-radius-lg)] bg-[var(--color-bg-primary-bg-primary-subtle)] font-body text-body-m font-semibold text-[var(--color-text-text-link-on-tonal)]">
                        E
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-body text-body-s font-semibold text-[var(--color-text-text)]">The case for slow software</span>
                        <span className="font-body text-body-xs text-[var(--color-text-text-subtle)]">essays.example · saved by Ana</span>
                      </span>
                    </PhotoCard>
                  </CollageItem>
                  <CollageItem x={52} y={74} width={42} depth={0.8} hideNarrow>
                    <PhotoCard className="flex-col items-start gap-1">
                      <span className="font-landing text-heading-l font-semibold tabular-nums text-[var(--color-text-text)]">12k</span>
                      <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">sources saved this week</span>
                    </PhotoCard>
                  </CollageItem>
                </ProductCollage>
              }
            />
          </main>
        </div>
      </Page>
    );
  },
  play: hasOneH1,
};

/* 4 · Full-bleed photo, text at the foot ---------------------------------- */

/**
 * A still life per theme (Maria 12.12, generated in ChatGPT after Pinterest
 * references; the first Pexels set stays in the folder): dark at the top, so the header
 * reads over it, and in the theme's colors. Kept to 2400 px wide.
 * `pool`: a dark pool at the bottom start corner, under the layout's own
 * scrim, set per theme at the lowest value where the title keeps 3:1 and the
 * lead 4.5:1 over the brightest 2% of the photo behind them. `bar`: the
 * dark band behind the header, 70% by default; dusk takes 88, a bright cup
 * sits under its logo.
 */
const PHOTO: Record<string, { file: string; pool: number; bar?: number }> = {
  '': { file: 'still-blue-plates', pool: 0 },
  iris: { file: 'still-plums-dark', pool: 0 },
  lime: { file: 'still-limes-slate', pool: 0 },
  lagoon: { file: 'still-grapes-gray', pool: 0 },
  dusk: { file: 'still-coffee-plums', pool: 0, bar: 88 },
  ash: { file: 'still-coffee-rust', pool: 16 },
  ochre: { file: 'still-oranges-spice', pool: 8 },
  ember: { file: 'still-pomegranates', pool: 0 },
};
const photoFor = (brand: string) => PHOTO[brand] ?? PHOTO[''];

/**
 * A photo edge to edge, the header transparent over it, the phrase at the
 * bottom start corner, the action at the bottom end. Hero's `statement`
 * layout does the scene and its scrim.
 *
 * Gap: the transparent header over the scene is composed by hand (an
 * absolute wrapper in the dark theme); Hero has no header slot.
 */
export const FullBleedPhoto: Story = {
  name: '4 · Full-bleed photo, text at the foot',
  render: (_args, { globals }) => (
    <Page>
      <div className="relative">
        <div data-theme="dark" className="absolute inset-x-0 top-0 z-30 [color-scheme:dark]" style={{ '--bar-shade': `${photoFor(String(globals.brand ?? '')).bar ?? 70}%` } as CSSProperties}>
          {/* A soft dark band behind the bar, so logo and links read over any
              photo's top edge (a pepper, a lime, a pan handle). */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-bg-surface-bg-surface-sunken)_var(--bar-shade,70%),transparent),transparent)]"
          />
          <Header sticky={false} width="wide" />
        </div>
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero
            layout="statement"
            // Bona Nova Bold runs wide: in ash the title steps down a little so it keeps to two lines.
            className={String(globals.brand) === 'ash' ? '[&_[data-slot=hero-title]]:max-w-[18ch] [&_[data-slot=hero-title]]:text-[calc(var(--display-display-xl-size)*0.86)]' : undefined}
            eyebrow="Field kitchen · Lisbon"
            title="Cook with what the market has today"
            description="Six seats, one table, a menu that changes with the morning's stalls."
            actions={
              <Button size="2xl" rightIcon={<ArrowRight />}>
                Book a seat
              </Button>
            }
            media={
              <>
                <img src={`asset-examples/photos/${photoFor(String(globals.brand ?? '')).file}.webp`} alt="" />
                <div
                  aria-hidden
                  data-slot="text-pool"
                  style={{ '--pool': `${photoFor(String(globals.brand ?? '')).pool}%` } as CSSProperties}
                  className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_22%_82%,color-mix(in_srgb,var(--color-bg-surface-bg-surface-sunken)_var(--pool),transparent)_0%,color-mix(in_srgb,var(--color-bg-surface-bg-surface-sunken)_calc(var(--pool)*0.67),transparent)_55%,transparent_100%)]"
                />
              </>
            }
          />
        </main>
      </div>
    </Page>
  ),
  play: hasOneH1,
};

/* 5 · Search first -------------------------------------------------------- */

/**
 * Grounds for pattern 5 (Maria 12.12): the gradient themes use their own
 * canvas gradient; the others get one built the same way — a dark base with
 * soft radial spots in the theme's colors — so white text holds on it.
 */
const SEARCH_GROUND: Record<string, { base: string; spots: [string, string][] }> = {
  '': { base: '#0f1d4a', spots: [['#1f4fd1', '18% 30%'], ['#5b46c9', '78% 18%'], ['#0d77c2', '66% 88%'], ['#b8603e', '94% 62%']] },
  iris: { base: '#1f0f3f', spots: [['#5a2cc0', '16% 28%'], ['#9a35b0', '82% 24%'], ['#33208a', '52% 92%'], ['#c2583e', '92% 70%']] },
  lime: { base: '#171c18', spots: [['#33403a', '20% 30%'], ['#5b8a22', '82% 20%'], ['#294038', '60% 90%'], ['#7fa83a', '94% 64%']] },
  ash: { base: '#1f130b', spots: [['#4e2d1b', '18% 30%'], ['#a85a22', '82% 22%'], ['#3a2416', '58% 90%'], ['#c4752e', '94% 66%']] },
};
function SearchGround({ brand }: { brand: string }) {
  if (GRADIENT_THEMES.has(brand)) {
    // The theme's own canvas: its base color under its spots.
    return <div className="size-full bg-[var(--gradient-canvas-base)] [background-image:var(--gradient-canvas)]" />;
  }
  const g = SEARCH_GROUND[brand] ?? SEARCH_GROUND[''];
  return (
    <div
      className="size-full"
      style={{ backgroundColor: g.base, backgroundImage: g.spots.map(([color, at]) => `radial-gradient(48% 62% at ${at}, ${color}, transparent)`).join(', ') }}
    />
  );
}

const CABINS = [
  { id: 'gerês', name: 'Gerês', address: 'Peneda-Gerês, 1 h 50', lng: -8.16, lat: 41.73 },
  { id: 'douro', name: 'Douro valley', address: 'Pinhão, 1 h 30', lng: -7.55, lat: 41.19 },
  { id: 'serra-estrela', name: 'Serra da Estrela', address: 'Manteigas, 2 h', lng: -7.54, lat: 40.4 },
  { id: 'arrabida', name: 'Arrábida', address: 'Setúbal, 50 min', lng: -8.98, lat: 38.48 },
  { id: 'alentejo', name: 'Alentejo coast', address: 'Vila Nova de Milfontes, 1 h 45', lng: -8.78, lat: 37.72 },
];

/** "Where": a field that opens a map; picking a place fills it. */
function WhereField() {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<string | null>(null);
  const picked = CABINS.find((c) => c.id === place);
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="hp-where" className="font-body text-body-m font-medium text-[var(--color-text-text)]">
        Where
      </label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button id="hp-where" type="button" className={cn(dateFieldTriggerClassName, 'w-full justify-start gap-2')}>
            <MapPin aria-hidden className="size-5 shrink-0 text-[var(--color-icon-icon-subtle)]" />
            <span className={cn('truncate', !picked && 'text-[var(--color-text-text-subtler)]')}>{picked ? picked.name : 'Region or town'}</span>
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[min(28rem,calc(100vw-2rem))] p-2">
          <MapView
            points={CABINS}
            list="none"
            height={280}
            selectedId={place}
            onSelectedChange={(id) => {
              setPlace(id);
              if (id) setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

/**
 * When the main action is a query (travel, rentals, marketplaces): a short
 * title over a ground in the theme's colors, and a search card across its
 * bottom edge. The card is the theme's sunken surface, so it parts from the
 * page and the white fields part from it. Where opens a map, When a calendar.
 *
 * Gap: no block for "a form card over the edge of a scene"; the overlap is
 * a negative margin here.
 */
export const SearchFirst: Story = {
  name: '5 · Search first',
  render: (_args, { globals }) => {
    const brand = String(globals.brand ?? '');
    return (
      <Page className="min-h-svh bg-[var(--color-bg-surface-bg-surface)]">
        {/* The bar sits in the middle of the band above the scene: half the
            gutter over it, half under it. */}
        <Header width="wide" sticky={false} className="pt-[calc(var(--display-gutter)/2)]" />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero
            layout="inset"
            className="pt-[calc(var(--display-gutter)/2)] [&>div]:min-h-[min(60svh,35rem)] [&>div>div:has([data-slot=hero-title])]:max-w-[64rem] [&_[data-slot=hero-title]]:text-[calc(var(--text-heading-2xl)*1.18)]"
            title="Find a cabin within two hours of the city"
            description="Four hundred places to stay, each one checked by someone who slept there."
            media={<SearchGround brand={brand} />}
          />
          <div className="relative z-10 mx-auto -mt-16 max-w-[var(--display-container)] px-[var(--display-gutter)] sm:-mt-12">
            {/* Light: the sunken surface, so the card parts from the white page and
                the white fields part from it. Dark: the overlay surface, a step
                lighter than the page, with the dark fields on it (in lime the
                page, the card and the fields share one dark value otherwise). */}
            <LandingCard surface="sunken" className="p-4 shadow-elevation-md sm:p-6 [[data-theme=dark]_&]:bg-[var(--color-bg-surface-bg-surface-overlay)]">
              <form role="search" aria-label="Find a cabin" className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1.4fr_1fr_1fr_auto]" onSubmit={(e) => e.preventDefault()}>
                <WhereField />
                <div className="flex flex-col gap-2">
                  <label htmlFor="hp-when" className="font-body text-body-m font-medium text-[var(--color-text-text)]">
                    When
                  </label>
                  <DatePicker id="hp-when" placeholder="Any weekend" className="w-full" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="hp-guests" className="font-body text-body-m font-medium text-[var(--color-text-text)]">
                    Guests
                  </label>
                  <Select defaultValue="2">
                    <SelectTrigger id="hp-guests" widthSize="full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {['1', '2', '3', '4', '6'].map((n) => (
                        <SelectItem key={n} value={n}>
                          {n} {n === '1' ? 'guest' : 'guests'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" size="xl" leftIcon={<Search />}>
                  Search
                </Button>
              </form>
            </LandingCard>
          </div>
          <div className="h-16" />
        </main>
      </Page>
    );
  },
  play: hasOneH1,
};

/* 6 · Big type ------------------------------------------------------------ */

/**
 * The name across the full width carries the screen; under a hairline, the
 * sections in numbered columns, one sentence and the action, then a moving
 * picture with a Pause button. Hero's `wordmark` layout and MediaStage.
 */
const FILM_TONE: Record<string, string> = {
  '': 'blue',
  theya: 'blue', // the toolbar's Theya item sends 'theya', a bare URL sends nothing
  iris: 'violet',
  lime: 'lime',
  dusk: 'slate',
  lagoon: 'teal',
  ember: 'orange',
};

export const BigType: Story = {
  name: '6 · Big type',
  render: (_args, { globals }) => {
    // The cream film suits ochre and ash; the other themes get a light
    // recolor in their own tone (scripts/recolor-silk-film.py).
    const tone = FILM_TONE[String(globals.brand ?? '')];
    // Lime has its own film (demoFilm); the path without the extension, as below.
    const film = hasThemeFilms(globals.brand) ? demoFilm(globals.brand, 'lime').src.replace(/\.mp4$/, '') : `asset-examples/video/silk-slow-zoom${tone ? `-${tone}` : ''}`;
    // ?v=2: the tone files were replaced under the same names; skip stale caches.
    return (
    <Page>
      <Header width="wide" />
      <main id="main" tabIndex={-1} data-fit="screen" className="outline-none [--site-header-height:calc(4rem+1px)]">
        <Hero
          layout="wordmark"
          title="Verdeal"
          links={[
            { label: 'Collections', href: '#collections' },
            { label: 'Atelier', href: '#atelier' },
            { label: 'Journal', href: '#journal' },
            { label: 'Stores', href: '#stores' },
          ]}
          description="Linen and wool, cut in one room in Porto and worn for a decade."
          actions={
            <Button size="2xl" appearance="outlined" rightIcon={<ArrowUpRight />}>
              Shop the winter line
            </Button>
          }
          media={
            <MediaStage
              key={film}
              video={{ src: `${film}.mp4?v=2`, poster: `${film}-poster.jpg?v=2` }}
              caption="Winter line, woven in the Minho"
              label="Winter line film"
              storageKey={false}
              // One screen: the film gives way to the wordmark on a low window.
              className="max-h-[32svh] min-h-[13rem]"
            />
          }
        />
      </main>
    </Page>
    );
  },
  play: hasOneH1,
};

/* 7 · Bento --------------------------------------------------------------- */

/**
 * The first screen as a set of panels on the column grid: the title in a
 * panel of the brand color, a tall picture, a number and a feature. Each
 * panel is a Theya card; LayoutGrid sets the columns.
 *
 * Gap: no Hero layout for this, so the h1 lives in a card written by hand.
 * The cards' titles are h2 here (`titleAs`, added for this pattern).
 */
export const Bento: Story = {
  name: '7 · Bento',
  render: (_args, { globals }) => {
    // Ash has its own grid (6 columns from 768 px, 18 from 1024 px), so the
    // spans are restated to keep the same proportions: title half, picture
    // half, the two small cards sharing the title's half.
    const ash = String(globals.brand) === 'ash';
    return (
    <Page>
      <Header width="wide" />
      <main id="main" tabIndex={-1} className="outline-none" data-scale="display">
        {/* One grid only: LayoutGrid brings the page margin, so the section is a
            plain wrapper (a second .layout-grid doubled the margin and broke the
            line with the header). Rows part by the column gap. */}
        <section className="py-8 lg:py-12" aria-labelledby="hp-bento-title">
          <LayoutGrid className="gap-y-[var(--layout-grid-gap)]">
            <LayoutGridItem md={ash ? { from: 1, to: 3 } : { from: 1, to: 4 }} lg={ash ? { from: 1, to: 9 } : { from: 1, to: 6 }} className="md:row-start-1">
              <LandingCard surface="primary" className="flex h-full min-h-[22rem] flex-col justify-between gap-10 p-8 sm:p-10">
                <h1 id="hp-bento-title" className="m-0 font-landing text-heading-2xl text-balance">
                  Team chat that stays on topic
                </h1>
                <div className="flex flex-col items-start gap-6">
                  <p className="m-0 max-w-[30rem] font-body text-body-l">Threads by default, a summary of the day at five, and nothing pinging after it.</p>
                  <Button size="2xl" appearance="tonal" tone="neutral" rightIcon={<ArrowRight />}>
                    Try it with your team
                  </Button>
                </div>
              </LandingCard>
            </LayoutGridItem>
            <LayoutGridItem md={ash ? { from: 4, to: -1 } : { from: 5, to: -1 }} lg={ash ? { from: 10, to: -1 } : { from: 7, to: -1 }} className={ash ? 'md:row-span-3 md:row-start-1 lg:row-span-2' : 'md:row-span-2 md:row-start-1'}>
              <MediaCard
                className="h-full"
                media={<img src="asset-examples/photos/office-man.webp" alt="" className="aspect-[4/5] size-full object-cover lg:aspect-auto" />}
                eyebrow="Field notes"
                titleAs="h2"
                title="How a 40-person studio dropped its 9 a.m. stand-up"
              />
            </LayoutGridItem>
            <LayoutGridItem md={ash ? { from: 1, to: 3 } : { from: 1, to: 2 }} lg={ash ? { from: 1, to: 4 } : { from: 1, to: 3 }} className="md:row-start-2">
              <StatCard className="h-full" value="−38%" label="messages after 6 p.m." source="Across 1,200 teams, 2026" />
            </LayoutGridItem>
            <LayoutGridItem md={ash ? { from: 1, to: 3 } : { from: 3, to: 4 }} lg={ash ? { from: 5, to: 9 } : { from: 4, to: 6 }} className={ash ? 'md:row-start-3 lg:row-start-2' : 'md:row-start-2'}>
              <FeatureCard className="h-full" titleAs="h2" title="Daily digest" description="One message at five with what changed in every thread you follow." />
            </LayoutGridItem>
          </LayoutGrid>
        </section>
      </main>
    </Page>
    );
  },
  play: hasOneH1,
};

/* 8 · Object in the middle ------------------------------------------------ */

/**
 * One object in the middle (here a cut-out figure, cropped by the section's
 * bottom edge), a
 * claim on each side, store buttons under the second. On a phone the
 * columns stack: claim, claim, then the object at the bottom edge.
 *
 * Gap: no Hero layout for "object between two texts"; LayoutGrid places it.
 * Its spans are column numbers, so in an 18-column theme (ash) the three
 * columns take two thirds of the row.
 */
export const ObjectCentre: Story = {
  name: '8 · Object in the middle',
  render: (_args, { globals }) => {
    // Columns: title 3 of 12, figure 5, claim 4. The figure reaches left
    // (hair) and right (phone), so its column starts one column earlier than
    // a strict third: it centres optically and leaves air before the claim,
    // which also steps in by one gap. Ash (6 / 18 columns) is restated.
    const ash = String(globals.brand) === 'ash';
    // Gradient themes: header and hero sit on the theme's own canvas.
    const gradient = GRADIENT_THEMES.has(String(globals.brand ?? ''));
    return (
    <Page>
      <div data-canvas={gradient ? 'gradient' : undefined} data-canvas-blooms={gradient ? '' : undefined}>
      <Header width="wide" sticky={!gradient} />
      <main id="main" tabIndex={-1} className="outline-none" data-scale="display">
        {/* The figure is cut by the section's bottom edge, no fade: the next
            block simply starts below it. On wide screens the section has a
            fixed height that fits a laptop screen with the header. */}
        <section
          className="relative isolate overflow-hidden pt-[var(--display-section-padding)] lg:h-[min(44.25rem,calc(100svh-4rem))] lg:pt-0"
          aria-labelledby="hp-object-title"
        >
          {!gradient && <AmbientBlobs tone="primary" className="-z-10" />}
          <LayoutGrid className="items-center gap-y-12 lg:h-full">
            <LayoutGridItem md={{ from: 1, to: -1 }} lg={ash ? { from: 1, to: 5 } : { from: 1, to: 3 }} className="lg:row-start-1">
              {/* A narrow column: a wide theme face sets the title at its small-heading width, so it keeps to two lines (lime, Maria 20.12). */}
              <h1 id="hp-object-title" className="m-0 font-landing text-heading-2xl text-balance heading-stretch-small">
                A feed you finish
              </h1>
              <p className="m-0 mt-4 max-w-[26rem] font-body text-body-l text-pretty text-[var(--color-text-text-subtle)]">Thirty posts a day from people you chose, then it says you are done.</p>
            </LayoutGridItem>
            <LayoutGridItem
              md={ash ? { from: 2, to: 5 } : { from: 3, to: 6 }}
              lg={ash ? { from: 6, to: 12 } : { from: 4, to: 8 }}
              className="relative order-last h-[28rem] self-stretch lg:order-none lg:row-start-1 lg:h-auto"
            >
              {/* The object: a transparent cut-out trimmed to the figure, centred
                  in the column and taller than the section, so the section's
                  edge crops it. */}
              <img
                src="asset-examples/photos/object-android.webp"
                alt="An android woman in white plating, looking up from the phone in her hand"
                width={900}
                height={1967}
                className="absolute top-0 left-1/2 h-auto w-[min(82%,16.3rem)] max-w-none -translate-x-1/2 lg:top-[2.9rem] lg:w-[min(84%,26.9rem)]"
              />
            </LayoutGridItem>
            <LayoutGridItem md={{ from: 1, to: -1 }} lg={ash ? { from: 13, to: -1 } : { from: 9, to: -1 }} className="lg:row-start-1 lg:ps-[var(--layout-grid-gap)]">
              <p className="m-0 font-landing text-heading-l text-balance">No ads, no counts, no infinite scroll.</p>
              <StoreButtons className="mt-8" show="both" appStore="#app-store" googlePlay="#google-play" size="xl" />
            </LayoutGridItem>
          </LayoutGrid>
        </section>
      </main>
      </div>
    </Page>
    );
  },
  play: hasOneH1,
};
