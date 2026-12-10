import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { Badge } from './badge';
import { Carousel, CarouselContent, CarouselIndicators, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from './carousel';
import { carouselGuidelines } from './carousel.guidelines';
import { StatusDot } from './status-dot';

const meta: Meta<typeof Carousel> = {
  title: 'Layout/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: { guidelines: carouselGuidelines },
};
export default meta;
type Story = StoryObj<typeof Carousel>;

const TEMPLATES = ['Classic', 'Mosaic', 'Story', 'Portfolio'];
const STUDIOS = ['Helios Studio', 'Selene Weddings', 'Eos Portraits', 'Phoebe Light Lab', 'Studio L4'];
const ALBUMS = ['Golden hour', 'Blue hour', 'First light', 'Moonrise over Othrys', 'Wide-shining'];
const PLANS = ['Starter', 'Pro', 'Scale'];
const RELEASES = ['v2.4.0', 'v2.3.1', 'v2.3.0'];
const FEATURES = [
  { caption: 'See across everything', bg: 'var(--color-bg-info-bg-info-subtle)' },
  { caption: 'Set deadlines with ease', bg: 'var(--color-bg-primary-bg-primary-subtle)' },
  { caption: 'Weigh up your options', bg: 'var(--color-bg-warning-bg-warning-subtle)' },
  { caption: 'Ship it on Friday', bg: 'var(--color-bg-success-bg-success-subtle)' },
];

const CARD = 'rounded-[var(--size-border-radius-border-radius-2xl)] border border-[var(--color-border-border)] bg-[var(--color-bg-surface-bg-surface)]';

function Tile({ label }: { label: string }) {
  return (
    <div className={`flex h-44 items-center justify-center ${CARD} px-12`}>
      <span className="font-body text-body-s font-medium text-[var(--color-text-text)]">{label}</span>
    </div>
  );
}

function Templates({ indicators = false }: { indicators?: boolean }) {
  return (
    <Carousel aria-label="Featured templates" className="mx-auto w-full max-w-md">
      <CarouselContent>
        {TEMPLATES.map((name, i) => (
          <CarouselItem key={name} aria-label={`${i + 1} of ${TEMPLATES.length}`}>
            <Tile label={name} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      {indicators && <CarouselIndicators className="mt-3" />}
    </Carousel>
  );
}

/** One slide at a time with arrows; each slide says where it is. */
export const Default: Story = { render: () => <Templates /> };

/** Several cards in view: two, three from the large breakpoint. */
export const SeveralPerView: Story = {
  render: () => (
    <Carousel aria-label="Studios" className="w-full">
      <CarouselContent>
        {STUDIOS.map((name) => (
          <CarouselItem key={name} className="basis-1/2 lg:basis-1/3">
            <div className={`${CARD} px-12 py-4`}>
              <p className="font-body text-body-s font-medium text-[var(--color-text-text)]">Studio</p>
              <p className="mt-1 font-body text-body-xs text-[var(--color-text-text-subtler)]">{name}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

/** Up and down, two albums in view. */
export const UpAndDown: Story = {
  render: () => (
    <Carousel aria-label="Recent albums" orientation="vertical" className="mx-auto w-full max-w-sm">
      <CarouselContent className="h-64">
        {ALBUMS.map((name) => (
          <CarouselItem key={name} className="basis-1/2">
            <div className={`flex h-full items-center justify-center ${CARD} px-4`}>
              <span className="font-body text-body-s text-[var(--color-text-text)]">{name}</span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

/** After the last slide comes the first again: both arrows always work. */
export const Wraparound: Story = {
  render: () => (
    <Carousel aria-label="Plans" opts={{ loop: true }} className="mx-auto w-full max-w-md">
      <CarouselContent>
        {PLANS.map((name, i) => (
          <CarouselItem key={name} aria-label={`${i + 1} of ${PLANS.length}`}>
            <Tile label={name} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

function Counter() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap() + 1);
    update();
    api.on('select', update);
    return () => {
      api.off('select', update);
    };
  }, [api]);
  return (
    <div className="mx-auto w-full max-w-md">
      <Carousel aria-label="Release notes" setApi={setApi}>
        <CarouselContent>
          {RELEASES.map((v, i) => (
            <CarouselItem key={v} aria-label={`${i + 1} of ${RELEASES.length}`}>
              <div className={`flex h-44 items-center justify-center ${CARD} px-12 flex-col gap-2`}>
                <Badge tone="success">
                  <StatusDot tone="success" />
                  Released
                </Badge>
                <span className="font-mono text-body-s text-[var(--color-text-text)]">{v}</span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p aria-live="polite" className="mt-3 text-center font-body text-body-xs text-[var(--color-text-text-subtler)]">
        Slide {current} of {RELEASES.length}
      </p>
    </div>
  );
}

/** A live "Slide 1 of 3" line under the carousel, from the carousel's API. */
export const SlideNumber: Story = { render: () => <Counter /> };

/** Dots under the slides jump straight to one. */
export const WithIndicators: Story = { render: () => <Templates indicators /> };

/** The current slide in the middle, neighbours smaller, dimmer and turned away. */
export const Peek: Story = {
  render: () => (
    <Carousel aria-label="Features" peek className="mx-auto w-full max-w-lg">
      <CarouselContent>
        {FEATURES.map((f, i) => (
          <CarouselItem key={f.caption} aria-label={`${i + 1} of ${FEATURES.length}`} className="basis-[72%]">
            <div
              className="flex h-72 flex-col justify-end rounded-[var(--size-border-radius-border-radius-3xl)] border border-solid border-[var(--color-border-border-subtle)] p-5 shadow-elevation-sm"
              style={{ background: f.bg }}
            >
              <span className="w-fit rounded-full bg-[var(--color-bg-surface-bg-surface)] px-3 py-1 font-body text-body-s text-[var(--color-text-text)]">{f.caption}</span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselIndicators className="mt-4" />
    </Carousel>
  ),
};

/** Next twice lands on slide 3; at the start Previous is disabled. */
export const TestInteractions: Story = {
  render: () => <Templates />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Previous slide' })).toBeDisabled();
    const next = canvas.getByRole('button', { name: 'Next slide' });
    await userEvent.click(next);
    await userEvent.click(next);
    await expect(canvas.getByRole('group', { name: '3 of 4' })).not.toHaveAttribute('inert');
  },
};
