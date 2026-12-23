import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { MediaStage } from './media-stage';
import { mediaStageGuidelines } from './media-stage.guidelines';
import { demoFilm, hasThemeFilms } from './demo-data';

const BG = 'asset-examples/backgrounds';
const VIDEO = 'asset-examples/video';

/** MediaStage — the first screen's media field: a picture, a video or slides, with Pause. */
const meta = {
  title: 'Patterns: Landing/MediaStage',
  component: MediaStage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: mediaStageGuidelines,
    docs: {
      description: {
        component:
          "The first screen's media field: full width, 4:5 on a phone and 21:9 from 768 px, 420 px to 78vh tall. A picture, a muted looping video or slides, with a caption on a dark scrim. Video and slides come with a visible Pause that stops all movement and is remembered; under reduced motion the stage starts paused.",
      },
    },
  },
  // Each story starts with no remembered pause.
  beforeEach: () => {
    try {
      localStorage.removeItem('theya-media-stage-paused');
    } catch {
      /* no storage */
    }
  },
} satisfies Meta<typeof MediaStage>;
export default meta;
type Story = StoryObj<typeof meta>;

const SLIDES = [
  { src: `${BG}/cream-silk-ribbons.webp`, alt: 'Cream silk ribbons' },
  { src: `${BG}/orange-paper-waves.webp`, alt: 'Orange paper waves' },
  { src: `${BG}/olive-blur.webp`, alt: 'Soft olive light' },
];

/** A still picture: no controls. */
export const Image: Story = {
  args: { image: { src: `${BG}/cream-silk-ribbons.webp`, alt: 'Cream silk ribbons' }, caption: 'Poured by hand in small batches.' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('button')).toBeNull();
  },
};

/** A muted, looping video with Pause. */
export const Video: Story = {
  args: { video: { src: `${VIDEO}/silk-slow-zoom.mp4`, poster: `${VIDEO}/silk-slow-zoom-poster.jpg` }, caption: 'The workshop, Sofia.' },
  // In a theme with its own films (lime, iris), its film (demoFilm); elsewhere the cream silk of the args.
  render: (args, { globals }) => <MediaStage {...args} video={hasThemeFilms(globals.brand) ? demoFilm(globals.brand) : args.video} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const stage = canvasElement.querySelector('[data-slot=media-stage]') as HTMLElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const button = canvas.getByRole('button', { name: reduced ? 'Play' : 'Pause' });
    await userEvent.click(button);
    await waitFor(() => expect(stage).toHaveAttribute('data-paused', reduced ? 'false' : 'true'));
    // Remembered for the next page.
    await expect(localStorage.getItem('theya-media-stage-paused')).toBe(reduced ? '0' : '1');
    if (!reduced) await waitFor(() => expect((canvasElement.querySelector('video') as HTMLVideoElement).paused).toBe(true));
  },
};

/** Slides, one every 6 s, with dots and Pause. */
export const Slides: Story = {
  args: { slides: SLIDES, caption: 'Winter collection' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dots = canvas.getAllByRole('button', { name: /Go to slide/ });
    await expect(dots).toHaveLength(3);
    await userEvent.click(dots[1]);
    await expect(dots[1]).toHaveAttribute('aria-current', 'true');
    // Only the shown slide is in the accessibility tree.
    await expect(canvas.getAllByRole('img')).toHaveLength(1);
    await expect(canvas.getByRole('img')).toHaveAccessibleName('Orange paper waves');
  },
};

/** The pause is remembered: a stage opened after a pause starts paused. */
export const RememberedPause: Story = {
  args: { slides: SLIDES },
  beforeEach: () => {
    try {
      localStorage.setItem('theya-media-stage-paused', '1');
    } catch {
      /* no storage */
    }
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(within(canvasElement).getByRole('button', { name: 'Play' })).toBeInTheDocument());
  },
};
