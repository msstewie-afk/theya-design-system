import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, Bookmark, BookmarkSolid, ChatBubble, Flash, Folder, HomeSimple, NavArrowLeft, Search, ShareIos, User } from 'iconoir-react';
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

const LIST = [
  { letter: 'E', title: 'The case for slow software', site: 'essays.example', tag: 'longread', hue: 'bg-[var(--color-blue-blue-100)] text-[var(--color-blue-blue-700)]' },
  { letter: 'R', title: 'How we read on screens', site: 'research.example', tag: 'study', hue: 'bg-[var(--color-teal-teal-100)] text-[var(--color-teal-teal-700)]' },
  { letter: 'J', title: 'A year without notifications', site: 'journal.example', tag: 'habits', hue: 'bg-[var(--color-purple-purple-100)] text-[var(--color-purple-purple-700)]' },
  { letter: 'L', title: 'Notes on attention', site: 'letters.example', tag: 'longread', hue: 'bg-[var(--color-orange-orange-100)] text-[var(--color-orange-orange-700)]' },
  { letter: 'S', title: 'Spacing in design systems', site: 'designnotes.dev', tag: 'design', hue: 'bg-[var(--color-blue-blue-100)] text-[var(--color-blue-blue-700)]' },
  { letter: 'W', title: 'Winter wheat, a field guide', site: 'farm.example', tag: 'study', hue: 'bg-[var(--color-teal-teal-100)] text-[var(--color-teal-teal-700)]' },
];

/**
 * A made-up app screen, drawn with Theya type and tokens: room for the
 * island on top, a heading, search, filter chips, the list and a tab bar.
 * Decorative (the phone is aria-hidden): sizes are small on purpose.
 */
function ListScreen() {
  return (
    <div className="flex h-full flex-col text-[var(--color-text-text)]">
      <div className="flex flex-col gap-3 px-4 pt-11">
        <div className="flex items-center justify-between">
          <span className="font-heading text-[1.125rem] font-semibold leading-tight">Reading list</span>
          <span className="flex size-7 items-center justify-center rounded-full bg-[var(--color-bg-surface-bg-surface-sunken)]">
            <User className="size-3.5" />
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-[var(--color-bg-surface-bg-surface-sunken)] px-3 py-2 text-[0.6875rem] text-[var(--color-text-text-subtle)]">
          <Search className="size-3.5" />
          Search 250 links
        </div>
        <div className="flex gap-1.5 text-[0.625rem] font-semibold">
          {['All', 'Longreads', 'Study', 'Habits'].map((t, i) => (
            <span key={t} className={cn('rounded-full px-2.5 py-1', i === 0 ? 'bg-[var(--color-bg-primary-bg-primary)] text-[var(--color-text-text-on-primary)]' : 'bg-[var(--color-bg-surface-bg-surface-sunken)]')}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <ul className="m-0 mt-2 flex-1 list-none overflow-hidden p-0">
        {LIST.map((l) => (
          <li key={l.title} className="flex items-center gap-2.5 border-0 border-b border-solid border-[var(--color-border-border-subtler)] px-4 py-2.5">
            <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-[0.5rem] text-[0.75rem] font-semibold', l.hue)}>{l.letter}</span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[0.6875rem] font-semibold">{l.title}</span>
              <span className="truncate text-[0.625rem] text-[var(--color-text-text-subtle)]">{l.site}</span>
            </span>
            <Bookmark className="size-3.5 shrink-0 text-[var(--color-icon-icon-subtle)]" />
          </li>
        ))}
      </ul>
      <div className="flex justify-around border-0 border-t border-solid border-[var(--color-border-border-subtler)] bg-[var(--color-bg-surface-bg-surface)] px-2 pt-2 pb-5 text-[0.5625rem]">
        {[
          { icon: HomeSimple, label: 'Home', on: true },
          { icon: Folder, label: 'Folders' },
          { icon: Search, label: 'Search' },
          { icon: User, label: 'You' },
        ].map(({ icon: Icon, label, on }) => (
          <span key={label} className={cn('flex flex-col items-center gap-0.5', on ? 'text-[var(--color-text-text-link)]' : 'text-[var(--color-text-text-subtle)]')}>
            <Icon className="size-4" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The second screen: an article open for reading, a passage highlighted. */
function ArticleScreen() {
  return (
    <div className="flex h-full flex-col text-[var(--color-text-text)]">
      <div className="flex items-center justify-between px-4 pt-11 pb-2">
        <NavArrowLeft className="size-4" />
        <span className="flex gap-3">
          <ShareIos className="size-4" />
          <BookmarkSolid className="size-4 text-[var(--color-icon-icon-primary)]" />
        </span>
      </div>
      <img src="asset-examples/photos/still-coffee-plums.webp" alt="" className="mx-4 aspect-[4/3] w-[calc(100%-2rem)] rounded-[0.75rem] object-cover" />
      <div className="flex flex-col gap-2 px-4 pt-3">
        <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-text-subtle)]">essays.example · 12 min</span>
        <span className="font-heading text-[1rem] font-semibold leading-snug">The case for slow software</span>
        <p className="m-0 text-[0.625rem] leading-relaxed text-[var(--color-text-text-subtle)]">
          Some tools ask for nothing. They open fast, keep quiet and wait.{' '}
          <mark className="rounded-[0.125rem] bg-[var(--color-bg-accent-yellow)] px-0.5 text-[var(--color-text-on-accent-yellow)]">The best ones disappear while you work</mark>, and come back
          the moment you need them again.
        </p>
      </div>
    </div>
  );
}

/**
 * Get the app (5 of 56): two phones with real-looking screens, a list and
 * an open article, one in front of the other and turned a little; the store
 * buttons, and a QR code for people reading on a computer (hidden on a
 * phone, where it cannot be scanned). The phones are decoration.
 */
export const AppDownload: Story = {
  name: '5 · App download',
  render: () => (
    <Page>
      <SectionPanel tone="subtle" className={inset}>
        <div data-scale="display" className="container-display grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <SectionHead title="Your reading list goes where you go" description="Save on the computer, read on the train. The app keeps every folder in step." />
            <StoreButtons show="both" appStore="#app-store" googlePlay="#google-play" size="xl" />
            <div className="flex items-center gap-4 max-md:hidden">
              <QrCode value="https://daybook.example/app" size="sm" aria-label="QR code: download the Daybook app" />
              <p className="m-0 max-w-[14rem] font-body text-body-s text-[var(--color-text-text-subtle)]">Or point your phone’s camera here.</p>
            </div>
          </div>
          {/* Two phones: the article behind and turned left, the list in front
              and turned right, overlapping by about a third. A soft disc of
              the primary sits behind them. */}
          <div aria-hidden className="relative mx-auto flex h-[38rem] w-full max-w-[32rem] items-center justify-center max-sm:h-[28rem]">
            <span className="absolute size-[32rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-bg-primary-bg-primary)_28%,transparent),transparent)] max-sm:size-[22rem]" />
            <DeviceFrame className="absolute top-4 left-[2%] w-[15.5rem] -rotate-[8deg] max-sm:w-[11rem]">
              <ArticleScreen />
            </DeviceFrame>
            <DeviceFrame className="absolute right-[2%] bottom-2 w-[17rem] rotate-[5deg] max-sm:w-[12rem]">
              <ListScreen />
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
