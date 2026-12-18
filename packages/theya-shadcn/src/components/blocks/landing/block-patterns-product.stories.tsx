import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { CartPlus, Check, Download, Expand, Laptop, Puzzle, SmartphoneDevice, Terminal, Truck } from 'iconoir-react';
import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../ui/accordion';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Lightbox } from '../../ui/lightbox';
import { NumberField } from '../../ui/number-field';
import { Price } from '../../ui/price';
import { Rating } from '../../ui/rating';
import { SwatchPicker } from '../../ui/swatch-picker';
import { ToggleGroup, ToggleGroupItem } from '../../ui/toggle-group';
import { SectionHead } from './feature-shared';

/**
 * Product page blocks: the familiar schemes from Muzli (33 product pages,
 * mostly shops) and Awwwards Elements 2026 (34 products), 18.12. Catalogue:
 * project doc claude/landing-block-schemes.md. Demo: a ceramics and pantry
 * shop, and the Bookmarks app for the download block. All products invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Product',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

/** One h2 (the page's h1 is the product name in story 1, so it checks h1 or h2), no sideways scroll. */
const oneSection: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const headings = [...canvas.queryAllByRole('heading', { level: 1 }), ...canvas.queryAllByRole('heading', { level: 2 })];
  await expect(headings).toHaveLength(1);
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

/** A display-scale section with its heading as the label. */
function Block({ children, className }: { children: (titleId: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <section data-scale="display" aria-labelledby={`${id}-title`} className={cn('section-display bg-[var(--color-bg-surface-bg-surface)]', className)}>
      <div className="container-display">{children(`${id}-title`)}</div>
    </section>
  );
}

const photo = (name: string) => `asset-examples/photos/${name}.webp`;
const rounded = 'rounded-[var(--size-border-radius-border-radius-3xl)]';
const stars = (value: number) => <Rating readOnly value={value} size="sm" formatLabel={(v, m) => `Rated ${v} out of ${m}`} />;

const PLATE = {
  name: 'Stone dinner plate',
  price: 34,
  rating: 4.8,
  reviews: 126,
  summary: 'Thrown by hand in a small studio, glazed inside, raw stone at the rim. Every plate is a little different.',
  images: [
    { src: photo('plate-chili-stone'), alt: 'The plate with a chilli and herb salad, seen from above' },
    { src: photo('plate-teal-sesame'), alt: 'The teal glaze with a sesame dish' },
    { src: photo('plate-chicken-dark'), alt: 'The plate on a dark table with roast chicken' },
    { src: photo('still-blue-plates'), alt: 'A stack of plates in three glazes' },
  ],
};

const GLAZES = [
  { value: 'slate', label: 'Slate', color: '#5b6168' },
  { value: 'teal', label: 'Teal', color: '#2f7f7a' },
  { value: 'sand', label: 'Sand', color: '#d8c3a2' },
  { value: 'ink', label: 'Ink', color: '#23283a', unavailable: true },
];

/** The "Added" answer after a buy button: in place, read out, with a way on. */
function AddedNote({ count, name }: { count: number; name: string }) {
  return (
    <p role="status" className="m-0 flex min-h-6 items-center gap-2 font-body text-body-s text-[var(--color-text-text-success)]">
      {count > 0 && (
        <>
          <Check aria-hidden className="size-4 shrink-0" />
          <span>
            {count} × {name} in your cart. <a href="#cart" className="text-[var(--color-text-text)] underline underline-offset-4">View cart</a>
          </span>
        </>
      )}
    </p>
  );
}

/* 1 · Gallery left, buy box right --------------------------------------------- */

/**
 * The classic product page (10 of 33 on Muzli, 4 on Awwwards): photos on
 * one side, everything needed to buy on the other. The large photo opens in
 * Lightbox; thumbnails switch it. Options, quantity, one main button; what
 * was added is said in place.
 */
export const GalleryAndBuy: Story = {
  name: '1 · Gallery and buy box',
  render: function Render() {
    const titleId = useId();
    const [shown, setShown] = useState(0);
    const [zoom, setZoom] = useState(false);
    const [glaze, setGlaze] = useState('slate');
    const [size, setSize] = useState('27');
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(0);
    const glazeLabel = GLAZES.find((g) => g.value === glaze)?.label;
    return (
      <section data-scale="display" aria-labelledby={titleId} className="section-display bg-[var(--color-bg-surface-bg-surface)]">
        <div className="container-display grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setZoom(true)} aria-label={`Open photo ${shown + 1} of ${PLATE.images.length} full size`} className={cn('group relative m-0 block flex-1 cursor-zoom-in self-start overflow-hidden border-0 bg-transparent p-0', rounded)}>
              <img src={PLATE.images[shown].src} alt={PLATE.images[shown].alt} className="block aspect-[4/5] w-full object-cover" />
              <span aria-hidden className="absolute end-4 top-4 flex size-10 items-center justify-center rounded-full bg-[var(--color-bg-surface-bg-surface)] text-[var(--color-icon-icon)] opacity-90">
                <Expand className="size-5" />
              </span>
            </button>
            <ul role="list" aria-label="Photos" className="m-0 flex list-none gap-3 p-0 sm:w-20 sm:flex-col">
              {PLATE.images.map((img, i) => (
                <li key={img.src} className="w-16 sm:w-20">
                  <button
                    type="button"
                    aria-label={`Photo ${i + 1}`}
                    aria-current={i === shown || undefined}
                    onClick={() => setShown(i)}
                    className={cn(
                      'm-0 block w-full cursor-pointer overflow-hidden rounded-[var(--size-border-radius-border-radius-lg)] border-2 border-solid bg-transparent p-0',
                      i === shown ? 'border-[var(--color-border-border-primary)]' : 'border-transparent',
                    )}
                  >
                    <img src={img.src} alt="" className="aspect-square w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            <Lightbox images={PLATE.images} open={zoom} onOpenChange={setZoom} index={shown} onIndexChange={setShown} title={`${PLATE.name} photos`} />
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="m-0 font-body text-body-s font-semibold uppercase tracking-wide text-[var(--color-text-text-subtle)]">Tableware</p>
              <h1 id={titleId} className="m-0 font-heading text-heading-xl text-balance text-[var(--color-text-text)] md:text-heading-2xl">
                {PLATE.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                {stars(PLATE.rating)}
                <a href="#reviews" className="font-body text-body-s text-[var(--color-text-text-subtle)] underline underline-offset-4">
                  {PLATE.reviews} reviews
                </a>
              </div>
              <Price amount={PLATE.price} size="xl" />
              <p className="m-0 max-w-[36rem] font-body text-body-m text-[var(--color-text-text-subtle)]">{PLATE.summary}</p>
            </div>

            <div className="flex flex-col gap-6">
              <SwatchPicker options={GLAZES} legend="Glaze" value={glaze} onValueChange={setGlaze} />
              <div className="flex flex-col gap-2">
                <span id={`${titleId}-size`} className="font-body text-body-m text-[var(--color-text-text)]">
                  Size
                </span>
                <ToggleGroup type="single" appearance="outlined" size="md" aria-labelledby={`${titleId}-size`} value={size} onValueChange={(v) => v && setSize(v)}>
                  <ToggleGroupItem value="21">21 cm</ToggleGroupItem>
                  <ToggleGroupItem value="27">27 cm</ToggleGroupItem>
                  <ToggleGroupItem value="31">31 cm</ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-end gap-3">
                <NumberField label="Quantity" value={qty} onValueChange={setQty} min={1} max={12} widthSize="sm" />
                {/* xl = 40px, the height of NumberField and the size toggles. */}
                <Button size="xl" leftIcon={<CartPlus />} className="min-w-[12rem] flex-1" onClick={() => setAdded((n) => n + qty)}>
                  Add to cart
                </Button>
              </div>
              <AddedNote count={added} name={`${PLATE.name}, ${glazeLabel}, ${size} cm`} />
              <p className="m-0 flex items-center gap-2 font-body text-body-s text-[var(--color-text-text-subtle)]">
                <Truck aria-hidden className="size-4 shrink-0" />
                Ships in 2–3 days. Free over €60.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  },
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Photo 2' }));
    await expect(canvas.getByRole('button', { name: 'Photo 2' })).toHaveAttribute('aria-current', 'true');
    await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }));
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('1 × Stone dinner plate, Slate, 27 cm in your cart.'));
  },
};

/* 2 · Product grid ---------------------------------------------------------------- */

interface Item {
  id: string;
  name: string;
  detail: string;
  price: number;
  compareAt?: number;
  image: string;
  badge?: string;
}

const PANTRY: Item[] = [
  { id: 'plums', name: 'Plum and cardamom jam', detail: '240 g jar', price: 7.5, image: photo('still-plums-dark') },
  { id: 'oranges', name: 'Bitter orange marmalade', detail: '240 g jar', price: 7, image: photo('still-oranges-spice'), badge: 'New' },
  { id: 'coffee', name: 'House espresso beans', detail: '500 g bag', price: 16, image: photo('still-coffee-plums') },
  { id: 'cinnamon', name: 'Ceylon cinnamon sticks', detail: '60 g tin', price: 6.5, compareAt: 8, image: photo('still-cinnamon-smoke') },
  { id: 'pomegranate', name: 'Pomegranate molasses', detail: '250 ml bottle', price: 9, image: photo('still-pomegranates') },
  { id: 'limes', name: 'Salted lime pickle', detail: '200 g jar', price: 6, image: photo('still-limes-slate') },
  { id: 'grapes', name: 'Dried muscat grapes', detail: '200 g bag', price: 8.5, image: photo('still-grapes-gray') },
  { id: 'berries', name: 'Blackcurrant cordial', detail: '500 ml bottle', price: 11, image: photo('still-teal-berries') },
];

/**
 * A grid of products (6 of 34): photo, name, price, and a button that adds
 * without leaving the page. The name is the link to the product; the button
 * says which product it adds.
 */
export const ProductGrid: Story = {
  name: '2 · Product grid',
  render: function Render() {
    const [cart, setCart] = useState<string[]>([]);
    const last = PANTRY.find((p) => p.id === cart[cart.length - 1]);
    return (
      <Block>
        {(id) => (
          <div className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead title={<span id={id}>From the pantry</span>} description="Small batches from the kitchen behind the shop." />
              <p role="status" className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">
                {last ? `${last.name} added. ${cart.length} in your cart.` : ''}
              </p>
            </div>
            <ul role="list" className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-10 p-0 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {PANTRY.map((p) => {
                const inCart = cart.filter((c) => c === p.id).length;
                return (
                  <li key={p.id}>
                    <article className="flex h-full flex-col gap-3">
                      <div className="relative">
                        <img src={p.image} alt="" loading="lazy" className={cn('aspect-square w-full object-cover', rounded)} />
                        {p.badge && (
                          <Badge tone="primary" appearance="filled" className="absolute start-3 top-3">
                            {p.badge}
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                        <h3 className="m-0 font-heading text-heading-xs text-balance text-[var(--color-text-text)]">
                          <a href={`#${p.id}`} className="text-inherit no-underline hover:underline focus-visible:underline">
                            {p.name}
                          </a>
                        </h3>
                        <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">{p.detail}</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Price amount={p.price} currency="EUR" compareAt={p.compareAt} size="md" />
                        <Button appearance={inCart ? 'tonal' : 'outlined'} leftIcon={inCart ? <Check /> : <CartPlus />} aria-label={`Add ${p.name} to cart`} onClick={() => setCart((c) => [...c, p.id])}>
                          Add
                        </Button>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Add House espresso beans to cart' }));
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('House espresso beans added. 1 in your cart.'));
  },
};

/* 3 · Specs accordion under the buy box -------------------------------------- */

/**
 * The short buy box, then the long details folded away under it (5 of 33):
 * what it is, size and care, shipping. The first section starts open, so the
 * most asked question is answered without a click.
 */
export const SpecsAccordion: Story = {
  name: '3 · Details accordion',
  render: function Render() {
    const [added, setAdded] = useState(0);
    return (
      <Block>
        {(id) => (
          <div className="mx-auto flex max-w-[48rem] flex-col gap-10">
            <div className="flex flex-col gap-3">
              {/* Wide: the title and price start at the photo's top, the button ends at its bottom. */}
              <div className="flex flex-col gap-6 sm:flex-row">
                <img src={photo('still-blue-plates')} alt="" className={cn('aspect-square w-full object-cover sm:w-48', rounded)} />
                <div className="flex flex-1 flex-col justify-between gap-6">
                  <div className="flex flex-col gap-1">
                    <h2 id={id} className="m-0 font-heading text-heading-l text-[var(--color-text-text)]">
                      Stone plates, set of four
                    </h2>
                    <div className="flex flex-wrap items-center gap-3">
                      <Price amount={120} compareAt={136} currency="EUR" size="lg" />
                      {stars(4.9)}
                    </div>
                  </div>
                  <Button size="xl" leftIcon={<CartPlus />} className="self-start" onClick={() => setAdded((n) => n + 1)}>
                    Add set to cart
                  </Button>
                </div>
              </div>
              {/* Under the row, so the button stays on the photo's bottom edge. */}
              <AddedNote count={added} name="Stone plates, set of four" />
            </div>
            <Accordion type="multiple" defaultValue={['about']}>
              <AccordionItem value="about">
                <AccordionTrigger>About the plates</AccordionTrigger>
                <AccordionContent>
                  <p className="m-0">One of each glaze: slate, teal, sand and ink. Thrown on the wheel, dried for a week, fired twice. Small marks from the kiln are part of each plate.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="size">
                <AccordionTrigger>Size and care</AccordionTrigger>
                <AccordionContent>
                  <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                    <dt className="text-[var(--color-text-text-subtle)]">Diameter</dt>
                    <dd className="m-0">27 cm</dd>
                    <dt className="text-[var(--color-text-text-subtle)]">Weight</dt>
                    <dd className="m-0">About 780 g each</dd>
                    <dt className="text-[var(--color-text-text-subtle)]">Dishwasher</dt>
                    <dd className="m-0">Yes, up to 60 °C</dd>
                    <dt className="text-[var(--color-text-text-subtle)]">Oven</dt>
                    <dd className="m-0">Yes, up to 200 °C; not on a flame</dd>
                  </dl>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger>Shipping and returns</AccordionTrigger>
                <AccordionContent>
                  <p className="m-0">Packed in paper, shipped in 2–3 days. Free shipping over €60. Not right? Send it back within 30 days; a plate that arrives broken is replaced at no cost.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    await expect(canvas.getByRole('button', { name: 'About the plates' })).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(canvas.getByRole('button', { name: 'Size and care' }));
    await expect(canvas.getByText('About 780 g each')).toBeVisible();
  },
};

/* 4 · Download options as cards ----------------------------------------------- */

const DOWNLOADS = [
  { id: 'desktop', icon: Laptop, title: 'Desktop app', needs: 'For laptops and desktops, 64-bit', file: 'Version 4.2 · 96 MB', recommended: true },
  { id: 'phone', icon: SmartphoneDevice, title: 'Phone and tablet', needs: 'From the app store on your device', file: 'Version 4.2 · 38 MB' },
  { id: 'extension', icon: Puzzle, title: 'Browser extension', needs: 'Save a page in one click', file: 'Version 2.7 · 1 MB' },
  { id: 'cli', icon: Terminal, title: 'Command line', needs: 'For scripts and servers', file: 'Version 1.9 · 12 MB' },
];

/**
 * Ways to get the app, one card each (1 of 34, and every app site has
 * one). The card for this device is marked and comes first; each button
 * names what it downloads.
 */
export const DownloadOptions: Story = {
  name: '4 · Download options as cards',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Get Bookmarks</span>} description="Free on every device. Your library follows you." align="center" />
          <ul role="list" className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {DOWNLOADS.map((d) => {
              const Icon = d.icon;
              return (
                <li key={d.id}>
                  <article
                    className={cn(
                      'flex h-full flex-col gap-5 border border-solid p-6',
                      rounded,
                      d.recommended ? 'border-[var(--color-border-border-primary)] bg-[var(--color-bg-surface-bg-surface-raised,var(--color-bg-surface-bg-surface))] shadow-[var(--shadow-elevation-raised,none)]' : 'border-[var(--color-border-border-subtle)]',
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span aria-hidden className="flex size-12 items-center justify-center rounded-[var(--size-border-radius-border-radius-xl)] bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-icon-icon-primary)]">
                        <Icon className="size-6" />
                      </span>
                      {d.recommended && <Badge tone="primary">For this device</Badge>}
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <h3 className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">{d.title}</h3>
                      <p className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">{d.needs}</p>
                      <p className="m-0 font-body text-body-s tabular-nums text-[var(--color-text-text-subtle)]">{d.file}</p>
                    </div>
                    <Button asChild appearance={d.recommended ? 'filled' : 'outlined'} leftIcon={<Download />} fullWidth>
                      <a href={`#download-${d.id}`} aria-label={`Download the ${d.title.toLowerCase()}`}>
                        Download
                      </a>
                    </Button>
                  </article>
                </li>
              );
            })}
          </ul>
          <p className="m-0 text-center font-body text-body-s text-[var(--color-text-text-subtle)]">
            Older versions and checksums are on the <a href="#releases" className="text-[var(--color-text-text)] underline underline-offset-4">releases page</a>.
          </p>
        </div>
      )}
    </Block>
  ),
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    await expect(canvas.getByRole('link', { name: 'Download the desktop app' })).toBeVisible();
    await expect(canvas.getAllByRole('link', { name: /^Download the / })).toHaveLength(DOWNLOADS.length);
  },
};
