import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, CheckCircle, Mail, Xmark } from 'iconoir-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';
import { TextField } from '../../ui/text-field';
import { SectionHead } from './feature-shared';
import { SectionPanel } from './section-panel';

/**
 * Newsletter blocks: the familiar schemes from Awwwards Elements 2026 (8
 * newsletter shots), 17.12. Catalogue: project doc
 * claude/landing-block-schemes.md. One email field and one button; the form
 * answers in place (role="status") and offers a way back. Copy is invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Newsletter',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const noSideScroll = async () => {
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

const inset = 'mx-[var(--display-gutter)] overflow-hidden rounded-[var(--size-border-radius-border-radius-5xl)]';

/**
 * The email form: a labelled field and a button in one row (stacked on a
 * phone). After sending, a short note takes its place and is read out.
 */
function SignupForm({ button = 'Subscribe', note, onDark, fieldTheme, className }: { button?: string; note?: ReactNode; onDark?: boolean; fieldTheme?: 'light' | 'dark'; className?: string }) {
  const [sent, setSent] = useState<string>();
  const field = useId();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(String(new FormData(e.currentTarget).get('email') ?? ''));
  };
  return (
    <div role="status" className={cn('w-full', className)}>
      {sent ? (
        <div className="flex flex-wrap items-center gap-3">
          <CheckCircle aria-hidden className={cn('size-6 shrink-0', onDark ? 'text-current' : 'text-[var(--color-icon-icon-success)]')} />
          <p className="m-0 font-body text-body-m">
            You're in. The first letter goes to <strong className="break-all">{sent}</strong> on Friday.
          </p>
          <Button appearance="ghost" tone="neutral" size="sm" onClick={() => setSent(undefined)} className={onDark ? '!text-current' : undefined}>
            Use another email
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} aria-label="Newsletter" className="flex flex-col gap-2">
          <label htmlFor={field} className="sr-only">
            Email
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* On a coloured band the panel re-maps the text tokens to on-primary; a theme island
                (data-theme) gives the field its own ink back, or its text would be cream on white (ash). */}
            <div data-theme={fieldTheme} className="min-w-0 flex-1">
              <TextField id={field} type="email" name="email" autoComplete="email" required placeholder="you@example.com" leftIcon={<Mail />} widthSize="full" heightSize="lg" />
            </div>
            <Button type="submit" size="2xl" rightIcon={<ArrowRight />}>
              {button}
            </Button>
          </div>
          {note && <p className="m-0 font-body text-body-s">{note}</p>}
        </form>
      )}
    </div>
  );
}

const sendIt: Story['play'] = async ({ canvasElement }) => {
  const c = within(canvasElement);
  await userEvent.type(c.getByRole('textbox', { name: 'Email' }), 'lena@lumen.example');
  await userEvent.click(c.getByRole('button', { name: /Subscribe|Get the letter|Send me/ }));
  await expect(c.getByRole('status')).toHaveTextContent('lena@lumen.example');
  // Back to the empty form, so the story rests on the scheme.
  await userEvent.click(c.getByRole('button', { name: 'Use another email' }));
  await expect(c.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
};

/* 1 · Band with one email field --------------------------------------------------- */

/**
 * The plain one (3 of 8): a coloured band, a promise and the field.
 * SectionPanel (primary) with the form under the head.
 */
export const Band: Story = {
  name: '1 · Band with one field',
  render: (_args, { globals }) => (
    <div className="bg-[var(--color-bg-surface-bg-surface)] py-[calc(var(--display-gutter)*1.5)]">
      <SectionPanel tone="primary" aria-labelledby="nl-band" className={inset}>
        <div className="container-display-narrow flex flex-col items-center gap-8 text-center">
          <SectionHead align="center" title={<span id="nl-band">One good read, every Friday</span>} description="The best article our readers saved this week, with a note on why. Nothing else." />
          <SignupForm note="No spam, unsubscribe in one click." fieldTheme={globals.theme === 'dark' ? 'dark' : 'light'} className="max-w-[32rem] text-start" />
        </div>
      </SectionPanel>
    </div>
  ),
  play: async (ctx) => {
    await noSideScroll();
    await sendIt?.(ctx);
  },
};

/* 2 · Split: image + form ------------------------------------------------------------- */

/**
 * A picture on one side, the promise and the field on the other (2 of 8):
 * room to show what the letter looks like. The photo is decoration.
 */
export const Split: Story = {
  name: '2 · Picture and form',
  render: () => (
    <section data-scale="display" aria-labelledby="nl-split" className="section-display bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      <div className="container-display grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <img src="asset-examples/photos/still-coffee-plums.webp" alt="" className="aspect-[4/3] w-full rounded-[var(--size-border-radius-border-radius-5xl)] object-cover" />
        <div className="flex flex-col gap-8">
          <SectionHead eyebrow="The Friday letter" title={<span id="nl-split">Coffee, plums and one article worth your morning</span>} description="Read by 18,000 people who save more than they read. Five minutes, once a week." />
          <SignupForm button="Get the letter" note="We never share your address." />
        </div>
      </div>
    </section>
  ),
  play: async (ctx) => {
    await noSideScroll();
    await sendIt?.(ctx);
  },
};

/* 3 · Small bar ------------------------------------------------------------------------- */

/**
 * A slim bar at the bottom of the page (1 of 8): it asks once, stays out of
 * the way and closes for good with ×. Not a modal: the page stays usable.
 */
export const Bar: Story = {
  name: '3 · Small bar',
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <div className="flex min-h-[36rem] flex-col bg-[var(--color-bg-surface-bg-surface)]">
        <div className="container-display flex-1 py-16">
          <p className="m-0 max-w-[40rem] font-body text-body-l text-[var(--color-text-text-subtle)]">The page goes on above the bar: an article, a feature, a price list.</p>
        </div>
        {open ? (
          <aside aria-label="Newsletter" className="sticky bottom-0 border-t border-solid border-x-0 border-b-0 border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] shadow-[var(--shadow-elevation-lg)]">
            <div className="container-display flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-8">
              <p className="m-0 font-body text-body-m font-semibold text-[var(--color-text-text)] md:max-w-[20rem]">Get one good read every Friday</p>
              <SignupForm button="Send me" className="md:flex-1" />
              <Button iconOnly appearance="ghost" tone="neutral" aria-label="Close" onClick={() => setOpen(false)} className="max-md:absolute max-md:end-2 max-md:top-2">
                <Xmark />
              </Button>
            </div>
          </aside>
        ) : (
          <p role="status" className="sr-only">
            Newsletter bar closed
          </p>
        )}
      </div>
    );
  },
  play: async (ctx) => {
    await noSideScroll();
    await sendIt?.(ctx);
    const c = within(ctx.canvasElement);
    await expect(c.getByRole('complementary', { name: 'Newsletter' })).toBeInTheDocument();
  },
};
