import type { Meta, StoryContext, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ArrowRight, Cart } from 'iconoir-react';
import type { ReactNode } from 'react';
import { Button } from '../../ui/button';
import { MegaMenu, type MegaItem } from '../navigation/mega-menu';
import { SiteFooter } from '../navigation/site-footer';
import { AmbientBlobs } from './ambient-blobs';
import * as About from './block-patterns-about.stories';
import * as Bento from './block-patterns-bento.stories';
import * as Contact from './block-patterns-contact.stories';
import * as Cta from './block-patterns-cta.stories';
import * as Faq from './block-patterns-faq.stories';
import * as Maps from './block-patterns-maps.stories';
import * as Newsletter from './block-patterns-newsletter.stories';
import * as Pricing from './block-patterns-pricing.stories';
import * as Product from './block-patterns-product.stories';
import * as Stats from './block-patterns-stats.stories';
import * as Team from './block-patterns-team.stories';
import * as Testimonials from './block-patterns-testimonials.stories';
import { BookmarksPreview, DEMO_LANDING_FOOTER, DEMO_LANDING_MENU, DemoLogos, DemoProductLogo } from './demo-data';
import { DeviceFrame } from './device-frame';
import { Hero, HeroAccent } from './hero';
import { LogoStrip } from './logo-strip';
import { SiteHeader } from './site-header';

/**
 * Whole site pages put together from the block patterns (ld-08 step 3,
 * 19.12): a product landing, an About page and a shop's product page. The
 * blocks are the stories of Patterns: Landing/Blocks themselves, rendered
 * here as they are; only the header, the first screen and the footer are
 * written for the page. They show how the blocks stack: section rhythm,
 * where the ground changes, where a panel breaks the flow.
 * Brands are invented (Daybook, the bookmarks app; Pantry, a grocery shop).
 */
const meta: Meta = {
  title: 'Patterns: Landing/Site pages',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const landmarks: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  await expect(canvas.getAllByRole('main')).toHaveLength(1);
  await expect(canvas.getByRole('banner')).toBeInTheDocument();
  await expect(canvas.getByRole('contentinfo')).toBeInTheDocument();
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

/** A block story, rendered as it is in its own story. */
function Embed({ story, ctx }: { story: Story; ctx: StoryContext }) {
  return <>{story.render?.(story.args ?? {}, ctx)}</>;
}

/** A stretch of the page on the sunken ground: the blocks inside take it instead of their own white. */
function Sunken({ children }: { children: ReactNode }) {
  return <div className="bg-[var(--color-bg-surface-bg-surface-sunken)] [&_section[data-scale=display]]:bg-transparent">{children}</div>;
}

/** Daybook's bar: logo, menu, "Log in" and the main action (as in the hero patterns). */
function DaybookHeader() {
  return (
    <SiteHeader
      skipToId="main"
      logo={<DemoProductLogo name="Daybook" />}
      nav={<MegaMenu items={DEMO_LANDING_MENU} layout="bar" />}
      mobileNav={<MegaMenu items={DEMO_LANDING_MENU} layout="drawer" drawerTrigger="icon" />}
      actions={
        <>
          <Button appearance="ghost" tone="neutral" className="max-sm:hidden">
            Log in
          </Button>
          <Button className="max-[359px]:hidden">Get started</Button>
        </>
      }
    />
  );
}

function DaybookFooter() {
  return (
    <SiteFooter
      appName="Daybook"
      tagline="Everything you saved, one search away."
      columns={DEMO_LANDING_FOOTER}
      contact={[{ label: 'Support', value: 'help@daybook.example', href: 'mailto:help@daybook.example' }]}
      status={{ label: 'All systems normal', href: '#status', tone: 'success' }}
      social={[
        { network: 'github', href: '#github' },
        { network: 'linkedin', href: '#linkedin' },
      ]}
      legal={[
        { label: 'Terms', href: '#terms' },
        { label: 'Privacy', href: '#privacy' },
      ]}
      year={2026}
      contentClassName="container-display"
    />
  );
}

const page = 'bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-text-text)]';

/* 1 · Product landing ---------------------------------------------------------- */

/**
 * The familiar SaaS order: promise and product, who uses it, what it does,
 * numbers, what people say, price, questions, one last push. White and
 * sunken grounds take turns so each block reads as its own stop; the
 * closing CTA is a panel, the one break in the flow.
 */
export const ProductLanding: Story = {
  name: '1 · Product landing · Daybook',
  render: (_args, ctx) => (
    <div className={page}>
      <DaybookHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero
          className="pt-12 lg:pt-16"
          backdrop={<AmbientBlobs tone="primary" />}
          title={
            <>
              Save what you read,
              <HeroAccent variant="serif" line>
                find it again
              </HeroAccent>
            </>
          }
          description="Sort pages into folders as you save them, and find any of them again by a word you remember."
          actions={
            <>
              <Button size="2xl" rightIcon={<ArrowRight />}>
                Start reading free
              </Button>
              <Button size="2xl" appearance="outlined">
                See how it works
              </Button>
            </>
          }
          media={
            <DeviceFrame type="browser" url="daybook.app/reading" className="mx-auto max-w-[60rem]">
              <BookmarksPreview floating={false} />
            </DeviceFrame>
          }
        />
        <LogoStrip label="Readers at more than 2,000 teams keep their links here">
          <DemoLogos />
        </LogoStrip>
        <Embed story={Bento.OneLargeTile} ctx={ctx} />
        <Sunken>
          <Embed story={Stats.Row} ctx={ctx} />
        </Sunken>
        <Embed story={Testimonials.ThreeCards} ctx={ctx} />
        <Sunken>
          <Embed story={Pricing.PeriodSwitch} ctx={ctx} />
        </Sunken>
        <Embed story={Faq.StickyHeading} ctx={ctx} />
        <Embed story={Cta.Split} ctx={ctx} />
      </main>
      <DaybookFooter />
    </div>
  ),
  play: landmarks,
};

/* 2 · About ---------------------------------------------------------------------- */

/**
 * Muzli's about stack: a plain title, the mission with the office, the
 * numbers beside a photo, the story by year, the people, the values, the
 * ways to reach us, and two ways to start.
 */
export const AboutPage: Story = {
  name: '2 · About · Daybook',
  render: (_args, ctx) => (
    <div className={page}>
      <DaybookHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero
          className="pt-12 lg:pt-20"
          eyebrow="About Daybook"
          title="We make the web easier to come back to"
          description="Twelve people in Lisbon and Sofia, building one calm place for everything worth reading twice."
        />
        <Embed story={About.MissionPhoto} ctx={ctx} />
        <Sunken>
          <Embed story={Stats.SplitPhoto} ctx={ctx} />
        </Sunken>
        <Embed story={About.StoryByYear} ctx={ctx} />
        <Sunken>
          <Embed story={Team.PortraitGrid} ctx={ctx} />
        </Sunken>
        <Embed story={About.Values} ctx={ctx} />
        <Embed story={Contact.ChannelCards} ctx={ctx} />
        <Embed story={Cta.TwoWays} ctx={ctx} />
      </main>
      <DaybookFooter />
    </div>
  ),
  play: landmarks,
};

/* 3 · Shop: one product ------------------------------------------------------------ */

const SHOP_NAV = [
  { label: 'Tableware', href: '#tableware' },
  { label: 'Pantry', href: '#pantry' },
  { label: 'Our shops', href: '#shops' },
];
const SHOP_MENU: MegaItem[] = SHOP_NAV.map((l) => ({ id: l.href.slice(1), ...l }));

/**
 * A shop's product page: the product and how to buy it first, then what
 * buyers say, more from the shop, where to find it in town, and the
 * newsletter. The page title is the product name (the buy box's h1).
 */
export const ShopProduct: Story = {
  name: '3 · Shop product page · Pantry',
  render: (_args, ctx) => (
    <div className={page}>
      <SiteHeader
        skipToId="main"
        logo={
          <a href="#top" className="font-heading text-heading-s font-semibold tracking-[-0.03em] text-[var(--color-text-text)] no-underline">
            pantry
          </a>
        }
        nav={<MegaMenu items={SHOP_MENU} layout="bar" />}
        mobileNav={<MegaMenu items={SHOP_MENU} layout="drawer" drawerTrigger="icon" />}
        actions={
          <Button appearance="outlined" leftIcon={<Cart />}>
            Cart
          </Button>
        }
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <Embed story={Product.GalleryAndBuy} ctx={ctx} />
        <Sunken>
          <Embed story={Testimonials.RatingSplit} ctx={ctx} />
        </Sunken>
        <Embed story={Product.ProductGrid} ctx={ctx} />
        <Sunken>
          <Embed story={Maps.MapWithList} ctx={ctx} />
        </Sunken>
        <Embed story={Newsletter.Band} ctx={ctx} />
      </main>
      <SiteFooter
        appName="Pantry"
        logo={<span className="font-heading text-heading-xs font-semibold tracking-[-0.03em]">pantry</span>}
        tagline="Bread, jars and plates from five shops in Lisbon."
        columns={[
          { title: 'Shop', links: SHOP_NAV },
          { title: 'Help', links: [{ label: 'Shipping', href: '#shipping' }, { label: 'Returns', href: '#returns' }, { label: 'Contact', href: 'mailto:hello@pantry.example' }] },
        ]}
        legal={[
          { label: 'Terms', href: '#terms' },
          { label: 'Privacy', href: '#privacy' },
        ]}
        year={2026}
        contentClassName="container-display"
      />
    </div>
  ),
  play: landmarks,
};
