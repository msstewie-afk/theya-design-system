import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowUpRight } from 'iconoir-react';
import { testOnly } from '../../../lib/test-only';
import { cn } from '../../../lib/utils';
import { Avatar, AvatarImage } from '../../ui/avatar';
import { AvatarGroup } from '../../ui/avatar-group';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { CodeBlock } from '../../ui/code-block';
import { QuotaBar } from '../../ui/quota-bar';
import { Switch } from '../../ui/switch';
import { ToggleGroup, ToggleGroupItem } from '../../ui/toggle-group';
import { SiteFooter } from '../navigation/site-footer';
import { LandingCard } from './landing-cards';
import { CtaBand } from './landing-sections';
import { StatsRow } from './landing-stats';
import { ScrollHighlight } from './scroll-effects';
import { SiteHeader } from './site-header';

/**
 * DRAFT of Theya's own landing page (board task pr-09), built from the
 * landing blocks. The idea is Maria's: a design system is air rather than
 * bricks, and one sky goes through every light of the day. So the page has
 * one sky, and the switch in the hero changes its light and the theme of the
 * live component under it. The texts are a first draft for her to rewrite.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Theya site (draft)',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const STORYBOOK = 'https://msstewie-afk.github.io/theya-design-system/';
const GITHUB = 'https://github.com/msstewie-afk/theya-design-system';

/* The sky -------------------------------------------------------------------- */

/** One composition in five lights: the pictures share their shapes, so a switch reads as the light changing. */
const SKIES = [
  { id: 'dawn', name: 'Dawn', brand: 'dusk', theme: 'light', image: 'sunshine-blur', album: 'First light' },
  { id: 'day', name: 'Day', brand: undefined, theme: 'light', image: 'aqua-mist-blur', album: 'Wide-shining' },
  { id: 'sunset', name: 'Sunset', brand: 'ember', theme: 'light', image: 'tangerine-blur', album: 'Golden hour' },
  { id: 'night', name: 'Night', brand: 'iris', theme: 'dark', image: 'violet-indigo-blur', album: 'Moonrise over Othrys' },
  { id: 'overcast', name: 'Overcast', brand: 'ash', theme: 'light', image: 'silver-mist', album: 'Soft light' },
] as const;
type Sky = (typeof SKIES)[number];
const BRAND_NAME: Record<string, string> = { dusk: 'Dusk', ember: 'Ember', iris: 'Iris', ash: 'Ash' };

/** A theme inside the page: text utilities take the page's own face, so the nested theme's landing face is set by hand. */
const THEME_FACE = {
  fontFamily: 'var(--theme-landing-font, var(--typography-font-family-heading))',
  fontStretch: 'var(--theme-heading-stretch, normal)',
  fontWeight: 600,
};

/** A working piece of a product, in the theme of the current sky. */
function LiveCard({ sky }: { sky: Sky }) {
  return (
    <div data-brand={sky.brand} data-theme={sky.theme} className={sky.theme === 'dark' ? '[color-scheme:dark]' : '[color-scheme:light]'}>
      <section
        aria-label="Live example: a photo gallery"
        className="flex w-full flex-col gap-6 rounded-[var(--size-border-radius-border-radius-4xl)] bg-[var(--color-bg-surface-bg-surface)] p-6 text-[var(--color-text-text)] [box-shadow:var(--elevation-xl)] transition-colors duration-[var(--transition-duration-slow)] motion-reduce:transition-none sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-heading-s" style={THEME_FACE}>
              {sky.album}
            </h2>
            <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">248 photos · Helios Studio</p>
          </div>
          <Badge tone="success">Published</Badge>
        </div>
        <div className="flex items-center justify-between gap-4">
          <AvatarGroup size="md" aria-label="Shared with four people">
            {['05', '08', '03', '06'].map((n) => (
              <Avatar key={n}>
                <AvatarImage src={`asset-examples/photos/team-${n}-face.webp`} alt="" />
              </Avatar>
            ))}
          </AvatarGroup>
          <Badge tone="primary">4 clients</Badge>
        </div>
        <Switch defaultChecked label="Allow downloads" description="Clients can save the originals" />
        <QuotaBar
          role="group"
          aria-label="Storage"
          total={384}
          formatValue={(n) => `${n} GB`}
          segments={[
            { label: 'Photos', value: 172 },
            { label: 'Video', value: 64 },
          ]}
        />
        <div className="flex flex-wrap gap-3">
          <Button>Share gallery</Button>
          <Button appearance="outlined" tone="neutral">
            Preview
          </Button>
        </div>
      </section>
    </div>
  );
}

function SkyHero() {
  const [id, setId] = useState<Sky['id']>('day');
  const sky = SKIES.find((s) => s.id === id)!;
  return (
    <section
      aria-labelledby="theya-title"
      data-scale="display"
      data-theme={sky.theme}
      className="relative isolate overflow-hidden bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-text-text)]"
    >
      {/* All five are in place, so a switch is a crossfade of one sky. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {SKIES.map((s) => (
          <img
            key={s.id}
            src={`asset-examples/backgrounds/${s.image}.webp`}
            alt=""
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity duration-[var(--motion-duration-journey,1600ms)] motion-reduce:transition-none',
              s.id === id ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
        {/* Night needs a deeper sky for light text. */}
        <div className={cn('absolute inset-0 bg-[var(--color-bg-surface-bg-scrim-strong)] transition-opacity duration-[var(--motion-duration-journey,1600ms)] motion-reduce:transition-none', id === 'night' ? 'opacity-100' : 'opacity-0')} />
      </div>
      <div className="container-display grid items-center gap-12 py-16 lg:min-h-[min(88svh,56rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-20">
        <div className="flex flex-col items-start gap-8">
          <h1 id="theya-title" className="m-0 max-w-[11ch] text-balance font-landing text-heading-3xl">
            A design system made of air
          </h1>
          <p className="m-0 max-w-[34ch] text-pretty font-body text-body-l">
            Theya is light and flexible. It takes on the shade of your idea, the way one sky holds every light of the day.
          </p>
          <div className="flex flex-col gap-3">
            <span id="theya-sky" className="font-body text-body-m font-medium">
              Change the sky
            </span>
            <ToggleGroup type="single" appearance="chip" size="lg" value={id} onValueChange={(v) => v && setId(v as Sky['id'])} aria-labelledby="theya-sky">
              {SKIES.map((s) => (
                <ToggleGroupItem key={s.id} value={s.id}>
                  {s.name}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <LiveCard sky={sky} />
          <p aria-live="polite" className="m-0 text-center font-body text-body-s">
            {sky.brand ? BRAND_NAME[sky.brand] : 'Theya'} theme, {sky.theme}. Same component, two attributes.
          </p>
        </div>
      </div>
    </section>
  );
}

/* Sections ------------------------------------------------------------------- */

function Section({ id, title, text, children, className }: { id: string; title: string; text: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-scale="display" className={cn('section-display', className)}>
      <div className="container-display flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 id={`${id}-title`} className="m-0 max-w-[20ch] text-balance font-landing text-heading-2xl">
            {title}
          </h2>
          <p className="m-0 max-w-[56ch] text-pretty font-body text-body-l text-[var(--color-text-text-subtle)]">{text}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

const THEMES = [
  { brand: undefined, name: 'Theya', text: 'Clear and neutral, the starting point' },
  { brand: 'ember', name: 'Ember', text: 'Warm orange, a serif for headings' },
  { brand: 'ash', name: 'Ash', text: 'Paper and ink, square corners' },
  { brand: 'iris', name: 'Iris', text: 'Violet, sharp, condensed headings' },
  { brand: 'lime', name: 'Lime', text: 'Lime and forest green, wide letters' },
  { brand: 'dusk', name: 'Dusk', text: 'Lilac, round, soft gradients' },
  { brand: 'lagoon', name: 'Lagoon', text: 'Deep teal and sea green' },
  { brand: 'ochre', name: 'Ochre', text: 'Clay, sand and burnt orange' },
] as const;

function ThemeTile({ brand, name, text, theme }: { brand?: string; name: string; text: string; theme: 'light' | 'dark' }) {
  return (
    <li data-brand={brand} data-theme={theme} className="flex flex-col justify-between gap-8 rounded-[var(--size-border-radius-border-radius-4xl)] border border-solid border-[var(--color-border-border-subtler)] bg-[var(--color-bg-surface-bg-surface-page,var(--color-bg-surface-bg-surface))] p-4 text-[var(--color-text-text)] sm:p-6">
      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-heading-s" style={THEME_FACE}>
          {name}
        </h3>
        <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">{text}</p>
      </div>
      <div aria-hidden className="flex items-center gap-2">
        <span className="h-10 flex-1 rounded-[var(--theme-radius-button,var(--size-border-radius-border-radius-md))] bg-[var(--color-bg-primary-bg-primary)]" />
        <span className="h-10 w-6 sm:w-12 rounded-[var(--theme-radius-button,var(--size-border-radius-border-radius-md))] bg-[var(--color-bg-primary-bg-primary-subtle)]" />
        <span className="h-10 w-6 sm:w-12 rounded-[var(--theme-radius-button,var(--size-border-radius-border-radius-md))] bg-[var(--color-bg-secondary-bg-secondary-strong)]" />
      </div>
    </li>
  );
}

function Themes() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  return (
    <Section id="themes" title="Eight themes, light and dark" text="A theme changes color, type, corners and shadows together. Switch it with an attribute, or build your own from one JSON file.">
      <div className="flex flex-col gap-6">
        <ToggleGroup type="single" appearance="chip" size="lg" value={theme} onValueChange={(v) => v && setTheme(v as 'light' | 'dark')} aria-label="Theme tiles">
          <ToggleGroupItem value="light">Light</ToggleGroupItem>
          <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
        </ToggleGroup>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:grid-cols-4">
          {THEMES.map((t) => (
            <ThemeTile key={t.name} {...t} theme={theme} />
          ))}
        </ul>
      </div>
      <CodeBlock language="bash" code="npx theya-theme my-theme.json --out my-theme.css" />
    </Section>
  );
}

const MCP_CONFIG = `{
  "mcpServers": {
    "theya": {
      "command": "node",
      "args": ["packages/theya-shadcn/mcp/server.mjs"]
    }
  }
}`;

const AGENT_PARTS = [
  { title: 'A record for every component', text: 'When to use it, when to choose something else, its props, and pairs of do and don’t.' },
  { title: 'llms.txt', text: 'The whole system as text an agent can read in one go.' },
  { title: 'An MCP server', text: 'An agent asks for a component or a token and gets Theya’s answer instead of guessing.' },
];

const CHILDREN = [
  { name: 'Eos', what: 'the dawn' },
  { name: 'Helios', what: 'the sun' },
  { name: 'Selene', what: 'the moon' },
];

/** The whole page. Choose a sky in the hero: the light and the live component's theme change together. */
export const Page: Story = {
  name: 'Page',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-text-text)]">
      <SiteHeader
        skipToId="theya-main"
        logo={
          <a href="#theya-main" className="font-landing text-heading-s font-semibold text-[var(--color-text-text)] no-underline">
            Theya
          </a>
        }
        nav={
          <nav aria-label="Main" className="flex items-center gap-6 max-lg:hidden">
            {[
              ['Themes', '#themes'],
              ['Accessibility', '#accessibility'],
              ['Agents', '#agents'],
              ['Products', '#products'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="font-body text-body-m text-[var(--color-text-text)] no-underline hover:underline">
                {label}
              </a>
            ))}
          </nav>
        }
        actions={
          <Button asChild>
            <a href={STORYBOOK}>Open Storybook</a>
          </Button>
        }
      />
      <main id="theya-main" tabIndex={-1} className="outline-none">
        <SkyHero />

        <section aria-label="The idea" data-scale="display" className="section-display">
          <div className="container-display">
            <ScrollHighlight className="m-0 max-w-[26ch] font-landing text-heading-2xl">
              Design systems are often compared to bricks. I think of mine as air: transparent, easy to shape, and it follows your thought instead of leading it.
            </ScrollHighlight>
          </div>
        </section>

        <Themes />

        <Section
          id="accessibility"
          className="bg-[var(--color-bg-surface-bg-surface-sunken)]"
          title="Readable in every light"
          text="A theme can be bold and still be readable. Every story is checked in light and dark on each full test run, and each component page shows what was tested and how."
        >
          <StatsRow
            items={[
              { value: '167', label: 'components and patterns with written guidelines' },
              { value: '1,500+', label: 'stories checked with axe, in light and dark' },
              { value: '55', label: 'WCAG 2.2 A and AA criteria in the coverage table' },
            ]}
          />
        </Section>

        <Section id="agents" title="Agents read it too" text="Coding agents build with Theya from the same guidelines people use. The files are generated from the source, so they match the code.">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <dl className="m-0 flex flex-col">
              {AGENT_PARTS.map((p) => (
                <div key={p.title} className="flex flex-col gap-2 border-0 border-t border-solid border-[var(--color-border-border-subtler)] py-6">
                  <dt className="font-landing text-heading-s">{p.title}</dt>
                  <dd className="m-0 max-w-[44ch] font-body text-body-m text-[var(--color-text-text-subtle)]">{p.text}</dd>
                </div>
              ))}
            </dl>
            <CodeBlock language="json" filename=".mcp.json" code={MCP_CONFIG} className="self-start" />
          </div>
        </Section>

        <Section id="products" title="Made with Theya" text="Two products, two different skies.">
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { brand: 'ember', theme: 'light', name: 'PlateCovery', text: 'Recipes for the weeks after bowel surgery, sorted by recovery stage.', image: 'plate-cutout-salmon', fit: 'object-contain p-6' },
              { brand: 'ash', theme: 'dark', name: 'FUME', text: 'A candle workshop: handmade candles and evening classes.', image: 'still-cinnamon-smoke', fit: 'object-cover' },
            ].map((p) => (
              <div key={p.name} data-brand={p.brand} data-theme={p.theme} className="text-[var(--color-text-text)]">
                <LandingCard surface="sunken" className="flex h-full flex-col overflow-hidden p-0">
                  <img src={`asset-examples/photos/${p.image}.webp`} alt="" className={cn('aspect-[16/10] w-full', p.fit)} />
                  <div className="flex flex-col gap-2 p-6 lg:p-8">
                    <h3 className="m-0 text-heading-m" style={THEME_FACE}>
                      {p.name}
                    </h3>
                    <p className="m-0 max-w-[44ch] font-body text-body-l text-[var(--color-text-text-subtle)]">{p.text}</p>
                  </div>
                </LandingCard>
              </div>
            ))}
          </div>
        </Section>

        {/* The painting takes the left half when the new photo of it is ready. */}
        <section aria-labelledby="name-title" data-scale="display" className="section-display !pt-0">
          <div className="container-display grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex aspect-[4/5] max-h-[40rem] w-full items-center justify-center rounded-[var(--size-border-radius-border-radius-4xl)] border border-dashed border-[var(--color-border-border)] bg-[var(--color-bg-surface-bg-surface-sunken)] p-8">
              <p className="m-0 max-w-[24ch] text-center font-body text-body-m text-[var(--color-text-text-subtle)]">Place for Maria’s painting: a woman with a flute, in blue</p>
            </div>
            <div className="flex flex-col gap-8">
              <h2 id="name-title" className="m-0 font-landing text-heading-2xl">
                Named after the goddess of the clear sky
              </h2>
              <p className="m-0 max-w-[46ch] font-body text-body-l text-[var(--color-text-text-subtle)]">
                In Greek myth Theia gives sight and light. Her three children take turns in the sky, and their names run through the examples in Theya.
              </p>
              <dl className="m-0 grid grid-cols-3 gap-6">
                {CHILDREN.map((c) => (
                  <div key={c.name} className="flex flex-col gap-1">
                    <dt className="font-landing text-heading-s">{c.name}</dt>
                    <dd className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{c.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <CtaBand
          className="bg-[var(--color-bg-surface-bg-surface-sunken)]"
          title="Find your shade of sky"
          actions={
            <>
              <Button size="xl" asChild>
                <a href={STORYBOOK}>Open Storybook</a>
              </Button>
              <Button size="xl" appearance="outlined" tone="neutral" asChild>
                <a href={GITHUB}>
                  See the code
                  <ArrowUpRight aria-hidden />
                </a>
              </Button>
            </>
          }
          note="Designed and built by Maria Matsko."
        />
      </main>
      <SiteFooter
        appName="Theya"
        tagline="A design system made of air."
        columns={[
          { title: 'On this page', links: [{ label: 'Themes', href: '#themes' }, { label: 'Accessibility', href: '#accessibility' }, { label: 'Agents', href: '#agents' }, { label: 'Products', href: '#products' }] },
          { title: 'Theya', links: [{ label: 'Storybook', href: STORYBOOK }, { label: 'GitHub', href: GITHUB }] },
        ]}
        year={2026}
      />
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
    await testOnly(async () => {
      await step('A sky changes the live component’s theme', async () => {
        await userEvent.click(canvas.getByRole('radio', { name: 'Night' }));
        const card = canvas.getByRole('region', { name: 'Live example: a photo gallery' });
        await expect(card.parentElement).toHaveAttribute('data-brand', 'iris');
        await expect(card.parentElement).toHaveAttribute('data-theme', 'dark');
        await userEvent.click(canvas.getByRole('radio', { name: 'Day' }));
        (document.activeElement as HTMLElement | null)?.blur();
      });
    })();
  },
};
