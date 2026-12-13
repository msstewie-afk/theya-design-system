import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, ChatBubble, Flash } from 'iconoir-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { QrCode } from '../../ui/qr-code';
import { TextField } from '../../ui/text-field';
import { BookmarksPreview, DemoMiniLink } from './demo-data';
import { DeviceFrame } from './device-frame';
import { SectionHead } from './feature-shared';
import { LandingCard } from './landing-cards';
import { CtaBand } from './landing-sections';
import { SectionPanel } from './section-panel';
import { StoreButtons } from './store-buttons';

/**
 * Call-to-action blocks: the familiar SaaS schemes from Awwwards Elements
 * 2026 (56 CTA shots) and the CTA bands of Muzli's footers, 13.12.
 * Catalogue: project doc claude/landing-block-schemes.md. Each story is one
 * section built from Theya blocks; where a scheme needed markup of its own,
 * the story says so. Product and copy are invented. Switch the theme in the
 * toolbar: every scheme should hold in each one.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/CTA',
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

/* Shared pieces ----------------------------------------------------------- */

/** A display-scale section with its heading as the label. */
function Block({ children, className }: { children: (titleId: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <section data-scale="display" aria-labelledby={`${id}-title`} className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}

/** The page the panels sit on, with the page's margin round them. */
function Page({ children }: { children: ReactNode }) {
  return <div className="bg-[var(--color-bg-surface-bg-surface)] py-[calc(var(--display-gutter)*1.5)]">{children}</div>;
}

/**
 * A CTA panel mid-page: inset by the page gutter, rounded on all four
 * corners. SectionPanel's `sheet` rounds only the top (a sheet laid over the
 * end of the page), so the story widens the rounding (gap: a mid-page
 * "card" shape for SectionPanel).
 */
const inset = 'mx-[var(--display-gutter)] overflow-hidden rounded-[var(--size-border-radius-border-radius-5xl)]';

const twoActions = (
  <>
    <Button size="xl" rightIcon={<ArrowRight />}>
      Start reading free
    </Button>
    <Button size="xl" appearance="outlined">
      Book a demo
    </Button>
  </>
);

/* 1 · Statement on colour --------------------------------------------------- */

/**
 * The most common scheme (8 of 56): one sentence, large, on a band of
 * colour, one or two buttons. CtaBand on a SectionPanel; `inverse` is dark
 * in both themes, so the band stands out from any page.
 */
export const Statement: Story = {
  name: '1 · Statement on colour',
  render: () => (
    <Page>
      <SectionPanel tone="inverse" padding="none" className={inset}>
        <CtaBand title="Your library is one click away" description="Free for good, no card needed. Bring your bookmarks from any browser in a minute." actions={twoActions} />
      </SectionPanel>
    </Page>
  ),
  play: oneSection,
};

/* 2 · Card on a gradient ---------------------------------------------------- */

/**
 * A card in the middle of a coloured or gradient ground (8 of 56). The
 * theme's gradient canvas (SectionPanel tone="gradient"); the card brings
 * back the theme's own ink (data-surface="card").
 */
export const CardOnGradient: Story = {
  name: '2 · Card on a gradient',
  render: () => (
    <Page>
      <SectionPanel tone="gradient" className={inset}>
        <div className="container-display flex justify-center">
          <LandingCard data-surface="card" data-scale="display" className="flex max-w-[44rem] flex-col items-center gap-6 p-8 text-center sm:p-12">
            <SectionHead align="center" title="Read more, keep everything" description="Start free. Upgrade when your library outgrows it." />
            <div className="flex gap-3 max-sm:flex-col max-sm:self-stretch sm:flex-wrap sm:justify-center">{twoActions}</div>
          </LandingCard>
        </div>
      </SectionPanel>
    </Page>
  ),
  play: oneSection,
};

/* 3 · Text and product ------------------------------------------------------ */

/** Words on one side, the product on the other (6 of 56). */
export const Split: Story = {
  name: '3 · Text and product',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <SectionHead title={<span id={id}>Everything you saved, one search away</span>} description="Folders sort themselves as you save. Search finds a page by any word you remember." />
            <div className="flex gap-3 max-sm:flex-col max-sm:self-stretch sm:flex-wrap">{twoActions}</div>
          </div>
          <DeviceFrame type="browser" url="daybook.app/reading" className="w-full">
            <BookmarksPreview floating={false} />
          </DeviceFrame>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · With an input --------------------------------------------------------- */

function EmailCta({ titleId }: { titleId: string }) {
  const [sent, setSent] = useState<string>();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
    if (email) setSent(email);
  };
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <SectionHead align="center" title={<span id={titleId}>Start with your email</span>} description="We send one link. No password to remember." />
      {sent ? (
        <p role="status" className="m-0 font-body text-body-l text-[var(--color-text-text)]">
          Check {sent}: the link is on its way.
        </p>
      ) : (
        // The field and the button sit on one line from 640 px, the button under the field on a phone.
        <form onSubmit={submit} className="flex w-full max-w-[32rem] flex-col gap-3 text-start sm:flex-row sm:items-end">
          <TextField name="email" type="email" required autoComplete="email" label="Work email" placeholder="you@company.com" className="flex-1" />
          <Button type="submit" size="lg" rightIcon={<ArrowRight />}>
            Get the link
          </Button>
        </form>
      )}
      <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">Free for good. Unsubscribe from anything in one click.</p>
    </div>
  );
}

/**
 * A field instead of a button (6 of 56): the email, and the action beside
 * it. The answer replaces the form and is announced (role="status").
 * Composed from TextField and Button; SiteFooter's newsletter form has the
 * same parts but lives inside the footer (gap: a standalone email capture).
 */
export const WithInput: Story = {
  name: '4 · With an input',
  render: () => <Block>{(id) => <EmailCta titleId={id} />}</Block>,
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.type(c.getByRole('textbox', { name: /work email/i }), 'lena@lumen.example');
    await userEvent.click(c.getByRole('button', { name: 'Get the link' }));
    await expect(c.getByRole('status')).toHaveTextContent('lena@lumen.example');
  },
};

/* 5 · App download ------------------------------------------------------------ */

/**
 * Get the app (5 of 56): the phone with the product, the store buttons,
 * and a QR code for people reading on a computer. The QR code is hidden on a
 * phone, where it cannot be scanned.
 */
export const AppDownload: Story = {
  name: '5 · App download',
  render: () => (
    <Page>
      <SectionPanel tone="subtle" className={inset} padding="none">
        <div data-scale="display" className="container-display grid items-center gap-12 pt-[var(--display-section-padding)] lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-8 lg:pb-[var(--display-section-padding)]">
            <SectionHead title="Your reading list goes where you go" description="Save on the computer, read on the train. The app keeps every folder in step." />
            <StoreButtons show="both" appStore="#app-store" googlePlay="#google-play" size="xl" />
            <div className="flex items-center gap-4 max-md:hidden">
              <QrCode value="https://daybook.example/app" size="sm" aria-label="QR code: download the Daybook app" />
              <p className="m-0 max-w-[14rem] font-body text-body-s text-[var(--color-text-text-subtle)]">Or point your phone’s camera here.</p>
            </div>
          </div>
          {/* The phone stands on the panel's bottom edge, cropped by it. */}
          <div className="flex justify-center self-end">
            <DeviceFrame className="-mb-24 w-[280px]">
              <div className="flex flex-col gap-2 p-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <DemoMiniLink key={i} index={i} />
                ))}
              </div>
            </DeviceFrame>
          </div>
        </div>
      </SectionPanel>
    </Page>
  ),
  play: oneSection,
};

/* 6 · Two ways ------------------------------------------------------------------ */

/**
 * Two doors side by side (3 of 56): try it yourself, or talk to someone.
 * Two LandingCards; each card's button names where it goes.
 */
export const TwoWays: Story = {
  name: '6 · Two ways',
  render: () => (
    <Block>
      {(id) => (
        <>
          <SectionHead align="center" title={<span id={id}>Two ways to start</span>} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <LandingCard surface="tonal" className="flex flex-col items-start gap-6 p-8">
              <Flash aria-hidden className="size-8 text-[var(--color-icon-icon-primary)]" />
              <div className="flex flex-col gap-2">
                <h3 className="m-0 font-heading text-heading-m text-[var(--color-text-text)]">Try it yourself</h3>
                <p className="m-0 font-body text-body-l text-[var(--color-text-text-subtle)]">Free for good. Import your bookmarks and see your library sort itself.</p>
              </div>
              <Button size="lg" rightIcon={<ArrowRight />} className="mt-auto">
                Start reading free
              </Button>
            </LandingCard>
            <LandingCard className="flex flex-col items-start gap-6 p-8">
              <ChatBubble aria-hidden className="size-8 text-[var(--color-icon-icon-primary)]" />
              <div className="flex flex-col gap-2">
                <h3 className="m-0 font-heading text-heading-m text-[var(--color-text-text)]">Talk to us</h3>
                <p className="m-0 font-body text-body-l text-[var(--color-text-text-subtle)]">For teams of twenty and more: a 30-minute call about SSO, roles and moving your library.</p>
              </div>
              <Button size="lg" appearance="outlined" className="mt-auto">
                Book a call
              </Button>
            </LandingCard>
          </div>
        </>
      )}
    </Block>
  ),
  play: oneSection,
};
