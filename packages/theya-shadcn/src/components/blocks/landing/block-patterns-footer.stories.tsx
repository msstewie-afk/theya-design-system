import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ArrowRight } from 'iconoir-react';
import { useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { SiteFooter, type SiteFooterProps } from '../navigation/site-footer';
import { DEMO_LANDING_FOOTER } from './demo-data';
import { CtaBand } from './landing-sections';
import { SectionPanel } from './section-panel';
import { Wordmark } from './wordmark';

/**
 * Footer blocks: the familiar SaaS schemes from Muzli (33 footers) and
 * Awwwards Elements 2026 (40), 13.12. Catalogue: project doc
 * claude/landing-block-schemes.md. Every story is SiteFooter with its own
 * props, plus what the scheme puts round it (a CTA, a wordmark, a card, a
 * dark ground). Product and copy are invented. Switch the theme in the
 * toolbar: every scheme should hold in each one.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Footer',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const oneFooter: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('contentinfo')).toHaveLength(1);
  await expect(canvas.getByRole('navigation', { name: 'Footer' })).toBeInTheDocument();
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

/* Shared pieces ----------------------------------------------------------- */

const LANGUAGES = [
  { value: 'en', label: 'English', country: 'GB' },
  { value: 'de', label: 'Deutsch', country: 'DE' },
  { value: 'es', label: 'Español', country: 'ES' },
];

/** The bookmarks product's footer: everything SiteFooter takes, in one place. */
function Footer(props: Partial<SiteFooterProps>) {
  const [language, setLanguage] = useState('en');
  return (
    <SiteFooter
      appName="Daybook"
      tagline="Everything you saved, one search away."
      columns={DEMO_LANDING_FOOTER}
      contact={[{ label: 'Support', value: 'help@daybook.example', href: 'mailto:help@daybook.example' }]}
      status={{ label: 'All systems normal', href: '#status', tone: 'success' }}
      languages={LANGUAGES}
      language={language}
      onLanguageChange={setLanguage}
      social={[
        { network: 'github', href: '#github' },
        { network: 'linkedin', href: '#linkedin' },
        { network: 'youtube', href: '#youtube' },
      ]}
      legal={[
        { label: 'Terms', href: '#terms' },
        { label: 'Privacy', href: '#privacy' },
        { label: 'Cookies', href: '#cookies' },
      ]}
      year={2026}
      contentClassName="container-display"
      {...props}
    />
  );
}

/** A bit of the page above, so the footer is seen where it lives. */
function PageEnd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex min-h-svh flex-col justify-end bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div aria-hidden className="h-32" />
      {children}
    </div>
  );
}

/* 1 · CTA band on top, link columns below ---------------------------------- */

/**
 * The last push and the sitemap together (Muzli 7, Awwwards 5): a CTA
 * panel standing on the footer's ground, the columns under it.
 * SectionPanel (primary) + CtaBand over SiteFooter, one ground for both.
 */
export const CtaOnTop: Story = {
  name: '1 · CTA band on top',
  render: () => (
    <PageEnd>
      <div className="bg-[var(--color-bg-neutral-bg-neutral-subtler)] pt-[var(--display-gutter)]">
        <SectionPanel tone="primary" padding="none" className="mx-[var(--display-gutter)] overflow-hidden rounded-[var(--size-border-radius-border-radius-5xl)]">
          <CtaBand
            title="Start saving in a minute"
            description="Free for your first 500 links. No card needed."
            actions={
              <>
                <Button rightIcon={<ArrowRight />}>Get started</Button>
                <Button appearance="tonal">Talk to sales</Button>
              </>
            }
          />
        </SectionPanel>
        <Footer className="border-t-0 bg-transparent" />
      </div>
    </PageEnd>
  ),
  play: oneFooter,
};

/* 2 · Link columns + newsletter field --------------------------------------- */

/**
 * A sign-up across the top of the footer (Muzli 6, Awwwards 5).
 * SiteFooter's `newsletter`: the form answers in place, errors under the
 * field.
 */
export const WithNewsletter: Story = {
  name: '2 · With a newsletter field',
  render: () => (
    <PageEnd>
      <Footer
        newsletter={{
          title: 'One useful email a month',
          description: 'New features and the best reads our users saved.',
          note: 'No spam. Unsubscribe in one click.',
        }}
      />
    </PageEnd>
  ),
  play: oneFooter,
};

/* 3 · Giant wordmark under the columns --------------------------------------- */

/**
 * The product's name across the full width under the links (Muzli 7,
 * Awwwards 7), cut by the page's bottom edge. Wordmark (crop="bottom") on
 * the footer's ground; decorative, the name is already in the footer.
 */
export const GiantWordmark: Story = {
  name: '3 · Giant wordmark',
  render: () => (
    <PageEnd>
      <div className="overflow-hidden bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
        <Footer className="border-t-0 bg-transparent" />
        <div className="container-display-wide">
          <Wordmark crop="bottom" aria-hidden className="text-[var(--color-text-text)]">
            Daybook
          </Wordmark>
        </div>
      </div>
    </PageEnd>
  ),
  play: oneFooter,
};

/* 4 · Footer as a card on the page ground ------------------------------------- */

/**
 * The footer as one rounded card with the page's margin round it (Muzli 6,
 * Awwwards 6). SiteFooter with a card's surface, border and radius.
 */
export const AsCard: Story = {
  name: '4 · Footer as a card',
  render: () => (
    <PageEnd className="bg-[var(--color-bg-neutral-bg-neutral-subtler)] pb-[var(--display-gutter)]">
      <div className="px-[var(--display-gutter)]">
        <Footer className="overflow-hidden rounded-[var(--size-border-radius-border-radius-5xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]" contentClassName="px-[clamp(1.5rem,4vw,3.5rem)]" />
      </div>
    </PageEnd>
  ),
  play: oneFooter,
};

/* 5 · Dark footer -------------------------------------------------------------- */

/**
 * A dark footer under a light page (Muzli 4): the theme's own dark tokens
 * (data-theme="dark"), so every link, field and focus ring keeps its
 * contrast without a dark variant of anything.
 */
export const Dark: Story = {
  name: '5 · Dark footer',
  render: () => (
    <PageEnd>
      <div data-theme="dark" className="bg-[var(--color-bg-surface-bg-surface-sunken)] [color-scheme:dark]">
        <Footer className="border-t-0 bg-transparent" />
      </div>
    </PageEnd>
  ),
  play: oneFooter,
};
