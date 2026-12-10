'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { useDirection } from '@radix-ui/react-direction';
import { ArrowLeft, ArrowRight } from 'iconoir-react';
import { Button } from './button';
import { cn } from '../../lib/utils';
import { useTheyaI18n } from '../../lib/i18n';
import { useMediaQuery } from './use-media-query';

export type CarouselApi = UseEmblaCarouselType[1];
type EmblaOptions = Parameters<typeof useEmblaCarousel>[0];
type EmblaPlugins = Parameters<typeof useEmblaCarousel>[1];

export interface CarouselProps extends Omit<ComponentProps<'div'>, 'dir'> {
  /** Embla options: align, loop, slidesToScroll… */
  opts?: EmblaOptions;
  plugins?: EmblaPlugins;
  /** Default horizontal. */
  orientation?: 'horizontal' | 'vertical';
  /** Receive the Embla API, e.g. for your own controls. */
  setApi?: (api: NonNullable<CarouselApi>) => void;
  /**
   * The current slide sits in the centre and its neighbours show at the
   * edges, smaller, dimmer and slightly turned away. Give slides a basis
   * under 100 %. Centre-aligned unless opts say otherwise.
   */
  peek?: boolean;
}

interface CarouselContextValue {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: CarouselApi;
  orientation: 'horizontal' | 'vertical';
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  snapCount: number;
  rootRef: RefObject<HTMLDivElement | null>;
  peek: boolean;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

/** The carousel's state and controls, for parts you build yourself. */
export function useCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) throw new Error('useCarousel must be used inside <Carousel>');
  return ctx;
}

/** Move focus to the carousel region if it is inside `el` (or `el` is about to stop being focusable). */
function rescueFocus(root: HTMLElement | null, el: Element | null) {
  if (root && el && el.contains(document.activeElement)) root.focus();
}

export function Carousel({
  opts,
  plugins,
  orientation = 'horizontal',
  setApi,
  peek = false,
  className,
  children,
  'aria-label': ariaLabel,
  onKeyDownCapture,
  ...props
}: CarouselProps) {
  const { t } = useTheyaI18n();
  const dir = useDirection();
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const rootRef = useRef<HTMLDivElement>(null);

  const [carouselRef, api] = useEmblaCarousel(
    {
      // Slides line up from the start edge; peek centres the current one.
      align: peek ? ('center' as const) : ('start' as const),
      ...opts,
      axis: orientation === 'horizontal' ? 'x' : 'y',
      direction: orientation === 'horizontal' ? dir : 'ltr',
      // Embla scrolls with script, so CSS can't switch it off.
      ...(reduced ? { duration: 0 } : null),
    },
    plugins,
  );

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  // Slides out of view leave the tab order and the reading order. Measured
  // directly (at least half of the slide inside the viewport) rather than
  // through Embla's observer, which reports late and counts slivers.
  const syncInView = useCallback((embla: NonNullable<CarouselApi>) => {
    const viewport = embla.rootNode().getBoundingClientRect();
    const horizontal = embla.internalEngine().options.axis === 'x';
    embla.slideNodes().forEach((node) => {
      const r = node.getBoundingClientRect();
      const size = horizontal ? r.width : r.height;
      const overlap = horizontal
        ? Math.min(r.right, viewport.right) - Math.max(r.left, viewport.left)
        : Math.min(r.bottom, viewport.bottom) - Math.max(r.top, viewport.top);
      // inert takes it out of the tab order; aria-hidden as well, since not
      // every accessibility tree treats inert content as hidden.
      if (size > 0 && overlap >= size / 2 - 1) {
        node.removeAttribute('inert');
        node.removeAttribute('aria-hidden');
      } else {
        rescueFocus(rootRef.current, node);
        node.setAttribute('inert', '');
        node.setAttribute('aria-hidden', 'true');
      }
    });
  }, []);

  // Peek: each slide gets its distance from the snap point (0 = current,
  // 1 = a neighbour or further) and which side it is on; the slide's own
  // classes turn that into scale, dimming and a slight turn away.
  const peekFrame = useCallback(
    (embla: NonNullable<CarouselApi>) => {
      if (!peek) return;
      const progress = embla.scrollProgress();
      const snaps = embla.scrollSnapList();
      const step = snaps.length > 1 ? Math.abs(snaps[1] - snaps[0]) : 1;
      embla.slideNodes().forEach((node, i) => {
        const snap = snaps[Math.min(i, snaps.length - 1)] ?? 0;
        const distance = Math.min(1, Math.abs(snap - progress) / (step || 1));
        const side = Math.sign(snap - progress) * (dir === 'rtl' ? -1 : 1);
        node.style.setProperty('--peek', String(Math.round(distance * 1000) / 1000));
        node.style.setProperty('--peek-dir', String(side));
      });
    },
    [peek, dir],
  );

  const onSelect = useCallback((embla: NonNullable<CarouselApi>) => {
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
    setSelectedIndex(embla.selectedScrollSnap());
    setSnapCount(embla.scrollSnapList().length);
  }, []);

  useEffect(() => {
    if (!api) return;
    setApi?.(api);
    onSelect(api);
    syncInView(api);
    peekFrame(api);
    // Layout may still be settling on the first frames (fonts, images, flex):
    // measure again once it has.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => syncInView(api));
    });
    const inView = () => syncInView(api);
    const frame = () => peekFrame(api);
    api.on('select', onSelect).on('reInit', onSelect).on('settle', inView).on('select', inView).on('reInit', inView).on('resize', inView).on('slidesInView', inView);
    api.on('scroll', frame).on('reInit', frame);
    return () => {
      cancelAnimationFrame(raf);
      api.off('select', onSelect).off('reInit', onSelect).off('settle', inView).off('select', inView).off('reInit', inView).off('resize', inView).off('slidesInView', inView);
      api.off('scroll', frame).off('reInit', frame);
    };
  }, [api, setApi, onSelect, syncInView, peekFrame]);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDownCapture?.(event);
    if (event.defaultPrevented) return;
    const horizontal = orientation === 'horizontal';
    // Horizontal keys follow the reading direction: in RTL, Left is forward.
    const back = horizontal ? (dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft') : 'ArrowUp';
    const forward = horizontal ? (dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight') : 'ArrowDown';
    if (event.key === back) {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === forward) {
      event.preventDefault();
      scrollNext();
    }
  };

  return (
    <CarouselContext.Provider
      value={{ carouselRef, api, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext, selectedIndex, snapCount, rootRef, peek }}
    >
      <div
        ref={rootRef}
        data-slot="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel ?? t.carouselNav.label}
        tabIndex={0}
        onKeyDownCapture={handleKeyDown}
        className={cn('relative rounded-[var(--size-border-radius-border-radius-2xl)] outline-none focus-visible:focus-ring', className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

/** The scrolling track. */
export function CarouselContent({ className, ...props }: ComponentProps<'div'>) {
  const { carouselRef, orientation } = useCarousel();
  return (
    <div ref={carouselRef} data-slot="carousel-content" className="h-full overflow-hidden">
      <div className={cn('flex', orientation === 'horizontal' ? '-ms-4' : '-mt-4 flex-col', className)} {...props} />
    </div>
  );
}

/** One slide. Pass aria-label (e.g. "2 of 6") when the position matters. */
export function CarouselItem({ className, ...props }: ComponentProps<'div'>) {
  const { orientation, peek } = useCarousel();
  return (
    <div
      data-slot="carousel-item"
      role="group"
      aria-roledescription="slide"
      className={cn(
        'min-w-0 shrink-0 grow-0',
        orientation === 'horizontal' ? 'ps-4' : 'pt-4',
        !peek && 'basis-full',
        peek &&
          'opacity-[calc(1-var(--peek,0)*0.45)] [transform:perspective(1000px)_rotateY(calc(var(--peek-dir,0)*var(--peek,0)*-14deg))_scale(calc(1-var(--peek,0)*0.14))] motion-reduce:[transform:scale(calc(1-var(--peek,0)*0.14))]',
        className,
      )}
      {...props}
    />
  );
}

type ArrowProps = ComponentProps<typeof Button>;

function useArrow(kind: 'prev' | 'next') {
  const ctx = useCarousel();
  const can = kind === 'prev' ? ctx.canScrollPrev : ctx.canScrollNext;
  const go = kind === 'prev' ? ctx.scrollPrev : ctx.scrollNext;
  const self = useRef<HTMLButtonElement | null>(null);
  // Reaching the end disables the arrow just pressed; a disabled button
  // drops focus, so hand it to the carousel region instead.
  useEffect(() => {
    if (!can && self.current && self.current === document.activeElement) ctx.rootRef.current?.focus();
  }, [can, ctx.rootRef]);
  return { ...ctx, can, go, self };
}

export function CarouselPrevious({ className, appearance = 'outlined', tone = 'secondary', size = 'xl', onClick, ...props }: ArrowProps) {
  const { t } = useTheyaI18n();
  const { orientation, can, go, self } = useArrow('prev');
  return (
    <Button
      ref={self}
      iconOnly
      appearance={appearance}
      tone={tone}
      size={size}
      data-slot="carousel-previous"
      aria-label={t.carouselNav.previous}
      disabled={!can}
      className={cn(
        'absolute z-10 rounded-full',
        orientation === 'horizontal' ? 'start-3 inset-y-0 my-auto' : 'left-1/2 top-3 -translate-x-1/2',
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) go();
      }}
      {...props}
    >
      <ArrowLeft className={orientation === 'horizontal' ? 'rtl:-scale-x-100' : 'rotate-90'} />
    </Button>
  );
}

export function CarouselNext({ className, appearance = 'outlined', tone = 'secondary', size = 'xl', onClick, ...props }: ArrowProps) {
  const { t } = useTheyaI18n();
  const { orientation, can, go, self } = useArrow('next');
  return (
    <Button
      ref={self}
      iconOnly
      appearance={appearance}
      tone={tone}
      size={size}
      data-slot="carousel-next"
      aria-label={t.carouselNav.next}
      disabled={!can}
      className={cn(
        'absolute z-10 rounded-full',
        orientation === 'horizontal' ? 'end-3 inset-y-0 my-auto' : 'left-1/2 bottom-3 -translate-x-1/2',
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) go();
      }}
      {...props}
    >
      <ArrowRight className={orientation === 'horizontal' ? 'rtl:-scale-x-100' : 'rotate-90'} />
    </Button>
  );
}

export interface CarouselIndicatorsProps extends ComponentProps<'div'> {
  /** on-dark: white dots for a photo or video background. */
  variant?: 'default' | 'on-dark';
}

/**
 * Dots that jump to a slide. A group of plain buttons, not tabs: there are
 * no tab panels here. The current dot is marked current, not selected.
 */
export function CarouselIndicators({ variant = 'default', className, ...props }: CarouselIndicatorsProps) {
  const { t } = useTheyaI18n();
  const { api, selectedIndex, snapCount } = useCarousel();
  const onDark = variant === 'on-dark';
  // One slide has nowhere to go: no dots.
  if (snapCount < 2) return null;
  return (
    <div data-slot="carousel-indicators" role="group" aria-label={t.carouselNav.slides} className={cn('flex items-center justify-center', className)} {...props}>
      {Array.from({ length: snapCount }, (_, i) => {
        const current = i === selectedIndex;
        return (
          // A 24 px tall hit area around each dot: 24×24 for a dot, 40×24 for the active pill (2.5.8).
          <button
            key={i}
            type="button"
            aria-label={t.carouselNav.goTo(i + 1)}
            aria-current={current ? 'true' : undefined}
            onClick={() => api?.scrollTo(i)}
            className="group flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-full px-2 outline-none focus-visible:focus-ring"
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-2 rounded-full transition-[width,background-color] duration-moderate ease-enter motion-reduce:transition-none',
                current ? 'w-6' : 'w-2',
                onDark
                  ? current
                    ? 'bg-[var(--color-icon-icon-on-dark)]'
                    : 'bg-[var(--color-bg-secondary-bg-secondary-on-dark)] group-hover:bg-[var(--color-bg-secondary-bg-secondary-on-dark-hover)]'
                  : current
                    ? 'bg-[var(--color-icon-icon-primary)]'
                    : // Dark theme uses the border token: it keeps 3:1 there.
                      'bg-[var(--color-icon-icon-subtler)] [[data-theme=dark]_&]:bg-[var(--color-border-border)] group-hover:bg-[var(--color-icon-icon-subtle)]',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
