import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, Check } from 'iconoir-react';
import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Slider } from '../../ui/slider';
import { PlanComparison, type ComparedFeature, type ComparedPlan } from '../commerce/plan-comparison';
import { SectionHead } from './feature-shared';
import { FaqSection } from './landing-sections';
import { PricingSection, type PricingPlan } from './pricing-section';

/**
 * Pricing blocks: the familiar SaaS schemes from Muzli's pricing pages (29
 * shots) and Awwwards Elements 2026 (54), 13.12. Catalogue: project doc
 * claude/landing-block-schemes.md. Each story is one section built from
 * Theya blocks; where a scheme needed markup of its own, the story says so.
 * Product, plans and prices are invented. Switch the theme in the toolbar.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Pricing',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const sections =
  (h2: number): Story['play'] =>
  async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(h2);
    // No sideways scroll at any width (WCAG 1.4.10).
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  };

/* Shared pieces ----------------------------------------------------------- */

const FREE: PricingPlan = {
  id: 'free',
  name: 'Free',
  description: 'For one reader and a few folders.',
  monthly: 0,
  yearly: 0,
  cta: 'Start for free',
  features: ['Up to 500 links', '3 shared folders', 'Browser extension', 'Search by title and tag'],
};
const PRO: PricingPlan = {
  id: 'pro',
  name: 'Pro',
  description: 'For people who read and save every day.',
  monthly: 9,
  yearly: 7,
  recommended: true,
  featuresIntro: 'Everything in Free, plus:',
  features: ['Unlimited links and folders', 'Full-text search of saved pages', 'Highlights and notes', 'Reading list on every device'],
};
const TEAM: PricingPlan = {
  id: 'team',
  name: 'Team',
  description: 'For teams that share their reading.',
  monthly: 15,
  yearly: 12,
  cta: 'Try Team for 14 days',
  featuresIntro: 'Everything in Pro, plus:',
  features: ['Shared spaces with roles', 'Comments on any link', 'Admin and SSO', 'Priority support'],
};
const ENTERPRISE: PricingPlan = {
  id: 'enterprise',
  name: 'Enterprise',
  description: 'For newsrooms and research groups.',
  monthly: 0,
  yearly: 0,
  priceLabel: 'Let’s talk',
  cta: 'Contact sales',
  featuresIntro: 'Everything in Team, plus:',
  features: ['Single sign-on and SCIM', 'Data residency in the EU', 'Audit log', 'A named account manager'],
};

const FOOTNOTE = 'Prices in US dollars, without VAT. Cancel anytime.';

/** A display-scale section with its heading as the label. */
function Block({ children, className }: { children: (titleId: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <section data-scale="display" aria-labelledby={`${id}-title`} className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}

function Included({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul role="list" className={cn('m-0 grid list-none gap-3 p-0', className)}>
      {items.map((f) => (
        <li key={f} className="flex gap-3 font-body text-body-m text-[var(--color-text-text)]">
          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-[var(--color-icon-icon-primary)]" />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * A landing-size price, as in PricingSection's cards (heading-2xl). Price
 * stops at size xl (heading-xl), too small beside the plan cards: a larger
 * Price size would be Price's own (gap, agent 2).
 */
function BigPrice({ amount, was, per }: { amount: number; was?: number; per?: string }) {
  const money = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  return (
    <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[var(--color-text-text)]">
      {was !== undefined && (
        <s className="font-body text-body-l tabular-nums text-[var(--color-text-text-subtler)]">
          <span className="sr-only">Was </span>
          {money(was)}
        </s>
      )}
      <span className="font-heading text-heading-2xl normal-nums">{money(amount)}</span>
      {per && <span className="font-body text-body-m text-[var(--color-text-text-subtle)]">/ {per}</span>}
      {was !== undefined && (
        <Badge tone="success" appearance="filled" className="self-center">
          −{Math.round((1 - amount / was) * 100)}%
        </Badge>
      )}
    </p>
  );
}

/* 1 · Three tiers ----------------------------------------------------------- */

/**
 * The most common scheme (Muzli 12, Awwwards 10): three plan cards, the
 * middle one filled and marked. One billing period here, so no switch:
 * PricingSection's new `periodSwitch={false}` (added for these patterns).
 */
export const Tiers: Story = {
  name: '1 · Three tiers, middle one marked',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)]">
      <PricingSection eyebrow="Pricing" title="Pay for what you read" description="Start free. Upgrade when your library outgrows it." plans={[FREE, PRO, TEAM]} periodSwitch={false} defaultPeriod="monthly" footnote={FOOTNOTE} />
    </div>
  ),
  play: sections(1),
};

/* 2 · Switch and four tiers ------------------------------------------------- */

/**
 * The monthly / yearly switch above the plans, the yearly saving on it
 * (Muzli 8, Awwwards 4), with a fourth plan without a list price.
 */
export const PeriodSwitch: Story = {
  name: '2 · Monthly / yearly switch, four tiers',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)]">
      <PricingSection eyebrow="Pricing" title="One library, four sizes" description="Two months free when you pay for a year." plans={[FREE, PRO, TEAM, ENTERPRISE]} footnote={FOOTNOTE} />
    </div>
  ),
  play: async (ctx) => {
    await sections(1)?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.click(c.getByRole('radio', { name: 'Monthly' }));
    await expect(c.getByRole('radio', { name: 'Monthly' })).toBeChecked();
  },
};

/* 3 · Comparison table ------------------------------------------------------ */

const COMPARED_PLANS: ComparedPlan[] = [
  { id: 'free', name: 'Free', description: 'One reader, a few folders.', monthly: 0, yearly: 0 },
  { id: 'pro', name: 'Pro', description: 'Every day, every device.', monthly: 9, yearly: 7, recommended: true },
  { id: 'team', name: 'Team', description: 'Shared reading.', monthly: 15, yearly: 12 },
];

const COMPARED_FEATURES: ComparedFeature[] = [
  { id: 'links', label: 'Saved links', values: { free: '500', pro: 'Unlimited', team: 'Unlimited' } },
  { id: 'folders', label: 'Shared folders', values: { free: '3', pro: 'Unlimited', team: 'Unlimited' } },
  { id: 'extension', label: 'Browser extension', values: { free: true, pro: true, team: true } },
  { id: 'fulltext', label: 'Full-text search', hint: 'Search the words inside saved pages, not only their titles.', values: { free: false, pro: true, team: true } },
  { id: 'highlights', label: 'Highlights and notes', values: { free: false, pro: true, team: true } },
  { id: 'spaces', label: 'Spaces with roles', values: { free: false, pro: false, team: true } },
  { id: 'sso', label: 'Single sign-on', values: { free: false, pro: false, team: true } },
  { id: 'support', label: 'Support', values: { free: 'Community', pro: 'Email', team: 'Priority' } },
];

/**
 * Plans with the full feature table (Muzli 7, Awwwards 5): the plan names,
 * prices and buttons head the columns and stay on top while the features
 * scroll. PlanComparison from Commerce as it is; under 768 px of its own
 * width it turns into one tab per plan.
 */
export const Comparison: Story = {
  name: '3 · Comparison table',
  render: () => (
    <Block>
      {(id) => (
        <>
          <SectionHead align="center" eyebrow="Pricing" title={<span id={id}>Compare the plans</span>} description="Every feature, side by side." />
          <PlanComparison className="mt-12" plans={COMPARED_PLANS} features={COMPARED_FEATURES} />
        </>
      )}
    </Block>
  ),
  play: sections(1),
};

/* 4 · Two plans ------------------------------------------------------------- */

/**
 * Free and paid, nothing between (Awwwards 6): two cards, centred.
 * PricingSection now keeps two plans to a 56rem column.
 */
export const TwoPlans: Story = {
  name: '4 · Two plans',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)]">
      <PricingSection eyebrow="Pricing" title="Free, or everything" plans={[FREE, { ...PRO, featuresIntro: 'Everything in Free, plus:' }]} footnote={FOOTNOTE} />
    </div>
  ),
  play: sections(1),
};

/* 5 · One price ------------------------------------------------------------- */

/**
 * One plan, one price, no table (Awwwards 4, "lifetime" offers): what is
 * included on one side, the price card on the other. PricingSection is built
 * for two to four plans, so this is composed from Card.
 */
export const OnePrice: Story = {
  name: '5 · One price',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid items-center gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHead eyebrow="Pricing" title={<span id={id}>One price. Yours for good.</span>} description="Pay once, keep every update. No subscription, no seats to count." />
            <Included
              className="sm:grid-cols-2"
              items={['Unlimited links and folders', 'Full-text search', 'Highlights and notes', 'Every device', 'All future updates', 'Export to any format']}
            />
          </div>
          <Card appearance="outlined" className="flex flex-col gap-6 rounded-[var(--size-border-radius-border-radius-4xl)] p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="m-0 font-heading text-heading-s">Daybook for life</h3>
              <Badge tone="success" appearance="tonal">
                Launch price
              </Badge>
            </div>
            <BigPrice amount={89} was={129} />
            <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">One payment. 30 days to change your mind.</p>
            <Button size="lg" fullWidth rightIcon={<ArrowRight />}>
              Buy Daybook
            </Button>
          </Card>
        </div>
      )}
    </Block>
  ),
  play: sections(1),
};

/* 6 · By usage -------------------------------------------------------------- */

/** Price per reader, cheaper as the team grows. */
function perSeat(seats: number) {
  return seats <= 10 ? 12 : seats <= 50 ? 10 : 8;
}

function UsageCalculator({ titleId }: { titleId: string }) {
  const [seats, setSeats] = useState(12);
  const rate = perSeat(seats);
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <SectionHead eyebrow="Pricing" title={<span id={titleId}>Pay per reader</span>} description="Move the slider to your team’s size. The price per reader drops at 11 and at 51." />
      <Card appearance="outlined" className="flex flex-col gap-8 rounded-[var(--size-border-radius-border-radius-4xl)] p-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]" aria-hidden>
              Readers
            </span>
            <span className="font-heading text-heading-l tabular-nums text-[var(--color-text-text)]" aria-hidden>
              {seats}
            </span>
          </div>
          <Slider
            aria-label="Readers"
            min={1}
            max={200}
            value={[seats]}
            onValueChange={([v]) => setSeats(v)}
            formatValue={(v) => `${v} readers`}
          />
          <div className="flex justify-between font-body text-body-s text-[var(--color-text-text-subtle)]" aria-hidden>
            <span>1</span>
            <span>200</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 border-0 border-t border-solid border-[var(--color-border-border-subtle)] pt-6" aria-live="polite">
          <BigPrice amount={seats * rate} per="month" />
          <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">
            {seats} × ${rate} per reader, billed monthly
          </p>
        </div>
        <Button size="lg" fullWidth>
          Start a 14-day trial
        </Button>
      </Card>
    </div>
  );
}

/**
 * The price follows a quantity (Muzli 2, Awwwards 4): a slider for the team's
 * size, the total under it, read out politely when it changes. Composed from
 * Card and Slider: no usage-pricing block yet (gap).
 */
export const Usage: Story = {
  name: '6 · By usage, with a slider',
  render: () => <Block>{(id) => <UsageCalculator titleId={id} />}</Block>,
  play: sections(1),
};

/* 7 · Tiers and FAQ ---------------------------------------------------------- */

/**
 * The plans, and the questions people ask before paying right under them
 * (Muzli 2; common on SaaS pricing pages). PricingSection + FaqSection, two
 * sections in a row.
 */
export const TiersAndFaq: Story = {
  name: '7 · Tiers and questions',
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)]">
      <PricingSection eyebrow="Pricing" title="Pay for what you read" plans={[FREE, PRO, TEAM]} footnote={FOOTNOTE} className="pb-0" />
      <FaqSection
        title="Questions before you pay"
        description="Anything else? Write to us, a person answers within a day."
        items={[
          { question: 'Can I switch plans later?', answer: 'Yes, at any time. Moving up starts at once; moving down takes effect at the end of the period you paid for.' },
          { question: 'What happens to my links if I stop paying?', answer: 'Nothing is deleted. Your library goes back to Free: you keep reading everything, and saving more waits until you are under 500 links.' },
          { question: 'Do you offer discounts for students and non-profits?', answer: 'Half price on Pro and Team. Write to us from your school or organisation address.' },
          { question: 'Which payment methods do you accept?', answer: 'Cards, Apple Pay and Google Pay; invoices for Team and Enterprise.' },
        ]}
      />
    </div>
  ),
  play: sections(2),
};
