import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Pause, Play } from 'iconoir-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { DeviceFrame } from './device-frame';
import { SectionHead } from './feature-shared';

/**
 * Video blocks: the familiar schemes from Awwwards Elements 2026 (13 video
 * shots), 17.12. Catalogue: project doc claude/landing-block-schemes.md.
 * Nothing plays with sound on its own; a film that moves by itself stops
 * with a button (WCAG 2.2.2) and stays still under reduced motion. The demo
 * films are the abstract silk loops from asset-examples/video.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Video',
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

const film = (tone: string) => ({ src: `asset-examples/video/silk-slow-zoom-${tone}.mp4`, poster: `asset-examples/video/silk-slow-zoom-${tone}-poster.jpg` });
const rounded = 'rounded-[var(--size-border-radius-border-radius-5xl)]';

/** The round play mark on a poster: a real button, named with the film and its length. */
function PlayMark({ size = 'lg' }: { size?: 'md' | 'lg' }) {
  return (
    <span aria-hidden className={cn('grid place-items-center rounded-full bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-text-text)] shadow-[var(--shadow-elevation-lg)] transition-transform group-hover:scale-105', size === 'lg' ? 'size-20 [&_svg]:size-8' : 'size-12 [&_svg]:size-5')}>
      <Play className="translate-x-[2px] fill-current" />
    </span>
  );
}

/* 1 · Poster + play + caption ----------------------------------------------------- */

/**
 * One film on the page (4 of 13): a still and a play button; pressed, the
 * film plays in place with its own controls. A caption says what it is.
 */
export const PosterAndPlay: Story = {
  name: '1 · Poster and play',
  render: function Render() {
    const [playing, setPlaying] = useState(false);
    const { src, poster } = film('blue');
    return (
      <Block>
        {(id) => (
          <div className="flex flex-col items-center gap-10">
            <SectionHead align="center" title={<span id={id}>Daybook in 70 seconds</span>} description="From a messy folder to a library you can search." />
            <figure className="m-0 flex w-full max-w-[64rem] flex-col gap-3">
              <div className={cn('relative aspect-video w-full overflow-hidden bg-[var(--color-bg-neutral-bg-neutral-subtler)]', rounded)}>
                {playing ? (
                  <video src={src} poster={poster} controls autoPlay playsInline className="size-full object-cover" aria-label="Daybook in 70 seconds" />
                ) : (
                  <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 grid cursor-pointer place-items-center border-0 bg-transparent p-0" aria-label="Play: Daybook in 70 seconds, 1:10">
                    <img src={poster} alt="" className="absolute inset-0 size-full object-cover" />
                    <span className="relative">
                      <PlayMark />
                    </span>
                  </button>
                )}
              </div>
              <figcaption className="font-body text-body-s text-[var(--color-text-text-subtle)]">1:10 · No sound needed: every step is on screen with captions.</figcaption>
            </figure>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await expect(c.getByRole('button', { name: /Play: Daybook in 70 seconds/ })).toBeVisible();
  },
};

/* 2 · Video library grid --------------------------------------------------------------- */

const LIBRARY = [
  { id: 'import', title: 'Import from any browser', length: '1:42', tone: 'blue' },
  { id: 'rules', title: 'Folders that sort themselves', length: '2:15', tone: 'violet' },
  { id: 'search', title: 'Search by a word you remember', length: '0:58', tone: 'teal' },
  { id: 'share', title: 'Share a folder with your team', length: '1:30', tone: 'orange' },
  { id: 'phone', title: 'Save from your phone', length: '0:45', tone: 'lime' },
  { id: 'export', title: 'Export everything and leave', length: '0:40', tone: 'slate' },
];

/**
 * Many short films (1 of 13): a grid of posters with the length on each;
 * one opens in a dialog that plays it, and closing returns to the card.
 */
export const Library: Story = {
  name: '2 · Video library',
  render: function Render() {
    const [open, setOpen] = useState<(typeof LIBRARY)[number]>();
    // The dialog opens without a Trigger, so it hands focus back to the card that opened it.
    const opener = useRef<HTMLButtonElement | null>(null);
    return (
      <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
        {(id) => (
          <div className="flex flex-col gap-10">
            <SectionHead title={<span id={id}>Learn Daybook in short films</span>} description="Six films, none longer than two and a half minutes." />
            <ul role="list" className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {LIBRARY.map((v) => (
                <li key={v.id}>
                  <button type="button" onClick={(e) => ((opener.current = e.currentTarget), setOpen(v))} className="group flex w-full cursor-pointer flex-col gap-3 border-0 bg-transparent p-0 text-start">
                    <span className={cn('relative grid aspect-video w-full place-items-center overflow-hidden', 'rounded-[var(--size-border-radius-border-radius-3xl)]')}>
                      <img src={film(v.tone).poster} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                      <span className="relative">
                        <PlayMark size="md" />
                      </span>
                      <span className="absolute end-3 bottom-3 rounded-[var(--size-border-radius-border-radius-md)] bg-[color-mix(in_oklab,black_70%,transparent)] px-2 py-0.5 font-body text-body-s font-semibold tabular-nums text-white">{v.length}</span>
                    </span>
                    <span className="font-heading text-heading-xs text-[var(--color-text-text)] group-hover:underline">{v.title}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(undefined)}>
              <DialogContent className="max-w-[56rem]" onCloseAutoFocus={(e) => (e.preventDefault(), opener.current?.focus())}>
                <DialogHeader>
                  <DialogTitle>{open?.title}</DialogTitle>
                  <DialogDescription>{open?.length}</DialogDescription>
                </DialogHeader>
                {open && (
                  <video src={film(open.tone).src} poster={film(open.tone).poster} controls playsInline className="aspect-video w-full rounded-[var(--size-border-radius-border-radius-xl)] object-cover" />
                )}
              </DialogContent>
            </Dialog>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    const card = c.getByRole('button', { name: /Folders that sort themselves/ });
    await userEvent.click(card);
    const dialog = await within(document.body).findByRole('dialog', { name: 'Folders that sort themselves' });
    await expect(dialog).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(card).toHaveFocus());
  },
};

/* 3 · Video inside a device ------------------------------------------------------------- */

/**
 * The product moving inside a phone (1 of 13): a silent loop that starts
 * on its own, with a Pause button beside it (WCAG 2.2.2); under reduced
 * motion it waits on its first frame until Play.
 */
export const InADevice: Story = {
  name: '3 · Video in a device',
  render: function Render() {
    const ref = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    useEffect(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) ref.current?.play().then(() => setPlaying(true), () => setPlaying(false));
    }, []);
    const toggle = () => {
      const v = ref.current;
      if (!v) return;
      if (v.paused) v.play().then(() => setPlaying(true), () => undefined);
      else {
        v.pause();
        setPlaying(false);
      }
    };
    const { src, poster } = film('violet');
    return (
      <Block>
        {(id) => (
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start gap-6">
              <SectionHead title={<span id={id}>Save from anywhere on your phone</span>} description="Share any page to Daybook: it is saved whole, sorted and searchable before you put the phone down." />
              <Button appearance="outlined" leftIcon={playing ? <Pause /> : <Play />} onClick={toggle}>
                {playing ? 'Pause the film' : 'Play the film'}
              </Button>
            </div>
            <DeviceFrame type="phone" className="mx-auto w-full max-w-[18rem]">
              <video ref={ref} src={src} poster={poster} muted loop playsInline aria-hidden className="size-full object-cover" />
            </DeviceFrame>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    // The test runner works with reduced motion: the film waits until Play.
    await expect(c.getByRole('button', { name: /Play the film|Pause the film/ })).toBeVisible();
  },
};
