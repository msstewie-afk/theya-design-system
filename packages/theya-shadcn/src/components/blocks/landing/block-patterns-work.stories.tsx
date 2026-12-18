import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { ArrowRight } from 'iconoir-react';
import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '../../ui/carousel';
import { SectionHead } from './feature-shared';

/**
 * Work / portfolio blocks: the familiar schemes from Awwwards Elements 2026
 * (34 work and gallery shots), 18.12. Catalogue: project doc
 * claude/landing-block-schemes.md. Demo: a food photography studio; the
 * studio, clients and projects are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Work',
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

const photo = (name: string) => `asset-examples/photos/${name}.webp`;
const rounded = 'rounded-[var(--size-border-radius-border-radius-3xl)]';

interface Project {
  id: string;
  title: string;
  /** What was made, for whom. */
  kind: string;
  year: number;
  summary: string;
  image: string;
}

const PROJECTS: Project[] = [
  { id: 'harbour', title: 'Harbour table', kind: 'Menu photography', year: 2026, summary: 'Forty dishes for a seafood bar, shot in one day in their own kitchen.', image: photo('plates-seafood-dark') },
  { id: 'spice', title: 'Twelve jars of colour', kind: 'Packaging and catalogue', year: 2026, summary: 'A spice shop’s new range, from the jar labels to the printed catalogue.', image: photo('still-oranges-spice') },
  { id: 'orchard', title: 'Late orchard', kind: 'Seasonal campaign', year: 2025, summary: 'Plums, figs and the last light of September for a farm shop.', image: photo('still-plums-dark') },
  { id: 'stone', title: 'Stone and sesame', kind: 'Cookbook chapter', year: 2025, summary: 'Twenty recipes on handmade plates, one plate per dish.', image: photo('plate-teal-sesame') },
  { id: 'smoke', title: 'Smoke, slowly', kind: 'Restaurant opening', year: 2025, summary: 'Website, menu and posters for a grill that cooks over wood.', image: photo('plate-smoke-orange') },
  { id: 'coffee', title: 'Morning roast', kind: 'Brand photography', year: 2024, summary: 'A small roastery’s first shop, cups and beans in its own light.', image: photo('still-coffee-rust') },
];

/** Title (the one link, stretched over the card), then what and when. */
function ProjectCaption({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className={cn('m-0 font-heading text-balance text-[var(--color-text-text)]', large ? 'text-heading-l' : 'text-heading-xs')}>
        <a href={`#${project.id}`} className="text-inherit no-underline after:absolute after:inset-0 hover:underline focus-visible:underline">
          {project.title}
        </a>
      </h3>
      <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">
        {project.kind} · {project.year}
      </p>
    </div>
  );
}

/* 1 · Three columns with captions -------------------------------------------- */

/**
 * The most common work block (6 of 34): a grid of covers, three across on
 * wide screens, the caption under each cover. A project is one link, its
 * title; the cover is decoration.
 */
export const CaptionedGrid: Story = {
  name: '1 · Three columns with captions',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead title={<span id={id}>Selected work</span>} description="Menus, packaging and cookbooks, shot where the food is made." />
            <Button asChild appearance="outlined" rightIcon={<ArrowRight />}>
              <a href="#work">All projects</a>
            </Button>
          </div>
          <ul role="list" className="m-0 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <li key={p.id}>
                <article className="group relative flex flex-col gap-4">
                  <img src={p.image} alt="" loading="lazy" className={cn('aspect-[4/3] w-full object-cover transition-opacity group-hover:opacity-90', rounded)} />
                  <ProjectCaption project={p} />
                </article>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    // One link per project, named by its title.
    await expect(canvas.getByRole('link', { name: 'Harbour table' })).toBeVisible();
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(PROJECTS.length);
  },
};

/* 2 · Large horizontal carousel ---------------------------------------------- */

/**
 * One large project at a time with the next one peeking in (3 of 34). The
 * arrows and the count sit in the header row; the count says where you are
 * ("2 of 6") and is announced when it changes.
 */
export const LargeCarousel: Story = {
  name: '2 · Large horizontal carousel',
  render: function Render() {
    const [index, setIndex] = useState(0);
    const connect = (next: NonNullable<CarouselApi>) => {
      next.on('select', () => setIndex(next.selectedScrollSnap()));
    };
    return (
      <Block>
        {(id) => (
          <Carousel aria-label="Projects" setApi={connect} className="w-full">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <SectionHead title={<span id={id}>A year in the studio</span>} description="Six projects from 2025 and 2026." />
              <div className="flex items-center gap-4">
                <p aria-live="polite" className="m-0 font-body text-body-m tabular-nums text-[var(--color-text-text-subtle)]">
                  {index + 1} of {PROJECTS.length}
                </p>
                <div className="flex gap-2">
                  <CarouselPrevious className="static my-0" />
                  <CarouselNext className="static my-0" />
                </div>
              </div>
            </div>
            <CarouselContent>
              {PROJECTS.map((p, i) => (
                <CarouselItem key={p.id} aria-label={`${i + 1} of ${PROJECTS.length}`} className="basis-[88%] md:basis-[72%]">
                  <article className="group relative flex flex-col gap-5">
                    <img src={p.image} alt="" loading={i < 2 ? 'eager' : 'lazy'} className={cn('aspect-[16/10] w-full object-cover', rounded)} />
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
                      <ProjectCaption project={p} large />
                      <p className="m-0 max-w-[28rem] font-body text-body-m text-[var(--color-text-text-subtle)]">{p.summary}</p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    await expect(canvas.getByText('1 of 6')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /next/i }));
    await waitFor(() => expect(canvas.getByText('2 of 6')).toBeVisible(), { timeout: 3000 });
  },
};
