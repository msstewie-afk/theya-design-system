import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight } from 'iconoir-react';
import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Chip } from '../../ui/chip';
import { SectionHead } from './feature-shared';

/**
 * Blog blocks: the familiar SaaS schemes from Awwwards Elements 2026 (57
 * blog shots), 17.12. Catalogue: project doc claude/landing-block-schemes.md.
 * A post is one link (its title); the cover is decoration, the title names
 * the post. Product and posts are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Blog',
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

interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: 'Guides' | 'Product' | 'Stories';
  date: string;
  minutes: number;
  cover: string;
}

const POSTS: Post[] = [
  { id: 'tidy', title: 'Tidy a thousand bookmarks in an afternoon', excerpt: 'Four rules that sort most of a messy folder, and what to do with the rest.', category: 'Guides', date: '2026-12-10', minutes: 6, cover: photo('still-coffee-plums') },
  { id: 'search', title: 'How full-text search finds the page you half remember', excerpt: 'Why a word from the middle of an article beats its title.', category: 'Product', date: '2026-12-03', minutes: 4, cover: photo('still-limes-slate') },
  { id: 'library', title: 'A school library moves its reading lists', excerpt: 'Twelve teachers, 4,000 links and one Friday afternoon.', category: 'Stories', date: '2026-11-26', minutes: 7, cover: photo('office-03') },
  { id: 'rules', title: 'Folders that sort themselves: a field guide', excerpt: 'Rules by site, by tag and by length, with examples you can copy.', category: 'Guides', date: '2026-11-19', minutes: 5, cover: photo('still-oranges-spice') },
  { id: 'offline', title: 'Every page kept whole, even when the web forgets', excerpt: 'One in five saved links is already gone. Yours are not.', category: 'Product', date: '2026-11-12', minutes: 3, cover: photo('still-teal-berries') },
  { id: 'editors', title: 'An editorial team of forty on one reading list', excerpt: 'How a newsroom shares sources without a single spreadsheet.', category: 'Stories', date: '2026-11-05', minutes: 8, cover: photo('office-01') },
];

const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** Category and date line, then reading time. */
function PostMeta({ post }: { post: Post }) {
  return (
    <p className="m-0 flex flex-wrap items-center gap-x-2 font-body text-body-s text-[var(--color-text-text-subtle)]">
      <span className="font-semibold text-[var(--color-text-text)]">{post.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden>·</span>
      <span>{post.minutes} min read</span>
    </p>
  );
}

/** A post as a card: cover, meta, title (the link), excerpt. The whole card is clickable through the title's link. */
function PostCard({ post, large }: { post: Post; large?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col gap-4">
      <img src={post.cover} alt="" loading="lazy" className={cn('aspect-[3/2] w-full object-cover transition-opacity group-hover:opacity-90', rounded)} />
      <PostMeta post={post} />
      <h3 className={cn('m-0 font-heading text-balance text-[var(--color-text-text)]', large ? 'text-heading-xl' : 'text-heading-xs')}>
        {/* The title is the one link; its ::after stretches over the card. */}
        <a href={`#${post.id}`} className="text-inherit no-underline after:absolute after:inset-0 hover:underline focus-visible:underline">
          {post.title}
        </a>
      </h3>
      <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{post.excerpt}</p>
    </article>
  );
}

/* 1 · Cards + filter chips ---------------------------------------------------- */

const CATEGORIES = ['All', 'Guides', 'Product', 'Stories'] as const;

/**
 * The most common blog block (10 of 57): three columns of cards and chips by
 * category above them; the count is announced when it changes.
 */
export const CardsWithFilters: Story = {
  name: '1 · Cards and filter chips',
  render: function Render() {
    const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
    const shown = POSTS.filter((p) => cat === 'All' || p.category === cat);
    return (
      <Block>
        {(id) => (
          <div className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead title={<span id={id}>From the blog</span>} description="Guides, product notes and stories from people who save a lot." />
              <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <Chip key={c} toggleable size="lg" pressed={cat === c} onPressedChange={() => setCat(c)}>
                    {c}
                  </Chip>
                ))}
              </div>
            </div>
            <p role="status" className="sr-only">
              {shown.length} posts
            </p>
            <ul role="list" className="m-0 grid list-none gap-x-6 gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <li key={p.id}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Stories' }));
    await expect(c.getByRole('status')).toHaveTextContent('2 posts');
    await userEvent.click(c.getByRole('button', { name: 'All' }));
    await expect(c.getByRole('status')).toHaveTextContent(`${POSTS.length} posts`);
  },
};

/* 2 · Featured post + list --------------------------------------------------------- */

/**
 * One post leads, the rest follow as a list (7 of 57): the newest or most
 * important large on the start side, four short entries on the end side.
 */
export const FeaturedAndList: Story = {
  name: '2 · Featured post and a list',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Latest</span>} />
          <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <PostCard post={POSTS[0]!} large />
            <ul role="list" className="m-0 flex list-none flex-col p-0">
              {POSTS.slice(1, 5).map((p) => (
                <li key={p.id} className="border-b border-solid border-x-0 border-t-0 border-[var(--color-border-border-subtle)] py-5 first:pt-0 last:border-b-0">
                  <article className="group relative grid grid-cols-[1fr_6rem] gap-4 sm:grid-cols-[1fr_8rem]">
                    <div className="flex flex-col gap-2">
                      <PostMeta post={p} />
                      <h3 className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">
                        <a href={`#${p.id}`} className="text-inherit no-underline after:absolute after:inset-0 hover:underline focus-visible:underline">
                          {p.title}
                        </a>
                      </h3>
                    </div>
                    <img src={p.cover} alt="" loading="lazy" className={cn('aspect-square w-full object-cover', rounded)} />
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Text list: title, date ------------------------------------------------------------ */

/**
 * No pictures (5 of 57): a quiet list of titles and dates, for a changelog
 * or a writer's notes. Each row is one link; the date sits at the end.
 */
export const TextList: Story = {
  name: '3 · Text list',
  render: () => (
    <Block>
      {(id) => (
        <div className="mx-auto flex max-w-[56rem] flex-col gap-8">
          <SectionHead title={<span id={id}>Notes</span>} description="Short pieces on reading, saving and finding things again." />
          <ul role="list" className="m-0 flex list-none flex-col p-0">
            {POSTS.map((p) => (
              <li key={p.id} className="border-t border-solid border-x-0 border-b-0 border-[var(--color-border-border-subtle)] last:border-b">
                <a href={`#${p.id}`} className="group flex flex-col gap-1 py-5 text-inherit no-underline sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <span className="font-heading text-heading-s text-[var(--color-text-text)] group-hover:underline group-focus-visible:underline">{p.title}</span>
                  <time dateTime={p.date} className="shrink-0 font-body text-body-m tabular-nums text-[var(--color-text-text-subtle)]">
                    {formatDate(p.date)}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · Heading left, posts right ------------------------------------------------------------ */

/**
 * The section's heading and a way to the whole blog on the start side,
 * three posts on the end side (3 of 57): for the end of a landing page.
 */
export const HeadingLeft: Story = {
  name: '4 · Heading left, posts right',
  render: () => (
    <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      {(id) => (
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6 lg:sticky lg:top-24 lg:self-start">
            <Badge tone="primary">Blog</Badge>
            <SectionHead title={<span id={id}>Read better, save less</span>} description="A post every week on keeping a library you actually use." />
            <Button asChild appearance="outlined" rightIcon={<ArrowRight />}>
              <a href="#blog">All posts</a>
            </Button>
          </div>
          <ul role="list" className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <li key={p.id}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};
