'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, Pause, Play } from 'iconoir-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';
import { Carousel, CarouselContent, CarouselIndicators, CarouselItem, type CarouselApi } from '../ui/carousel';
import { useReducedMotion } from '../ui/use-in-view';
import { SignInForm, type SignInFormProps } from './sign-in-form';
import { useTheyaI18n } from '../../lib/i18n';

export interface SignInFormSplitSlide {
  src: string;
  /** Empty for a purely decorative image. */
  alt?: string;
  /**
   * Colour of the short shade behind the text on this slide. Pick a deep step
   * of the slide's own hue (e.g. var(--color-purple-purple-800)) so it reads as
   * part of the photo, not a grey film. Default slate 900.
   */
  tint?: string;
}

export interface SignInFormSplitProps extends SignInFormProps {
  slides: SignInFormSplitSlide[];
  /** Line over the image, above the dots. */
  tagline?: ReactNode;
  /** Mark in the top corner of the image. */
  logo?: ReactNode;
  /** Link back, e.g. to the marketing site. Hidden without an address. */
  backHref?: string;
  backLabel?: string;
  /** Milliseconds between slides, or false for no autoplay. */
  autoplayInterval?: number | false;
}

// "Glass" controls on the photo: white text and icon on a dark film, so the label
// keeps 4.5:1 even on a bright image (1.4.3).
const ON_PHOTO =
  'border-[var(--color-border-border-on-dark)] bg-[color-mix(in_srgb,var(--color-slate-slate-900)_60%,transparent)] text-[var(--color-text-text-on-dark)] backdrop-blur-sm hover:bg-[color-mix(in_srgb,var(--color-slate-slate-900)_72%,transparent)] [&_svg]:text-[var(--color-icon-icon-on-dark)]! focus-visible:focus-ring-on-primary!';

/** Wide two-column sign-in: a full-height photo or carousel on the left, SignInForm (no card) on the right. */
export function SignInFormSplit({
  slides,
  tagline,
  logo,
  backHref,
  backLabel,
  autoplayInterval = 6000,
  appName = 'Aether',
  className,
  ...formProps
}: SignInFormSplitProps) {
  const T = useTheyaI18n().t.apps.signIn;
  const [api, setApi] = useState<CarouselApi>();
  const [stopped, setStopped] = useState(false);
  const holds = useRef({ pointer: false, focus: false });
  const reducedMotion = useReducedMotion();
  // The pause button exists whenever the panel is set to autoplay; reduced motion only keeps the timer off.
  const autoplays = slides.length > 1 && autoplayInterval !== false;
  const hasTop = Boolean(logo || backHref);

  // Autoplay wraps from the last slide back to the first (the carousel loops);
  // it waits while the panel is hovered or focused, and stops for good via the button (2.2.2).
  useEffect(() => {
    if (!api || !autoplays || stopped || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!holds.current.pointer && !holds.current.focus) api.scrollNext();
    }, autoplayInterval as number);
    return () => window.clearInterval(timer);
  }, [api, autoplays, stopped, reducedMotion, autoplayInterval]);

  const panelName = typeof tagline === 'string' ? tagline : T.highlights;

  return (
    <div
      className={cn(
        'flex w-full max-w-[73.75rem] overflow-hidden rounded-[var(--size-border-radius-border-radius-3xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]',
        className,
      )}
    >
      {/* Hidden below md: next to a phone-sized form there is no room for it. */}
      <div
        className="relative hidden w-1/2 shrink-0 overflow-hidden md:block"
        onPointerEnter={() => (holds.current.pointer = true)}
        onPointerLeave={() => (holds.current.pointer = false)}
        onFocus={() => (holds.current.focus = true)}
        onBlur={() => (holds.current.focus = false)}
      >
        <Carousel setApi={setApi} opts={{ loop: true }} aria-label={panelName} className="h-full rounded-none outline-none">
          <CarouselContent className="ms-0 h-full">
            {slides.map((slide, i) => (
              <CarouselItem
                key={slide.src}
                className="relative h-full ps-0"
                aria-label={T.slide(i + 1, slides.length)}
                style={{ '--slide-tint': slide.tint ?? 'var(--color-slate-slate-900)' } as CSSProperties}
              >
                <img src={slide.src} alt={slide.alt ?? ''} className="h-full w-full object-cover" />
                {/* Shades only as tall as the text they sit behind: dense at the tagline, fading upward. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--slide-tint)_85%,transparent),color-mix(in_srgb,var(--slide-tint)_75%,transparent)_45%,transparent)]"
                />
                {hasTop && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--slide-tint)_80%,transparent),color-mix(in_srgb,var(--slide-tint)_62%,transparent)_45%,transparent)]"
                  />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          {hasTop && (
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-6">
              {logo}
              {backHref && (
                <Button appearance="outlined" tone="secondary" size="md" asChild className={ON_PHOTO} rightIcon={<ArrowRight className="rtl:-scale-x-100" />}>
                  <a href={backHref}>{backLabel ?? T.backToSite}</a>
                </Button>
              )}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 p-8">
            {tagline && <p className="text-center font-body text-heading-m font-normal text-[var(--color-text-text-on-dark)]">{tagline}</p>}
            <div className="flex items-center gap-3">
              <CarouselIndicators variant="on-dark" />
              {autoplays && (
                // The name says the action; no pressed state.
                <Button
                  appearance="outlined"
                  tone="secondary"
                  size="md"
                  iconOnly
                  aria-label={stopped ? T.play : T.pause}
                  onClick={() => setStopped((s) => !s)}
                  className={ON_PHOTO}
                  leftIcon={stopped ? <Play /> : <Pause />}
                />
              )}
            </div>
          </div>
        </Carousel>
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-center p-4 sm:p-8 md:p-12">
        <SignInForm appName={appName} card={false} {...formProps} />
      </div>
    </div>
  );
}
