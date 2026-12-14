import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowRight, ChatBubble, CheckCircle, Mail, MapPin, Phone, Building, HeadsetHelp } from 'iconoir-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../ui/accordion';
import { Button } from '../../ui/button';
import { Calendar } from '../../ui/calendar';
import { Chip } from '../../ui/chip';
import { Field } from '../../ui/field';
import { Label } from '../../ui/label';
import { MapView } from '../../ui/map-view';
import { TextArea } from '../../ui/textarea';
import { TextField } from '../../ui/text-field';
import { DEMO_TEAM } from './demo-data';
import { SectionHead } from './feature-shared';
import { LandingCard } from './landing-cards';

/**
 * Contact blocks: the familiar SaaS schemes from Muzli (19 contact pages)
 * and Awwwards Elements 2026 (59 contact + 51 forms), 14.12. Catalogue:
 * project doc claude/landing-block-schemes.md. Forms answer in place: the
 * form gives way to a short "sent" note that a screen reader hears.
 * Product, people, addresses and copy are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Contact',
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

/** A labelled text field: Label above, the field full width. */
function Input({ label, type = 'text', name, autoComplete, required }: { label: string; type?: string; name: string; autoComplete?: string; required?: boolean }) {
  const id = useId();
  return (
    <Field required={required}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <TextField id={id} type={type} name={name} autoComplete={autoComplete} required={required} widthSize="full" heightSize="lg" />
    </Field>
  );
}

/** The note that replaces a sent form. */
function Sent({ title, children, again, onAgain }: { title: string; children: ReactNode; again: string; onAgain: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <CheckCircle aria-hidden className="size-8 text-[var(--color-icon-icon-success)]" />
      <p className="m-0 font-heading text-heading-s text-[var(--color-text-text)]">{title}</p>
      <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{children}</p>
      <Button appearance="outlined" onClick={onAgain} className="mt-2">
        {again}
      </Button>
    </div>
  );
}

/**
 * The contact form: name, email, message, send. `role="status"` wraps it
 * so the "sent" note is read out when it takes the form's place.
 */
function ContactForm({ topics, className }: { topics?: string[]; className?: string }) {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState<string | undefined>(topics?.[0]);
  const message = useId();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <div role="status" className={className}>
      {sent ? (
        <Sent title="Message sent" again="Write another" onAgain={() => setSent(false)}>
          We'll answer within one working day, usually sooner.
        </Sent>
      ) : (
        <form onSubmit={submit} aria-label="Contact form" className="flex flex-col gap-5">
          {topics && (
            <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
              <legend className="mb-2 p-0 font-body text-body-m font-semibold text-[var(--color-text-text)]">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <Chip key={t} toggleable size="lg" pressed={topic === t} onPressedChange={() => setTopic(t)}>
                    {t}
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Name" name="name" autoComplete="name" required />
            <Input label="Email" type="email" name="email" autoComplete="email" required />
          </div>
          <TextArea id={message} name="message" label="Message" rows={4} required />
          <Button type="submit" size="lg" className="self-start" rightIcon={<ArrowRight />}>
            Send message
          </Button>
        </form>
      )}
    </div>
  );
}

const fillAndSend: Story['play'] = async ({ canvasElement }) => {
  const c = within(canvasElement);
  await userEvent.type(c.getByRole('textbox', { name: /Name/ }), 'Lena Koleva');
  await userEvent.type(c.getByRole('textbox', { name: /Email/ }), 'lena@lumen.example');
  await userEvent.type(c.getByRole('textbox', { name: /Message/ }), 'Can schools get a discount?');
  await userEvent.click(c.getByRole('button', { name: 'Send message' }));
  await expect(c.getByRole('status')).toHaveTextContent('Message sent');
  // And back to an empty form, so the story rests on the scheme itself.
  await userEvent.click(c.getByRole('button', { name: 'Write another' }));
  await expect(c.getByRole('button', { name: 'Send message' })).toBeInTheDocument();
};

const CHANNELS = [
  { icon: <Mail />, label: 'Email', value: 'hello@daybook.example', href: 'mailto:hello@daybook.example' },
  { icon: <Phone />, label: 'Phone', value: '+351 21 000 0420', href: 'tel:+351210000420' },
  { icon: <MapPin />, label: 'Studio', value: 'Rua do Açúcar 64, 1950-010 Lisbon' },
];

/* 1 · Split: contacts left, form right --------------------------------------- */

/**
 * The most common contact page (Muzli 6, Awwwards 10): ways to reach the
 * team on the start side, the form on the end side; stacked on a phone.
 */
export const SplitForm: Story = {
  name: '1 · Contacts and a form',
  render: () => (
    <Block>
      {(id) => (
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div className="flex flex-col gap-8">
            <SectionHead title={<span id={id}>Get in touch</span>} description="Questions about Daybook, a school licence, or a bug: a person reads every message." />
            <dl className="m-0 flex flex-col gap-5">
              {CHANNELS.map((c) => (
                // dt and dd sit right inside the div (axe: dlitem); the icon rides in the dt, placed in the start gutter.
                <div key={c.label} className="relative flex min-h-11 flex-col justify-center ps-15">
                  <dt className="font-body text-body-s text-[var(--color-text-text-subtle)]">
                    <span aria-hidden className="absolute top-0 left-0 grid size-11 place-items-center rounded-full bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-icon-icon-primary)] [&_svg]:size-5">
                      {c.icon}
                    </span>
                    {c.label}
                  </dt>
                  <dd className="m-0 font-body text-body-m font-semibold text-[var(--color-text-text)]">
                    {c.href ? (
                      <a href={c.href} className="text-[var(--color-text-text)]">
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <LandingCard surface="outlined" className="p-6 sm:p-8">
            <ContactForm />
          </LandingCard>
        </div>
      )}
    </Block>
  ),
  play: async (ctx) => {
    await oneSection?.(ctx);
    await fillAndSend?.(ctx);
  },
};

/* 2 · Channel cards ---------------------------------------------------------------- */

const DESKS = [
  { icon: <Building />, hue: 'primary' as const, title: 'Sales', text: 'Licences for schools, libraries and teams of 10 or more.', action: 'Talk to sales', href: '#sales' },
  { icon: <HeadsetHelp />, hue: 'success' as const, title: 'Support', text: 'Something not working? We answer within the hour on weekdays.', action: 'Open a ticket', href: '#support' },
  { icon: <ChatBubble />, hue: 'secondary' as const, title: 'Press', text: 'Interviews, logos and the story so far.', action: 'Write to us', href: '#press' },
];

/**
 * One card per reason to write (Muzli 3): each says who answers and takes
 * the reader straight there. LandingCard (tonal) with an outlined button.
 */
export const ChannelCards: Story = {
  name: '2 · Channel cards',
  render: () => (
    <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead align="center" title={<span id={id}>How can we help?</span>} description="Pick the desk that fits; it reaches the right person first time." />
          <ul role="list" className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {DESKS.map((d) => (
              <li key={d.title} className="flex">
                <LandingCard surface="tonal" hue={d.hue} className="w-full items-start gap-4 p-6 lg:p-8">
                  <span aria-hidden className="grid size-12 place-items-center rounded-[var(--size-border-radius-border-radius-xl)] bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon-primary)] [&_svg]:size-6">
                    {d.icon}
                  </span>
                  <h3 className="m-0 font-heading text-heading-s">{d.title}</h3>
                  <p className="m-0 grow font-body text-body-m">{d.text}</p>
                  <Button asChild appearance="outlined" tone="neutral" rightIcon={<ArrowRight />}>
                    <a href={d.href}>{d.action}</a>
                  </Button>
                </LandingCard>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 3 · Form + FAQ under it ---------------------------------------------------------------- */

const QUICK = [
  { q: 'How fast do you answer?', a: 'Within one working day; support tickets within the hour on weekdays.' },
  { q: 'Can I get a refund?', a: 'Yes, within 30 days of any payment, no questions asked.' },
  { q: 'Do you offer school licences?', a: 'Yes: half price for students and teachers, and a flat price for whole schools.' },
];

/**
 * The form, and under it the answers people usually came for (Muzli 3):
 * the FAQ saves a message. One centred column.
 */
export const FormAndFaq: Story = {
  name: '3 · Form and FAQ',
  render: () => (
    <Block>
      {(id) => (
        <div className="mx-auto flex max-w-[44rem] flex-col gap-12">
          <SectionHead align="center" title={<span id={id}>Write to us</span>} description="Or check the answers below first: they cover most questions." />
          <LandingCard surface="outlined" className="p-6 sm:p-8">
            <ContactForm />
          </LandingCard>
          <div className="flex flex-col gap-4">
            <h3 className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">Quick answers</h3>
            <Accordion type="single" collapsible>
              {QUICK.map((it) => (
                <AccordionItem key={it.q} value={it.q}>
                  <AccordionTrigger className="text-body-l">{it.q}</AccordionTrigger>
                  <AccordionContent className="text-body-m text-[var(--color-text-text-subtle)]">{it.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 4 · Offices by country with people ------------------------------------------------------- */

const OFFICES = [
  { city: 'Lisbon', country: 'Portugal', address: 'Rua do Açúcar 64, 1950-010', person: 'nora' },
  { city: 'Berlin', country: 'Germany', address: 'Oranienstraße 18, 10999', person: 'lea' },
  { city: 'Toronto', country: 'Canada', address: '220 King Street West, M5H 1K4', person: 'sam' },
];

/**
 * Where the company is, and who to ask there (Muzli 1): a card per office
 * with the address and one person's face, name and email.
 */
export const Offices: Story = {
  name: '4 · Offices with people',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Our offices</span>} description="Drop by: there's always coffee and somebody reading." />
          <ul role="list" className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {OFFICES.map((o) => {
              const p = DEMO_TEAM.find((m) => m.id === o.person)!;
              const first = p.name.split(' ')[0]!.toLowerCase();
              return (
                <li key={o.city} className="flex">
                  <LandingCard surface="outlined" className="w-full gap-6 p-6">
                    <div className="flex flex-col gap-1">
                      <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">{o.country}</p>
                      <h3 className="m-0 font-heading text-heading-m text-[var(--color-text-text)]">{o.city}</h3>
                      <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{o.address}</p>
                    </div>
                    <div className="flex items-center gap-3 border-t border-solid border-x-0 border-b-0 border-[var(--color-border-border-subtle)] pt-5">
                      <img src={p.avatar} alt="" className="size-12 rounded-full object-cover" />
                      <div className="flex min-w-0 flex-col">
                        <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{p.name}</span>
                        <a href={`mailto:${first}@daybook.example`} className="truncate font-body text-body-s text-[var(--color-text-text-link)]">
                          {first}@daybook.example
                        </a>
                      </div>
                    </div>
                  </LandingCard>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 5 · Contacts + map ------------------------------------------------------------------------- */

/**
 * Where to find the studio (Muzli 1, Awwwards 3): the address and hours
 * beside a map in the theme's colours. MapView with one point and no list.
 */
export const WithMap: Story = {
  name: '5 · Contacts and a map',
  parameters: { visual: { mask: ['[data-slot=map-view-canvas]'] } },
  render: () => (
    <Block>
      {(id) => (
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHead title={<span id={id}>Visit the studio</span>} description="Five minutes from Santa Apolónia station, on the riverside." />
            <dl className="m-0 grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <dt className="font-body text-body-s text-[var(--color-text-text-subtle)]">Address</dt>
                <dd className="m-0 font-body text-body-m text-[var(--color-text-text)]">
                  Rua do Açúcar 64
                  <br />
                  1950-010 Lisbon
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-body text-body-s text-[var(--color-text-text-subtle)]">Open</dt>
                <dd className="m-0 font-body text-body-m text-[var(--color-text-text)]">
                  Mon–Fri
                  <br />
                  10:00–18:00
                </dd>
              </div>
            </dl>
            <Button asChild appearance="outlined" className="self-start" rightIcon={<ArrowRight />}>
              <a href="#directions">Get directions</a>
            </Button>
          </div>
          <MapView aria-label="Map: the Daybook studio in Lisbon" points={[{ id: 'studio', name: 'Daybook studio', address: 'Rua do Açúcar 64', lng: -9.1047, lat: 38.7351 }]} defaultSelectedId="studio" zoom={14} list="none" height={420} className="overflow-hidden rounded-[var(--size-border-radius-border-radius-5xl)]" />
        </div>
      )}
    </Block>
  ),
  play: oneSection,
};

/* 6 · "What do you need?" chips + form ------------------------------------------------------------ */

/**
 * The reader says what it's about before writing (Muzli 1, Awwwards 4):
 * chips route the message; the rest of the form stays short.
 */
export const NeedChips: Story = {
  name: '6 · “What do you need?” and a form',
  render: () => (
    <Block className="bg-[var(--color-bg-neutral-bg-neutral-subtler)]">
      {(id) => (
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <SectionHead title={<span id={id}>Tell us what you need</span>} description="Pick one; it goes straight to the person who handles it." />
          <LandingCard surface="outlined" className="bg-[var(--color-bg-surface-bg-surface)] p-6 sm:p-8">
            <ContactForm topics={['A demo', 'Pricing', 'A school licence', 'Something broke', 'Other']} />
          </LandingCard>
        </div>
      )}
    </Block>
  ),
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Pricing' }));
    await expect(c.getByRole('button', { name: 'Pricing' })).toHaveAttribute('aria-pressed', 'true');
    await expect(c.getByRole('button', { name: 'A demo' })).toHaveAttribute('aria-pressed', 'false');
  },
};

/* 7 · Booking calendar ------------------------------------------------------------------------------- */

const SLOTS = ['09:30', '10:30', '11:30', '14:00', '15:00', '16:30'];

/**
 * Book a call instead of writing (Muzli 1, Awwwards 1): a day in the
 * calendar, a time from the free slots, one button. Calendar + Chips.
 */
export const Booking: Story = {
  name: '7 · Book a call',
  render: function Render() {
    const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 15));
    const [slot, setSlot] = useState<string>();
    const [booked, setBooked] = useState(false);
    const dayLabel = day?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    return (
      <Block>
        {(id) => (
          <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
            <div className="flex flex-col gap-6">
              <SectionHead title={<span id={id}>Book a 20‑minute demo</span>} description="Ada or Sam walk you through Daybook with your own bookmarks. Times are Lisbon time." />
              <div className="flex items-center gap-3">
                <img src={DEMO_TEAM[2]!.avatar} alt="" className="size-12 rounded-full object-cover" />
                <img src={DEMO_TEAM[5]!.avatar} alt="" className="-ms-6 size-12 rounded-full border-2 border-solid border-[var(--color-bg-surface-bg-surface)] object-cover" />
                <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">
                  {DEMO_TEAM[2]!.name} and {DEMO_TEAM[5]!.name}
                </span>
              </div>
            </div>
            <LandingCard surface="outlined" className="p-4 sm:p-6">
              <div role="status">
                {booked ? (
                  <Sent title="You're booked" again="Pick another time" onAgain={() => setBooked(false)}>
                    {dayLabel} at {slot}. The invitation is on its way to your inbox.
                  </Sent>
                ) : (
                  <div className="grid gap-6 md:grid-cols-[auto_1fr]">
                    <Calendar mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11, 1)} disabled={{ dayOfWeek: [0, 6] }} />
                    <div className="flex flex-col gap-4">
                      <p className="m-0 font-body text-body-m font-semibold text-[var(--color-text-text)]">{dayLabel ?? 'Pick a day'}</p>
                      <div role="group" aria-label="Free times" className="grid grid-cols-3 gap-2 md:grid-cols-2">
                        {SLOTS.map((s) => (
                          <Chip key={s} toggleable size="lg" pressed={slot === s} onPressedChange={() => setSlot(s)} className="w-full justify-center">
                            {s}
                          </Chip>
                        ))}
                      </div>
                      <Button size="lg" disabled={!day || !slot} onClick={() => setBooked(true)} className="mt-auto">
                        Book this time
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </LandingCard>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection?.(ctx);
    const c = within(ctx.canvasElement);
    await userEvent.click(c.getByRole('button', { name: '10:30' }));
    await userEvent.click(c.getByRole('button', { name: 'Book this time' }));
    await expect(c.getByRole('status')).toHaveTextContent('Tuesday 15 December at 10:30');
    await userEvent.click(c.getByRole('button', { name: 'Pick another time' }));
    await expect(c.getByRole('button', { name: '10:30' })).toHaveAttribute('aria-pressed', 'true');
  },
};
