import type { Meta, StoryObj } from '@storybook/react';
import { expect } from '@storybook/test';
import { LayoutGrid, LayoutGridItem } from './layout-grid';
import { layoutGridGuidelines } from './layout-grid.guidelines';

/** LayoutGrid — the page column grid: 4 / 8 / 12 columns, gaps and margins from tokens. */
const meta = {
  title: 'Layout/LayoutGrid',
  component: LayoutGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: layoutGridGuidelines,
    docs: {
      description: {
        component:
          'The page column grid: 4 columns on a phone, 8 from 768 px, 12 from 1024 px. Items take a range of columns per breakpoint and can run through the margin to the screen edge. Opt-in: nothing else on the page changes.',
      },
    },
  },
} satisfies Meta<typeof LayoutGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

const cell = 'flex min-h-16 items-center justify-center rounded-[var(--size-border-radius-border-radius-md)] bg-[var(--color-bg-primary-bg-primary-subtle)] font-body text-body-s text-[var(--color-text-text-link-on-tonal)]';

/** The columns themselves, numbered. Resize the canvas: 4, 8, 12. */
export const Columns: Story = {
  render: () => (
    <LayoutGrid className="py-8">
      {Array.from({ length: 12 }, (_, i) => (
        <LayoutGridItem key={i} cols={{ from: (i % 4) + 1, to: (i % 4) + 1 }} md={{ from: (i % 8) + 1, to: (i % 8) + 1 }} lg={{ from: i + 1, to: i + 1 }} className={cell}>
          {i + 1}
        </LayoutGridItem>
      ))}
    </LayoutGrid>
  ),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.layout-grid') as HTMLElement;
    const cols = Number(getComputedStyle(grid).getPropertyValue('--layout-grid-columns'));
    const expected = matchMedia('(min-width: 1024px)').matches ? 12 : matchMedia('(min-width: 768px)').matches ? 8 : 4;
    await expect(cols).toBe(expected);
    // Margin + gap = the page gutter, and nothing overflows.
    const first = grid.children[0].getBoundingClientRect();
    // --display-gutter is a clamp() expression: resolve it through a probe.
    const probe = document.createElement('div');
    probe.style.width = 'var(--display-gutter)';
    grid.appendChild(probe);
    const gutter = probe.getBoundingClientRect().width;
    probe.remove();
    if (window.innerWidth <= 1440) await expect(Math.round(first.left)).toBe(Math.round(gutter));
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
  },
};

const PHOTO = '/asset-examples/photos/hands-dough.webp';

/**
 * A collection block (FUME T4): the photo runs from the screen edge through
 * the margin over 7 columns, the cards take the other 5. On a phone the photo
 * runs edge to edge above the cards.
 */
export const BleedSplit: Story = {
  name: 'Bleed + columns',
  render: () => (
    <LayoutGrid asChild className="gap-y-6 py-8">
      <section aria-label="Collection">
        <LayoutGridItem lg={{ from: 1, to: 7 }} bleed="both" bleedLg="start">
          <img src={PHOTO} alt="" className="block aspect-[4/3] h-full w-full object-cover" />
        </LayoutGridItem>
        <LayoutGridItem lg={{ from: 8, to: 12 }} className="grid content-center gap-4">
          <h2 className="m-0 font-heading text-heading-l text-[var(--color-text-text)]">Winter collection</h2>
          <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">Six scents for long evenings, poured by hand in small batches.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className={cell}>Card</div>
            <div className={cell}>Card</div>
          </div>
        </LayoutGridItem>
      </section>
    </LayoutGrid>
  ),
  play: async ({ canvasElement }) => {
    const photo = canvasElement.querySelector('[data-bleed]') as HTMLElement;
    const r = photo.getBoundingClientRect();
    // The grid spans the page; bleeding means reaching its outer edges.
    const g = (photo.parentElement as HTMLElement).getBoundingClientRect();
    await expect(Math.round(r.left)).toBe(Math.round(g.left));
    if (!matchMedia('(min-width: 1024px)').matches) await expect(Math.round(r.right)).toBe(Math.round(g.right));
    else await expect(r.right).toBeLessThan(g.right);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
  },
};
