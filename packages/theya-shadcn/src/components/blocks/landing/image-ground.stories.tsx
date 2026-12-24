import type { Meta, StoryObj } from '@storybook/react';
import { expect } from '@storybook/test';
import { Button } from '../../ui/button';
import { ImageGround } from './image-ground';
import { imageGroundGuidelines } from './image-ground.guidelines';
import { SectionPanel } from './section-panel';

const BG = 'asset-examples/backgrounds';

const meta: Meta<typeof ImageGround> = {
  title: 'Patterns: Landing/ImageGround',
  component: ImageGround,
  tags: ['autodocs'],
  parameters: { guidelines: imageGroundGuidelines, layout: 'fullscreen' },
  args: { src: `${BG}/silver-mist.webp`, tint: 'none', tintOpacity: 40, opacity: 100, flip: 'none', mirrorInRtl: false },
  argTypes: {
    tint: { control: 'inline-radio', options: ['none', 'primary', 'deep', 'surface', 'scrim'] },
    flip: { control: 'inline-radio', options: ['none', 'x', 'y', 'both'] },
    tintOpacity: { control: { type: 'range', min: 0, max: 90, step: 10 } },
    size: { control: 'inline-radio', options: ['cover', 'contain'] },
    opacity: { control: { type: 'range', min: 0, max: 100, step: 5 } },
  },
};
export default meta;
type Story = StoryObj<typeof ImageGround>;

function Copy() {
  return (
    <div className="container-display flex flex-col gap-6">
      <h2 className="m-0 max-w-[16ch] font-landing text-heading-3xl">Plan the week in one place</h2>
      <p className="m-0 max-w-[48ch] text-body-l">One list for the tasks, one for the notes, and the week laid out on a single screen.</p>
      <Button size="xl" className="self-start">
        Start free
      </Button>
    </div>
  );
}

/** Playground: every control on one picture. The picture is light, so the panel's content is light-theme (`contentTheme="light"`) in either site theme. */
export const Playground: Story = {
  render: (args) => (
    <SectionPanel contentTheme="light" shape="bleed" image={args.src} imageGround={args}>
      <Copy />
    </SectionPanel>
  ),
};

/** `deep`: the primary mixed with black over the picture, tone in tone — the ground for white text (`contentTheme="dark"`). */
export const DeepTintForWhiteText: Story = {
  args: { src: `${BG}/graphite-lines.webp`, tint: 'deep', tintOpacity: 50 },
  render: (args) => (
    <SectionPanel contentTheme="dark" shape="bleed" image={args.src} imageGround={args}>
      <Copy />
    </SectionPanel>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot=image-ground-tint]')).not.toBeNull();
    await expect(canvasElement.querySelector('[data-slot=image-ground]')).toHaveAttribute('aria-hidden');
  },
};

/** A light veil: the picture at 45% over the light surface, for dark text — in either site theme (`contentTheme="light"`). */
export const VeilForDarkText: Story = {
  args: { src: `${BG}/glass-blocks-right.webp`, opacity: 45 },
  render: (args) => (
    <SectionPanel contentTheme="light" shape="bleed" image={args.src} imageGround={args}>
      <Copy />
    </SectionPanel>
  ),
};

/** A light island in a dark page: the text keeps its light-theme (dark) color. */
export const LightContentInDarkPage: Story = {
  args: { src: `${BG}/silver-mist.webp` },
  render: (args) => (
    <div data-theme="dark" className="bg-[var(--color-bg-surface-bg-surface)] py-8">
      <SectionPanel contentTheme="light" shape="bleed" image={args.src} imageGround={args}>
        <Copy />
      </SectionPanel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const heading = canvasElement.querySelector('h2') as HTMLElement;
    const [r, g, b] = getComputedStyle(heading).color.match(/[\d.]+/g)!.map(Number);
    // Dark text: every channel well under the middle.
    await expect(Math.max(r, g, b)).toBeLessThan(100);
  },
};

/** One file, four compositions: none, x, y, both. */
export const Flips: Story = {
  args: { src: `${BG}/glass-blocks-right.webp`, opacity: 100 },
  render: (args) => (
    <div className="grid gap-4 p-4 md:grid-cols-2">
      {(['none', 'x', 'y', 'both'] as const).map((flip) => (
        <div key={flip} className="relative isolate h-48 overflow-hidden rounded-[var(--size-border-radius-border-radius-3xl)]">
          <ImageGround {...args} flip={flip} />
          <p className="m-3 inline-block rounded-[var(--size-border-radius-border-radius-md)] bg-[var(--color-bg-surface-bg-surface)] px-2 py-1 font-mono text-body-s">
            flip=&quot;{flip}&quot;
          </p>
        </div>
      ))}
    </div>
  ),
};

/** `fill="edge"`: the object at the ground's full height on the end side; its outer column of pixels is drawn out to the start, so the studio field continues behind the text. */
export const ObjectOnEdgeField: Story = {
  args: { src: `${BG}/glass-rings-object.webp`, size: 'contain', fill: 'edge', position: 'right -15cqw center' },
  render: (args) => (
    // A white studio field: light in the dark site theme too, so dark text.
    <SectionPanel contentTheme="light" shape="bleed" image={args.src} imageGround={args}>
      <div className="container-display flex flex-col gap-6">
        <h2 className="m-0 max-w-[12ch] font-landing text-heading-3xl">
          {/* Keep "in" with its phrase: no preposition left hanging at a line end. */}
          Plan the week <span className="whitespace-nowrap">in one place</span>
        </h2>
        <p className="m-0 max-w-[32ch] text-body-l">One list for the tasks, one for the notes, and the week on a single screen.</p>
        <Button size="xl" className="self-start">
          Start free
        </Button>
      </div>
    </SectionPanel>
  ),
};
