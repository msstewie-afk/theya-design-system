'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Pause, Play } from 'iconoir-react';
import { Button } from '../../ui/button';
import { useMediaQuery } from '../../ui/use-media-query';
import { useTheyaI18n } from '../../../lib/i18n';
import { remember } from '../../../lib/remember';
import { cn } from '../../../lib/utils';

export interface MediaStageSlide {
  src: string;
  /** Describe the picture when it carries meaning; leave empty for mood. */
  alt?: string;
}

export interface MediaStageProps {
  /** A still picture. */
  image?: MediaStageSlide;
  /** A looping, muted video; `poster` shows before it plays and while paused under reduced motion. */
  video?: { src: string; poster?: string; type?: string };
  /** Pictures that change one after another. */
  slides?: MediaStageSlide[];
  /** Time each slide stays, ms. Default 6000. */
  interval?: number;
  /** Text over the bottom of the stage, on a dark scrim (light text in both themes). */
  caption?: ReactNode;
  /**
   * What the stage shows, read out as one picture (role="img"). Without it
   * a video is decorative (aria-hidden); slides use their own alt.
   */
  label?: string;
  /**
   * Where Pause is remembered (localStorage). A pause stays for the next
   * page and visit; `false` keeps it for this page only.
   */
  storageKey?: string | false;
  className?: string;
}

// Glass button over the media, as in SignInFormSplit: a dark film keeps the
// white icon at 4.5:1 over a bright frame too (WCAG 1.4.3 / 1.4.11).
const onDarkButton =
  'border-[var(--color-border-border-on-dark)] bg-[color-mix(in_srgb,var(--color-slate-slate-900)_60%,transparent)] text-[var(--color-text-text-on-dark)] backdrop-blur-sm hover:bg-[color-mix(in_srgb,var(--color-slate-slate-900)_72%,transparent)] [&_svg]:text-[var(--color-icon-icon-on-dark)]! focus-visible:focus-ring-on-primary!';

/**
 * MediaStage — the first screen's media field: full width, 4:5
 * on a phone and 21:9 from 768 px, between 420 px and 78vh tall. A picture,
 * a video or slides, with a caption over a dark scrim.
 *
 * Motion (WCAG 2.2.2): video and slides come with a visible Pause that stops
 * every movement on the stage and is remembered; under prefers-reduced-motion
 * the stage starts paused. Slides also hold while hovered or focused.
 */
export function MediaStage({ image, video, slides, interval = 6000, caption, label, storageKey = 'theya-media-stage-paused', className }: MediaStageProps) {
  const { t } = useTheyaI18n();
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const moving = !!video || (slides?.length ?? 0) > 1;
  // `paused`: the user's choice (or reduced motion before they choose).
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The remembered choice is read after mount, so server and first client
  // render agree.
  useEffect(() => {
    if (!storageKey) return;
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === '1' || stored === '0') setChoice(stored === '1');
    } catch {
      // No storage: the choice lasts for this page.
    }
  }, [storageKey]);

  const paused = choice ?? reduced;
  const toggle = () => {
    const next = !paused;
    setChoice(next);
    if (storageKey) remember(storageKey, next ? '1' : '0');
  };

  // Video follows Pause.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (paused) v.pause();
    else void v.play().catch(() => {
      // Autoplay refused by the browser: it stays on the poster until Play.
    });
  }, [paused, video?.src]);

  // Slides advance unless paused or held.
  const count = slides?.length ?? 0;
  const running = count > 1 && !paused && !hovered && !focused;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [running, count, interval]);

  return (
    <section
      data-slot="media-stage"
      data-paused={moving ? String(paused) : undefined}
      aria-roledescription={count > 1 ? 'carousel' : undefined}
      aria-label={count > 1 ? (label ?? t.carousel.slides) : undefined}
      className={cn('relative isolate aspect-[4/5] max-h-[78vh] min-h-[420px] w-full overflow-hidden bg-[var(--color-slate-slate-900)] md:aspect-[21/9]', className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
    >
      <div className="absolute inset-0 -z-10" {...(label && count <= 1 ? { role: 'img', 'aria-label': label } : {})}>
        {image && <img src={image.src} alt={label ? '' : (image.alt ?? '')} className="size-full object-cover" />}
        {video && (
          <video
            ref={videoRef}
            className="size-full object-cover"
            poster={video.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            // Autoplay is driven by the effect above, after the pause choice is known.
          >
            <source src={video.src} type={video.type ?? 'video/mp4'} />
          </video>
        )}
        {slides?.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt ?? ''}
            aria-hidden={i !== index || undefined}
            className={cn('absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-safe:duration-[var(--motion-duration-slow)]', i === index ? 'opacity-100' : 'opacity-0')}
          />
        ))}
      </div>

      {(caption || moving) && (
        // A dark band: caption and controls are light in both site themes. It is
        // 60% or denser wherever text can sit (below the 5rem top padding), so white
        // text keeps 4.5:1 over any picture, a white one included.
        <div data-theme="dark" className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-slate-slate-900)_78%,transparent),color-mix(in_srgb,var(--color-slate-slate-900)_60%,transparent)_calc(100%-5rem),color-mix(in_srgb,var(--color-slate-slate-900)_24%,transparent)_calc(100%-2.5rem),transparent)] px-[var(--display-gutter)] pt-20 pb-[var(--display-gutter)] md:flex-row md:items-end md:justify-between">
          {caption ? <div className="max-w-[48ch] font-body text-body-l text-[var(--color-text-text-on-dark)]">{caption}</div> : <span />}
          {moving && (
            <div className="flex items-center gap-3 self-end">
              {count > 1 && (
                <div role="group" aria-label={t.carousel.slides} className="flex items-center gap-1">
                  {slides!.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={t.carousel.goTo(i + 1)}
                      aria-current={i === index ? 'true' : undefined}
                      onClick={() => setIndex(i)}
                      // 24px target (WCAG 2.5.8). The current slide is a wider bar, so
                      // the state reads by shape, not by the dot's lightness alone (1.4.11).
                      className="grid h-6 min-w-6 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 outline-none focus-visible:focus-ring-on-primary"
                    >
                      <span className={cn('block h-2 rounded-full bg-[var(--color-text-text-on-dark)] motion-safe:transition-[width]', i === index ? 'w-5' : 'w-2 opacity-60')} />
                    </button>
                  ))}
                </div>
              )}
              <Button
                appearance="outlined"
                tone="secondary"
                size="md"
                iconOnly
                aria-label={paused ? t.cardDeck.play : t.cardDeck.pause}
                leftIcon={paused ? <Play /> : <Pause />}
                onClick={toggle}
                className={onDarkButton}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
