import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { Doodle, SectionEdge, TickerStrip, BackdropWord, type DoodleShape, type SectionEdgeShape } from './landing-flourishes';
import { landingFlourishesGuidelines } from './landing-flourishes.guidelines';
import { Sticker } from './sticker';

const meta: Meta = {
  title: 'Patterns: Landing/Flourishes',
  parameters: { guidelines: landingFlourishesGuidelines, layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

const surface = 'var(--color-bg-surface-bg-surface)';
const primary = 'var(--color-bg-primary-bg-primary)';
const sunken = 'var(--color-bg-neutral-bg-neutral-subtler)';

/** The four edges between a light and a primary section, at size md. */
export const Edges: Story = {
  render: () => (
    <div>
      {(['jagged', 'zigzag', 'wave', 'scallop'] as SectionEdgeShape[]).map((shape, i) => (
        <div key={shape}>
          <div className="px-6 py-8" style={{ background: i % 2 ? primary : surface }}>
            <p className={i % 2 ? 'm-0 font-body text-body-m text-[var(--color-text-text-on-primary)]' : 'm-0 font-body text-body-m text-[var(--color-text-text)]'}>{shape}</p>
          </div>
          <SectionEdge shape={shape} from={i % 2 ? primary : surface} to={i % 2 ? surface : primary} />
        </div>
      ))}
      <div className="h-16" style={{ background: surface }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const edges = canvasElement.querySelectorAll('[data-slot=section-edge]');
    await expect(edges).toHaveLength(4);
    for (const e of edges) await expect(e).toHaveAttribute('aria-hidden', 'true');
  },
};

/** A pale word behind a number. The heading in front is the real one. */
export const Backdrop: Story = {
  render: () => (
    <section aria-labelledby="bw-title" className="bg-[var(--color-bg-neutral-bg-neutral-subtler)] px-6 py-16">
      <BackdropWord lines={['Readers', 'choice']} textClassName="font-display-heavy" className="mx-auto max-w-[64rem]">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 id="bw-title" className="m-0 font-landing text-heading-2xl text-[var(--color-text-text)]">
            App of the year
          </h2>
          <p className="m-0 font-body text-body-l text-[var(--color-text-text-subtle)]">Voted by 40,000 readers, 2026.</p>
        </div>
      </BackdropWord>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('heading', { name: 'App of the year' })).toBeVisible();
    await expect(canvasElement.querySelector('[data-slot=backdrop-word]')).toHaveAttribute('aria-hidden', 'true');
  },
};

/** The ticker in its three tones. It stops on hover and focus; the button pauses it. */
export const Ticker: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <TickerStrip items={['Free for your first 500 links', 'No card needed', 'Import in one click']} />
      <TickerStrip tone="primary" items={['New: folders that sort themselves', 'Out now on every device']} />
      <TickerStrip tone="yellow" items={['Students half price', 'Ends Friday']} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    // The second copy of each strip is hidden from assistive tech.
    await expect(canvasElement.querySelectorAll('[data-slot=marquee] [aria-hidden=true]').length).toBeGreaterThan(0);
    // Under reduced motion the words stand still and there is nothing to pause.
    const pause = c.queryAllByRole('button', { name: /pause/i })[0];
    if (pause && getComputedStyle(pause).display !== 'none') {
      await userEvent.click(pause);
      await expect(canvasElement.querySelector('[data-slot=marquee]')).toHaveAttribute('data-paused', 'true');
    }
  },
};

/** The six marks; on the right, three landing round a headline one after another. */
export const Doodles: Story = {
  render: () => (
    <div className="grid gap-12 p-6 sm:p-10 md:grid-cols-2 [&>*]:min-w-0">
      <div className="flex flex-wrap items-center gap-6">
        {(['bolt', 'spark', 'squiggle', 'burst', 'arrow', 'loop'] as DoodleShape[]).map((s, i) => (
          <Doodle key={s} shape={s} tone={(['yellow', 'pink', 'orange', 'primary', 'ink', 'yellow'] as const)[i]} trigger="load" from={{ x: 0, y: 0 }} />
        ))}
      </div>
      <div className="relative grid place-items-center py-16">
        <p className="m-0 text-center font-display-heavy text-heading-2xl uppercase sm:text-heading-3xl leading-[0.9] text-[var(--color-text-text)]">Read it later</p>
        <Doodle shape="bolt" tone="yellow" className="absolute start-0 top-0" delay={0} />
        <Doodle shape="spark" tone="pink" size={48} className="absolute end-4 top-4" from={{ x: 120, y: -80, rotate: 40 }} delay={150} />
        <Doodle shape="squiggle" tone="orange" className="absolute bottom-0 start-1/3" from={{ x: 0, y: 120, rotate: 20 }} delay={300} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const doodles = canvasElement.querySelectorAll('[data-slot=doodle]');
    await expect(doodles).toHaveLength(9);
    for (const d of doodles) await expect(d).toHaveAttribute('aria-hidden', 'true');
  },
};

/**
 * The pieces together, as on thunder-buns: a ticker over the page, a first
 * screen of one window (data-fit="screen") with doodles and a sticker, a
 * torn edge into a primary band, an award with a pale word behind it, and a
 * wave out of it. Every section is one screen on a laptop.
 */
export const InAPage: Story = {
  name: 'In a page',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)]">
      <TickerStrip items={['Free for your first 500 links', 'No card needed', 'Import in one click']} />
      <section data-scale="display" data-fit="screen" aria-labelledby="iap-title" className="section-display relative overflow-hidden [--site-header-height:2.25rem]">
        <div className="container-display relative flex flex-col items-center gap-8 text-center">
          <h1 id="iap-title" style={{ '--fit-chars': 9, '--fit-letter': 0.68 } as CSSProperties} className="display-fit-word m-0 font-display-heavy text-display-xl uppercase leading-[0.9] text-[var(--color-text-text)]">
            Links that
            <br />
            hit like lightning
          </h1>
          <p className="m-0 max-w-[36rem] font-body text-body-l text-[var(--color-text-text-subtle)]">Save anything in one click and find it again by a word you remember.</p>
          <Sticker tone="pink" size="lg" tilt={-6}>
            Start saving
          </Sticker>
          <Doodle shape="bolt" tone="yellow" size={88} className="absolute -top-6 start-[6%]" delay={0} />
          <Doodle shape="spark" tone="pink" size={56} className="absolute top-2 end-[8%]" from={{ x: 140, y: -90, rotate: 50 }} delay={150} />
          <Doodle shape="squiggle" tone="orange" size={72} className="absolute bottom-0 start-[14%]" from={{ x: -120, y: 100, rotate: -30 }} delay={300} />
          <Doodle shape="burst" tone="primary" size={56} className="absolute end-[14%] bottom-6" from={{ x: 120, y: 120, rotate: 60 }} delay={450} />
        </div>
      </section>
      <SectionEdge from={surface} to={primary} shape="jagged" size="lg" />
      <section data-scale="display" data-fit="screen" data-theme="dark" aria-labelledby="iap-award" className="section-display bg-[var(--color-bg-primary-bg-primary)] [color-scheme:dark]">
        <BackdropWord lines={['Best', 'reading app']} strength={14} textClassName="font-display-heavy" className="container-display">
          <div className="flex flex-col items-center gap-3 text-center text-[var(--color-text-text-on-primary)]">
            <h2 id="iap-award" className="m-0 font-landing text-heading-2xl">App of the year</h2>
            <p className="m-0 font-body text-body-l">Voted by 40,000 readers, 2026.</p>
          </div>
        </BackdropWord>
      </section>
      <SectionEdge from={primary} to={sunken} shape="wave" size="md" />
      <section data-scale="display" aria-labelledby="iap-next" className="section-display bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
        <div className="container-display flex flex-col items-center gap-6 text-center">
          <h2 id="iap-next" className="m-0 font-landing text-heading-2xl text-[var(--color-text-text)]">Ready when you are</h2>
          <Sticker tone="yellow" tilt={4}>
            Get the app
          </Sticker>
        </div>
      </section>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    // No sideways scroll at any width (WCAG 1.4.10), doodles flying in included.
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};
