import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, ChatBubble, Flash } from 'iconoir-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { EmptyStateIcon } from '../../ui/empty-state';
import { QrCode } from '../../ui/qr-code';
import { SuccessCheck } from '../../ui/success-check';
import { TextField } from '../../ui/text-field';
import { BookmarksPreview } from './demo-data';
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
/** A one-screen panel inside Page: the page's own padding comes off the screen height. */
const fitInPage = '[--site-header-height:calc(var(--display-gutter)*3)]';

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
      <SectionPanel data-fit="screen" tone="inverse" padding="none" className={cn(inset, fitInPage)}>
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
      <SectionPanel data-fit="screen" tone="gradient" className={cn(inset, fitInPage)}>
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
      {/* The answer replaces the form in the same place and is announced. */}
      <div role="status" className="w-full max-w-[34rem]">
        {sent ? (
          <LandingCard surface="tonal" hue="success" className="flex flex-col items-center gap-4 p-6 sm:p-8">
            {/* The tick draws itself on a disc, like EmptyStateIcon, so the answer reads at a glance. */}
            <EmptyStateIcon className="size-14 bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-success)] [&_svg]:size-7">
              <SuccessCheck />
            </EmptyStateIcon>
            <div className="flex flex-col gap-1">
              <p className="m-0 font-heading text-heading-s text-[var(--color-text-text)]">Check your inbox</p>
              {/* Two short lines: where the link went, and how long it works. */}
              <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">
                The link is on its way to <strong className="font-semibold break-all text-[var(--color-text-text)]">{sent}</strong>.
                <br />
                It works for 24 hours.
              </p>
            </div>
            {/* A filled button: a ghost one on the tonal card read as plain text. */}
            <Button tone="success" onClick={() => setSent(undefined)}>
              Use another email
            </Button>
          </LandingCard>
        ) : (
          // The field and the button share one line from 640 px; on a phone the button goes under the field.
          <form onSubmit={submit} className="flex w-full flex-col gap-3 text-start sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <TextField name="email" type="email" required autoComplete="email" label="Work email" placeholder="you@company.com" widthSize="full" />
            </div>
            <Button type="submit" rightIcon={<ArrowRight />}>
              Get the link
            </Button>
          </form>
        )}
      </div>
      <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">Free for good. Unsubscribe from anything in one click.</p>
    </div>
  );
}

/**
 * A field instead of a button (6 of 56): the email, and the action beside
 * it. Composed from TextField and Button; SiteFooter's newsletter form has
 * the same parts but lives inside the footer (gap: a standalone email
 * capture). The next story shows the answer after sending.
 */
export const WithInput: Story = {
  name: '4 · With an input',
  render: () => <Block>{(id) => <EmailCta titleId={id} />}</Block>,
  play: oneSection,
};

/**
 * The same block after sending: the answer replaces the form and is
 * announced (role="status"). The play test types an address and sends it,
 * so this story opens on the answer.
 */
export const WithInputSent: Story = {
  name: '4 · With an input, after sending',
  render: () => <Block>{(id) => <EmailCta titleId={id} />}</Block>,
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.type(c.getByRole('textbox', { name: /work email/i }), 'lena@lumen.example');
    await userEvent.click(c.getByRole('button', { name: 'Get the link' }));
    await expect(c.getByRole('status')).toHaveTextContent('Check your inbox');
    await expect(c.getByRole('status')).toHaveTextContent('lena@lumen.example');
  },
};

/* 5 · App download ------------------------------------------------------------ */

/**
 * The picture beside the store buttons, one per theme (Maria, 13.12): the
 * open foldable on its own, or a person holding a phone. People are cut at
 * the panel's bottom edge; the phone stands whole in the middle.
 */
const APP_PHOTO = {
  phone: { file: 'object-foldable', w: 936, h: 1077, person: false },
  foldable: { file: 'person-foldable', w: 907, h: 1190, person: true },
  orange: { file: 'person-phone', w: 712, h: 1290, person: true },
} as const;
const GRADIENT_THEMES = new Set(['dusk', 'lagoon', 'ochre', 'ember']);
const APP_PHOTO_BY_BRAND: Record<string, keyof typeof APP_PHOTO> = {
  theya: 'phone',
  lime: 'phone',
  ember: 'orange',
  ochre: 'orange',
  iris: 'foldable',
  ash: 'foldable',
  dusk: 'foldable',
  lagoon: 'foldable',
};

/**
 * Get the app (5 of 56): the store buttons and a QR code for people
 * reading on a computer (hidden on a phone, where it cannot be scanned);
 * beside them a product photo, picked per theme. The photo is decoration.
 */
export const AppDownload: Story = {
  name: '5 · App download',
  render: (_args, { globals }) => {
    const brand = String(globals.brand ?? '');
    const photo = APP_PHOTO[APP_PHOTO_BY_BRAND[brand] ?? 'phone'];
    // Gradient themes paint the panel with their mesh (Maria, 13.12: try it, roll back if too loud).
    const gradient = GRADIENT_THEMES.has(brand);
    return (
      <Page>
        <SectionPanel data-fit="screen" tone={gradient ? 'gradient' : 'subtle'} padding="none" className={cn(inset, fitInPage)}>
          <div data-scale="display" className="container-display grid gap-x-16 lg:grid-cols-2">
            <div className="section-display flex flex-col items-start justify-center gap-8 max-lg:pb-0">
              <SectionHead title="Your reading list goes where you go" description="Save on the computer, read on the train. The app keeps every folder in step." />
              <StoreButtons show="both" appStore="#app-store" googlePlay="#google-play" size="xl" />
              <div className="flex items-center gap-4 max-md:hidden">
                <QrCode value="https://daybook.example/app" size="sm" label="Scan to download the Daybook app" />
                <p className="m-0 max-w-[14rem] font-body text-body-s text-[var(--color-text-text-subtle)]">Or point your phone’s camera here.</p>
              </div>
            </div>
            {/* A soft disc of the primary behind the photo. */}
            <div aria-hidden className={cn('relative flex justify-center', photo.person ? 'items-end pt-10 lg:pt-12' : 'items-center py-12 lg:py-[var(--display-section-padding)]')}>
              <span className="absolute top-1/2 left-1/2 size-[min(32rem,100%)] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-bg-primary-bg-primary)_28%,transparent),transparent)]" />
              <img
                src={`asset-examples/photos/${photo.file}.webp`}
                alt=""
                width={photo.w}
                height={photo.h}
                className={cn('relative block w-auto max-w-full object-contain object-bottom', photo.person ? 'h-[30rem] sm:h-[38rem] lg:h-[min(47rem,76svh)]' : 'h-[20rem] sm:h-[26rem] lg:h-[min(32rem,56svh)]')}
              />
            </div>
          </div>
        </SectionPanel>
      </Page>
    );
  },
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
