'use client';

import { isValidElement, useId, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { warnDeprecated } from '../../../lib/deprecation';

/**
 * The face of a landing title.
 * - `theme` — the theme's heading font (whatever the profile sets: Geologica,
 *   Playfair Display in ember, Schibsted Grotesk in the gradient themes).
 * - `display-serif` — Theya's own display serif (EB Garamond), whatever the theme.
 * `sans` and `serif` are the old names of the same two values, kept so
 * existing pages do not break. `sans` read as "a sans-serif" and led agents
 * to pick `serif` on a serif theme (PlateCovery, 21.11).
 */
export type TitleFont = 'theme' | 'display-serif' | /** @deprecated use 'theme' */ 'sans' | /** @deprecated use 'display-serif' */ 'serif';

/**
 * A long big title (over 27 characters, Maria 22.12 "count the characters")
 * takes the `heading-long` utility: a theme that sets a long-heading scale
 * (lime) sets it smaller, so it keeps to two lines; elsewhere it is unchanged.
 */
export function longTitleClass(title: ReactNode): string | undefined {
  return textOf(title).length > 27 ? 'heading-long' : undefined;
}

/** Letters in the longest word of a title, for the `display-fit-word` utility (--fit-chars). */
export function longestWord(title: ReactNode): number {
  return Math.max(1, ...textOf(title).split(/\s+/).map((w) => w.length));
}

/** The plain text of a title, through wrapping elements such as `<span id>`. */
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return '';
}

/** Classes for a TitleFont: the family and, for the display serif, its tighter line height. */
export function titleFontClass(font: TitleFont = 'theme') {
  if (font === 'sans') warnDeprecated('titleFont sans', "use titleFont=\"theme\" (the theme's heading face).");
  if (font === 'serif') warnDeprecated('titleFont serif', 'use titleFont="display-serif" (EB Garamond).');
  // 1.12: the gap from a descender to the next line's capital stays over 0.1em
  // in every theme's serif (Maria 13.12; at 0.92 they overlapped by ~0.08em).
  return font === 'display-serif' || font === 'serif' ? 'font-display-serif leading-[1.12]' : 'font-landing';
}

// The sunken sheet a feature visual sits on. Radius follows the padding:
// the visual's 16px corners + 16 / 24px padding ≈ 32px (5xl). The visual
// fills the sheet, so the padding is the same on all four sides (no min
// height with a centred visual: that left wide bands above and below).
export const mediaPanel =
  'flex flex-col rounded-[var(--size-border-radius-border-radius-5xl)] bg-[var(--color-bg-surface-bg-surface-sunken)] p-4 sm:p-6 [&>*]:w-full [&>*]:max-w-none';

export function SectionHead({
  eyebrow,
  title,
  description,
  titleAs: Title = 'h2',
  align = 'start',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  titleAs?: 'h2' | 'h3';
  align?: 'start' | 'center';
}) {
  return (
    <div className={cn('flex flex-col', align === 'center' ? 'items-center text-center' : 'items-start')}>
      {eyebrow && <p className="m-0 mb-4 font-body text-body-s font-semibold uppercase tracking-[0.08em] text-[var(--color-text-text-subtle)]">{eyebrow}</p>}
      <Title className={cn('m-0 text-balance font-landing text-heading-2xl text-[var(--color-text-text)]', longTitleClass(title))}>{title}</Title>
      {description && <p className="m-0 mt-4 max-w-[36rem] text-pretty font-body text-body-l text-[var(--color-text-text-subtle)]">{description}</p>}
    </div>
  );
}


/**
 * One landing section on the display scale, labelled by its heading: the
 * wrapper every block pattern uses (Patterns: Landing/Blocks). `children`
 * gets the id to put on the heading. `fit` makes it one screen tall
 * (data-fit="screen"); `label` names a section that has no visible heading.
 * Copy a block from its story and this is the one helper it needs.
 */
export function Block({
  children,
  className,
  fit,
  label,
}: {
  children: (titleId: string) => ReactNode;
  className?: string;
  fit?: boolean;
  label?: string;
}) {
  const id = useId();
  return (
    <section
      data-scale="display"
      data-fit={fit ? 'screen' : undefined}
      aria-labelledby={label ? undefined : `${id}-title`}
      aria-label={label}
      className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}
    >
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}
