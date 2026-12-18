import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ArrowUpRight } from 'iconoir-react';
import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/utils';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { MapView, type MapPoint } from '../../ui/map-view';
import { SectionHead } from './feature-shared';

/**
 * Map blocks: the familiar schemes from Awwwards Elements 2026 (41 map
 * shots), 18.12. Catalogue: project doc claude/landing-block-schemes.md.
 * Demo: a small chain of grocery shops in Lisbon, and where its online shop
 * delivers. Shops, addresses and delivery times are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Maps',
  parameters: {
    layout: 'fullscreen',
    docs: { source: { type: 'code' } },
    // The base map comes from live tiles and WebGL.
    visual: { mask: ['[data-slot=map-view-canvas]'] },
  },
};
export default meta;
type Story = StoryObj;

const oneSection: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(1);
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

const SHOPS: MapPoint[] = [
  { id: 'baixa', name: 'Pantry · Baixa', address: 'Rua dos Fanqueiros 140', lng: -9.1364, lat: 38.7112 },
  { id: 'principe-real', name: 'Pantry · Príncipe Real', address: 'Rua da Escola Politécnica 58', lng: -9.1497, lat: 38.7171 },
  { id: 'graca', name: 'Pantry · Graça', address: 'Rua da Graça 77', lng: -9.1312, lat: 38.7175 },
  { id: 'arroios', name: 'Pantry · Arroios', address: 'Rua Morais Soares 21', lng: -9.1347, lat: 38.7311 },
  { id: 'campo-ourique', name: 'Pantry · Campo de Ourique', address: 'Rua Coelho da Rocha 92', lng: -9.1652, lat: 38.7186 },
];

const HOURS: Record<string, { hours: string; phone: string; note?: string }> = {
  baixa: { hours: 'Every day, 8:00–21:00', phone: '+351 210 000 140', note: 'Bakery counter until 14:00' },
  'principe-real': { hours: 'Mon–Sat, 9:00–20:00', phone: '+351 210 000 058' },
  graca: { hours: 'Every day, 8:00–20:00', phone: '+351 210 000 077', note: 'Pick up online orders here' },
  arroios: { hours: 'Mon–Sat, 8:30–21:00', phone: '+351 210 000 021' },
  'campo-ourique': { hours: 'Every day, 9:00–20:00', phone: '+351 210 000 092', note: 'Pick up online orders here' },
};

/* 1 · Map with a list of places ---------------------------------------------- */

/**
 * The places as a list beside the map (5 of 41): pick one in either and the
 * other follows. MapView does the pairing; on a phone the list goes under
 * the map.
 */
export const MapWithList: Story = {
  name: '1 · Map with a list of places',
  render: () => (
    <Block>
      {(id) => (
        <div className="flex flex-col gap-10">
          <SectionHead title={<span id={id}>Five shops, one city</span>} description="Fresh bread every morning, and your online order waiting at the till." />
          <MapView points={SHOPS} aria-label="Our shops" list="start" listTitle="Shops" locate height={520} />
        </div>
      )}
    </Block>
  ),
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    // The list names every shop, map or no map.
    for (const s of SHOPS) await expect(canvas.getAllByText(s.name).length).toBeGreaterThan(0);
  },
};

/* 2 · Map with an info card on a pin ------------------------------------------ */

/**
 * One place chosen, its card over the map: hours, phone, directions (3 of
 * 41). The same shops are listed under the map as plain addresses, so
 * nothing is only on the map (MapView list="none" asks for that).
 */
export const MapWithCard: Story = {
  name: '2 · Map with an info card',
  render: function Render() {
    const [selected, setSelected] = useState<string | null>('graca');
    return (
      <Block>
        {(id) => (
          <div className="flex flex-col gap-10">
            <SectionHead title={<span id={id}>Come and see us</span>} description="Pick a shop on the map for its hours and the way there." />
            <MapView
              points={SHOPS}
              aria-label="Our shops"
              list="none"
              selectedId={selected}
              onSelectedChange={setSelected}
              height={560}
              renderCard={(point) => {
                const info = HOURS[point.id];
                return (
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <p className="m-0 font-heading text-heading-xs text-[var(--color-text-text)]">{point.name}</p>
                      <p className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">{point.address}</p>
                    </div>
                    <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-body text-body-s">
                      <dt className="text-[var(--color-text-text-subtle)]">Open</dt>
                      <dd className="m-0 text-[var(--color-text-text)]">{info.hours}</dd>
                      <dt className="text-[var(--color-text-text-subtle)]">Phone</dt>
                      <dd className="m-0 text-[var(--color-text-text)]">
                        <a href={`tel:${info.phone.replace(/\s/g, '')}`} className="text-inherit">
                          {info.phone}
                        </a>
                      </dd>
                    </dl>
                    {info.note && (
                      <Badge tone="info" className="self-start">
                        {info.note}
                      </Badge>
                    )}
                    <Button asChild appearance="outlined" rightIcon={<ArrowUpRight />} className="self-start">
                      <a href={`#directions-${point.id}`}>Directions</a>
                    </Button>
                  </div>
                );
              }}
            />
            <ul role="list" aria-label="All shops" className="m-0 grid list-none gap-x-6 gap-y-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
              {SHOPS.map((s) => (
                <li key={s.id} className="flex flex-col gap-1">
                  <button
                    type="button"
                    aria-pressed={selected === s.id}
                    onClick={() => setSelected(s.id)}
                    className="m-0 cursor-pointer border-0 bg-transparent p-0 text-start font-body text-body-m font-semibold text-[var(--color-text-text)] underline-offset-4 hover:underline aria-pressed:underline"
                  >
                    {s.name}
                  </button>
                  <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">{s.address}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    const list = canvas.getByRole('list', { name: 'All shops' });
    await userEvent.click(within(list).getByRole('button', { name: 'Pantry · Arroios' }));
    await expect(within(list).getByRole('button', { name: 'Pantry · Arroios' })).toHaveAttribute('aria-pressed', 'true');
  },
};

/* 3 · Regions shaded, with a legend ------------------------------------------- */

type Speed = 'fast' | 'standard' | 'slow' | 'none';

const SPEEDS: { id: Speed; label: string; tile: string; text: string }[] = [
  { id: 'fast', label: '1–2 days', tile: 'bg-[var(--color-bg-primary-bg-primary)]', text: 'text-[var(--color-text-text-on-primary)]' },
  // A step between the two primary tokens: subtle alone sat too close to the neutral "5–7 days".
  { id: 'standard', label: '3–4 days', tile: 'bg-[color-mix(in_oklab,var(--color-bg-primary-bg-primary)_40%,var(--color-bg-primary-bg-primary-subtle))]', text: 'text-[var(--color-text-text)]' },
  { id: 'slow', label: '5–7 days', tile: 'bg-[var(--color-bg-primary-bg-primary-subtle)]', text: 'text-[var(--color-text-text)]' },
  { id: 'none', label: 'Not yet', tile: 'border border-dashed border-[var(--color-border-border)] bg-transparent', text: 'text-[var(--color-text-text-subtle)]' },
];

/** A tile map of Europe: one square per country at its rough place (column, row). */
const REGIONS: { code: string; name: string; col: number; row: number; speed: Speed }[] = [
  { code: 'IS', name: 'Iceland', col: 1, row: 1, speed: 'none' },
  { code: 'NO', name: 'Norway', col: 5, row: 1, speed: 'slow' },
  { code: 'SE', name: 'Sweden', col: 6, row: 1, speed: 'slow' },
  { code: 'FI', name: 'Finland', col: 7, row: 1, speed: 'slow' },
  { code: 'IE', name: 'Ireland', col: 2, row: 2, speed: 'slow' },
  { code: 'GB', name: 'United Kingdom', col: 3, row: 2, speed: 'standard' },
  { code: 'DK', name: 'Denmark', col: 5, row: 2, speed: 'standard' },
  { code: 'EE', name: 'Estonia', col: 7, row: 2, speed: 'slow' },
  { code: 'NL', name: 'Netherlands', col: 4, row: 3, speed: 'standard' },
  { code: 'DE', name: 'Germany', col: 5, row: 3, speed: 'standard' },
  { code: 'PL', name: 'Poland', col: 6, row: 3, speed: 'slow' },
  { code: 'LT', name: 'Lithuania', col: 7, row: 3, speed: 'slow' },
  { code: 'BE', name: 'Belgium', col: 4, row: 4, speed: 'standard' },
  { code: 'CZ', name: 'Czechia', col: 5, row: 4, speed: 'slow' },
  { code: 'SK', name: 'Slovakia', col: 6, row: 4, speed: 'slow' },
  { code: 'FR', name: 'France', col: 3, row: 5, speed: 'standard' },
  { code: 'CH', name: 'Switzerland', col: 4, row: 5, speed: 'slow' },
  { code: 'AT', name: 'Austria', col: 5, row: 5, speed: 'slow' },
  { code: 'HU', name: 'Hungary', col: 6, row: 5, speed: 'slow' },
  { code: 'RO', name: 'Romania', col: 7, row: 5, speed: 'none' },
  { code: 'PT', name: 'Portugal', col: 1, row: 6, speed: 'fast' },
  { code: 'ES', name: 'Spain', col: 2, row: 6, speed: 'fast' },
  { code: 'IT', name: 'Italy', col: 5, row: 6, speed: 'standard' },
  { code: 'SI', name: 'Slovenia', col: 6, row: 6, speed: 'slow' },
  { code: 'BG', name: 'Bulgaria', col: 7, row: 6, speed: 'none' },
  { code: 'GR', name: 'Greece', col: 7, row: 7, speed: 'none' },
];

/**
 * Regions shaded by a value, with a legend (3 of 41): here, how fast the
 * online shop delivers. A tile map, not a drawn one: every country is the
 * same size, so small ones stay readable and the map needs no tiles from the
 * web. The shade is never the only cue: every tile carries its code, the
 * "Not yet" tiles are dashed, and the same data is a list under the map.
 */
export const RegionsLegend: Story = {
  name: '3 · Regions shaded, with a legend',
  render: function Render() {
    const [open, setOpen] = useState(false);
    const listId = useId();
    const speed = (id: Speed) => SPEEDS.find((s) => s.id === id)!;
    return (
      <Block>
        {(id) => (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col gap-8">
              <SectionHead title={<span id={id}>Where we deliver</span>} description="From our kitchen in Lisbon to most of Europe. Further every season." />
              <ul role="list" aria-label="Legend" className="m-0 flex list-none flex-col gap-3 p-0">
                {SPEEDS.map((s) => (
                  <li key={s.id} className="flex items-center gap-3 font-body text-body-m text-[var(--color-text-text)]">
                    <span aria-hidden className={cn('size-6 shrink-0 rounded-[var(--size-border-radius-border-radius-sm)]', s.tile)} />
                    {s.label}
                    <span className="text-[var(--color-text-text-subtle)]">· {REGIONS.filter((r) => r.speed === s.id).length} countries</span>
                  </li>
                ))}
              </ul>
              <Button appearance="outlined" className="self-start" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((o) => !o)}>
                {open ? 'Hide the list' : 'Show as a list'}
              </Button>
            </div>
            <div className="flex flex-col gap-6">
              {/* The picture; its words are the list below (open with the button). */}
              <div role="img" aria-label="Map of Europe shaded by delivery time. The same data is in the list." className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {REGIONS.map((r) => {
                  const s = speed(r.speed);
                  return (
                    <span
                      key={r.code}
                      title={`${r.name}: ${s.label}`}
                      style={{ gridColumn: r.col, gridRow: r.row }}
                      className={cn('flex aspect-square items-center justify-center rounded-[var(--size-border-radius-border-radius-md)] font-body text-body-s font-semibold sm:text-body-m', s.tile, s.text)}
                    >
                      {r.code}
                    </span>
                  );
                })}
              </div>
              <div id={listId} hidden={!open}>
                <dl className="m-0 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {SPEEDS.map((s) => (
                    <div key={s.id} className="flex flex-col gap-1">
                      <dt className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{s.label}</dt>
                      <dd className="m-0 font-body text-body-s text-[var(--color-text-text-subtle)]">
                        {REGIONS.filter((r) => r.speed === s.id)
                          .map((r) => r.name)
                          .join(', ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        )}
      </Block>
    );
  },
  play: async (ctx) => {
    await oneSection(ctx);
    const canvas = within(ctx.canvasElement);
    const toggle = canvas.getByRole('button', { name: 'Show as a list' });
    await userEvent.click(toggle);
    await expect(canvas.getByRole('button', { name: 'Hide the list' })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText(/Portugal, Spain/)).toBeVisible();
  },
};
