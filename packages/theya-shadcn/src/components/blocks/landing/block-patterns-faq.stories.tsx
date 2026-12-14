import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, ChatBubble } from 'iconoir-react';
import { useId, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../ui/accordion';
import { Avatar } from '../../ui/avatar';
import { AvatarGroup } from '../../ui/avatar-group';
import { Button } from '../../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { SectionHead } from './feature-shared';
import { LandingCard } from './landing-cards';
import { FaqSection, type FaqItem } from './landing-sections';

/**
 * FAQ blocks: the familiar SaaS schemes from Awwwards Elements 2026 (44 FAQ
 * shots), 13.12. Catalogue: project doc claude/landing-block-schemes.md.
 * Each story is one section built from Theya blocks; where a scheme needed
 * markup of its own, the story says so. Product and copy are invented.
 * Switch the theme in the toolbar: every scheme should hold in each one.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/FAQ',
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

const ACCOUNT: FaqItem[] = [
  { question: 'Do I need an account to try it?', answer: 'No. Save up to 20 links in the browser first; sign up when you want them on your other devices.' },
  { question: 'Can I bring my bookmarks from another browser?', answer: 'Yes. Import an HTML export from any browser, or a list of links. Folders come across as they are.' },
  { question: 'Does it work on my phone?', answer: 'There are apps for phones and tablets, and the web app works in any mobile browser.' },
];
const LIBRARY: FaqItem[] = [
  { question: 'What happens when a page I saved goes offline?', answer: 'We keep a readable copy of every page when you save it, so the text and pictures stay with you.' },
  { question: 'How does search find a page?', answer: 'By any word on the page, not only the title: search looks through the saved copy.' },
  { question: 'Can I share a folder with my team?', answer: 'Yes, on Team: everyone in the folder can save, tag and comment. Guests can read without an account.' },
];
const BILLING: FaqItem[] = [
  { question: 'Can I switch plans later?', answer: 'At any time. Moving up starts at once; moving down takes effect at the end of the period you paid for.' },
  { question: 'What happens to my links if I stop paying?', answer: 'Nothing is deleted. Your library goes back to Free: you keep reading everything you saved.' },
  { question: 'Do you offer discounts for students?', answer: 'Half price on Pro and Team. Write to us from your school address.' },
];
const PRIVACY: FaqItem[] = [
  { question: 'Who can see what I save?', answer: 'Only you, unless you share a folder. We never sell or show your library to anyone.' },
  { question: 'Can I export everything and leave?', answer: 'One click exports your links, notes and tags as HTML and JSON. Deleting the account removes it all within 30 days.' },
];

/** One accordion; one question open at a time. */
function Questions({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={cn('w-full', className)}>
      {items.map((it) => (
        <AccordionItem key={it.question} value={it.question}>
          <AccordionTrigger className="text-body-l">{it.question}</AccordionTrigger>
          <AccordionContent className="text-body-m text-[var(--color-text-text-subtle)]">{it.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

const avatar = (n: number) => `asset-examples/photos/avatar-${String(n).padStart(2, '0')}.webp`;

/* 1 · Heading left, accordion right ----------------------------------------- */

/**
 * The most common FAQ (10 of 44): the heading stays in view on the start
 * side while the questions open on the end side. FaqSection as it is.
 */
export const StickyHeading: Story = {
  name: '1 · Heading left, accordion right',
  render: () => <FaqSection title="Questions, answered" description="Can't find yours? Write to us, a person answers within a day." items={[...ACCOUNT, ...LIBRARY, ...BILLING.slice(0, 2)]} className="bg-[var(--color-bg-surface-bg-surface)]" />,
  play: async (ctx) => {
    await oneSection?.(ctx);
    // One question opens in place.
    const c = within(ctx.canvasElement);
    const q = c.getByRole('button', { name: ACCOUNT[0].question });
    await userEvent.click(q);
    await expect(q).toHaveAttribute('aria-expanded', 'true');
  },
};

/* 2 · Centred heading, accordion in a card ------------------------------------ */

/**
 * Centred heading over the questions in one card (7 of 44): a calm block
 * for the end of a page. SectionHead + LandingCard + Accordion.
 */
export const CentredCard: Story = {
  name: '2 · Centred, in a card',
  render: () => (
    <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      {(id) => (
        <div className="flex flex-col items-center gap-10">
          <SectionHead align="center" title={<span id={id}>Frequently asked questions</span>} description="The short answers. The long ones live in the help centre." />
          <LandingCard className="w-full max-w-[48rem] px-6 py-2 sm:px-8">
            <Questions items={[...ACCOUNT, LIBRARY[0], BILLING[0], PRIVACY[0]]} className="[&>[data-slot=accordion-item]:last-child]:border-b-0" />
          </LandingCard>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Category tabs + accordion ------------------------------------------------ */

const CATEGORIES = [
  { value: 'start', label: 'Getting started', items: ACCOUNT },
  { value: 'library', label: 'Your library', items: LIBRARY },
  { value: 'billing', label: 'Billing', items: BILLING },
  { value: 'privacy', label: 'Privacy', items: PRIVACY },
];

/**
 * Many questions sorted into topics (4 of 44): chip tabs pick the topic,
 * the accordion below holds its questions. Tabs (chips) + Accordion.
 */
export const CategoryTabs: Story = {
  name: '3 · Category tabs',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col items-center gap-10">
          <SectionHead align="center" title={<span id={id}>How can we help?</span>} description="Pick a topic." />
          <Tabs defaultValue="start" className="flex w-full max-w-[48rem] flex-col items-center gap-6">
            <TabsList variant="chips" aria-label="Topics" className="max-w-full">
              {CATEGORIES.map((c) => (
                <TabsTrigger key={c.value} value={c.value}>
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {CATEGORIES.map((c) => (
              <TabsContent key={c.value} value={c.value} className="w-full">
                <Questions items={c.items} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}
    </Block>
  ),
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.click(c.getByRole('tab', { name: 'Billing' }));
    await expect(c.getByRole('button', { name: BILLING[0].question })).toBeVisible();
  },
};

/* 4 · Two columns of questions -------------------------------------------------- */

/**
 * Two columns of questions under a heading (4 of 44): a short page sees all
 * the questions at once. Two Accordions side by side (one per column, so a
 * question opening in one doesn't move the other); one column on a phone.
 */
export const TwoColumns: Story = {
  name: '4 · Two columns',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Before you start</span>} description="Everything people ask in their first week." />
          <div className="grid gap-x-12 lg:grid-cols-2">
            <Questions items={[...ACCOUNT, LIBRARY[0]]} />
            <Questions items={[LIBRARY[1], LIBRARY[2], ...PRIVACY]} />
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Accordion + "Still have questions?" ---------------------------------------- */

/**
 * The questions and, beside them, a way to a person (4 of 44): a card with
 * the support team's faces and two actions. FaqSection's layout, the card
 * composed from LandingCard + AvatarGroup + Button.
 */
export const WithContactCard: Story = {
  name: '5 · With a contact card',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <SectionHead title={<span id={id}>Questions, answered</span>} description="The ones we hear most often." />
            <LandingCard surface="tonal" hue="primary" className="flex flex-col items-start gap-4 p-6">
              <AvatarGroup size="md">
                {[3, 5, 8].map((n) => (
                  <Avatar key={n} src={avatar(n)} alt="" />
                ))}
              </AvatarGroup>
              <div className="flex flex-col gap-1">
                <p className="m-0 font-heading text-heading-s text-[var(--color-text-text)]">Still have questions?</p>
                <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">Our support team answers within a day, on weekdays within an hour.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button leftIcon={<ChatBubble />}>Chat with us</Button>
                <Button appearance="outlined" rightIcon={<ArrowRight />}>
                  Help centre
                </Button>
              </div>
            </LandingCard>
          </div>
          <Questions items={[...ACCOUNT, ...LIBRARY, BILLING[1]]} />
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};
