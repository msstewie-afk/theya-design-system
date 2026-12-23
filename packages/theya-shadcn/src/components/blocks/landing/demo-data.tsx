import { Bookmark, Book, Check, Compass, Copy, Flower, Hexagon, Infinite, Leaf, Planet, SunLight, Wind, Folder, Search, WarningTriangle } from 'iconoir-react';
import type { ComponentType, SVGProps } from 'react';
import { cn } from '../../../lib/utils';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Kbd } from '../../ui/kbd';
import { Progress } from '../../ui/progress';
import type { MegaItem } from '../navigation/mega-menu';
import type { FooterColumn } from '../navigation/site-footer';

// Demo content for the landing blocks: a bookmarks manager (Мария's first
// product, pr-01), so the landing stories and the product tell one story.

export const DEMO_FOLDERS = [
  { id: 'reading', name: 'Reading list', count: 128 },
  { id: 'design', name: 'Design systems', count: 64 },
  { id: 'recipes', name: 'Recipes', count: 37 },
  { id: 'trips', name: 'Trips', count: 21 },
] as const;

export type DemoFolderId = (typeof DEMO_FOLDERS)[number]['id'];

const LINKS = [
  { folder: 'reading', title: 'The case for slow software', domain: 'essays.example', tags: ['longread'], letter: 'E', hue: 'blue' },
  { folder: 'reading', title: 'How we read on screens', domain: 'research.example', tags: ['study'], letter: 'R', hue: 'teal' },
  { folder: 'reading', title: 'A year without notifications', domain: 'journal.example', tags: ['habits'], letter: 'J', hue: 'purple' },
  { folder: 'reading', title: 'Notes on attention', domain: 'letters.example', tags: ['longread'], letter: 'L', hue: 'orange' },
  { folder: 'design', title: 'Spacing in design systems', domain: 'designnotes.dev', tags: ['tokens'], letter: 'S', hue: 'blue' },
  { folder: 'design', title: 'Colour contrast, explained', domain: 'a11y-basics.org', tags: ['a11y'], letter: 'C', hue: 'teal' },
  { folder: 'design', title: 'Naming tokens that last', domain: 'designnotes.dev', tags: ['tokens'], letter: 'S', hue: 'blue' },
  { folder: 'design', title: 'Focus rings people can see', domain: 'a11y-basics.org', tags: ['a11y'], letter: 'C', hue: 'teal' },
  { folder: 'recipes', title: 'Slow-roasted tomatoes', domain: 'kitchen.example', tags: ['summer'], letter: 'K', hue: 'orange' },
  { folder: 'recipes', title: 'Banitsa, step by step', domain: 'kitchen.example', tags: ['baking'], letter: 'K', hue: 'orange' },
  { folder: 'recipes', title: 'Cold cucumber soup', domain: 'pantry.example', tags: ['summer'], letter: 'P', hue: 'teal' },
  { folder: 'recipes', title: 'Weeknight lentils', domain: 'pantry.example', tags: ['quick'], letter: 'P', hue: 'teal' },
  { folder: 'trips', title: 'Hiking the Rila lakes', domain: 'trails.example', tags: ['hiking'], letter: 'T', hue: 'purple' },
  { folder: 'trips', title: 'Night trains in Europe', domain: 'rails.example', tags: ['rail'], letter: 'R', hue: 'blue' },
  { folder: 'trips', title: 'Plovdiv in a weekend', domain: 'city.example', tags: ['city'], letter: 'C', hue: 'orange' },
  { folder: 'trips', title: 'Packing light, really', domain: 'trails.example', tags: ['gear'], letter: 'T', hue: 'purple' },
] as const;

/** The demo links, for the live demo. */
export const DEMO_LINKS = LINKS;

const HUE: Record<(typeof LINKS)[number]['hue'], string> = {
  blue: 'bg-[var(--color-blue-blue-100)] text-[var(--color-blue-blue-700)]',
  teal: 'bg-[var(--color-teal-teal-100)] text-[var(--color-teal-teal-700)]',
  orange: 'bg-[var(--color-orange-orange-100)] text-[var(--color-orange-orange-700)]',
  purple: 'bg-[var(--color-purple-purple-100)] text-[var(--color-purple-purple-700)]',
};

/**
 * The hero visual of the landing stories: a slice of the bookmarks app
 * built from Theya components. It is a picture of the product, so it is one
 * image to assistive tech (role="img" + label) and holds no real controls.
 */
export function BookmarksPreview({ className, floating = true, folder = 'reading' }: { className?: string; floating?: boolean; folder?: DemoFolderId }) {
  const current = DEMO_FOLDERS.find((f) => f.id === folder)!;
  return (
    <div
      role="img"
      aria-label={`The Bookmarks app showing the ${current.name} folder: saved links with tags, and a notice that three duplicates were found.`}
      // A picture of the product: no text cursor, no selection, so nothing in it looks half-working.
      className={cn('relative cursor-default select-none', className)}
    >
      {/* One inset for the whole card: the search field, the folder list and the link list all
          start 8px in, and their contents (icons, letter tiles) 16px in. Nested radius: the
          field's 6px plus the 8px band padding ≈ 16px (4xl), so the corners stay concentric. */}
      {/* Concentric with the search field: its radius (lg) plus the toolbar's 8px padding. */}
      <div className="overflow-hidden rounded-[var(--landing-inner-radius,calc(var(--size-border-radius-border-radius-lg)+0.5rem))] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)]">
        <div className="flex items-center gap-3 border-b border-solid border-[var(--color-border-border-subtler)] p-2">
          {/* 36px field: 1px border + 7px around the 20px key on three sides, so the key sits evenly, and
              its end edge lands 16px from the card's — in line with the tag chips in the rows below
              (8px list padding + 8px row padding). The search icon lines up with the row icons the same way. */}
          <div className="flex h-9 flex-1 items-center gap-2 rounded-[var(--size-border-radius-border-radius-lg)] border border-solid border-[var(--color-border-border)] ps-1.75 pe-1.75 text-body-s text-[var(--color-text-text-subtler)]">
            <Search className="size-4 shrink-0" />
            <span className="flex-1 truncate">Search 250 links</span>
            <Kbd>⌘K</Kbd>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
          <ul className="m-0 hidden list-none flex-col gap-0.5 border-e border-solid border-[var(--color-border-border-subtler)] p-2 sm:flex">
            {DEMO_FOLDERS.map((f) => (
              <li
                key={f.name}
                className={cn(
                  'flex items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)] px-2 py-1.5 text-body-s',
                  f.id === folder ? 'bg-[var(--color-bg-primary-bg-primary-subtle)] font-semibold text-[var(--color-text-text-link-on-tonal)]' : 'text-[var(--color-text-text)]',
                )}
              >
                <Folder className="size-4 shrink-0" />
                <span className="flex-1 truncate">{f.name}</span>
                <span className="text-body-xs text-[var(--color-text-text-subtle)]">{f.count}</span>
              </li>
            ))}
          </ul>
          <ul className="col-span-2 m-0 flex list-none flex-col p-2 sm:col-span-1">
            {LINKS.filter((l) => l.folder === folder).map((l) => (
              <li key={l.title} className="flex items-center gap-3 border-b border-solid border-[var(--color-border-border-subtler)] px-2 py-2.5 last:border-b-0">
                <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-[var(--size-border-radius-border-radius-md)] text-body-s font-semibold', HUE[l.hue])}>
                  {l.letter}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-body-s font-semibold text-[var(--color-text-text)]">{l.title}</span>
                  <span className="truncate text-body-xs text-[var(--color-text-text-subtle)]">{l.domain}</span>
                </span>
                <span className="hidden gap-1 md:flex">
                  {l.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {floating && (
        <div className="absolute -bottom-6 end-4 flex items-center gap-3 rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface-overlay)] py-2 ps-3 pe-2 sm:-end-6">
          <WarningTriangle className="size-4 shrink-0 text-[var(--color-icon-icon-warning)]" />
          <span className="text-body-s text-[var(--color-text-text)]">3 duplicates found</span>
          {/* Part of the picture: a span styled as a button, never a real control
              inside role="img" (axe nested-interactive). */}
          {/* No pointer cursor or hover either: it can't be operated, so it mustn't look like it can (2.1.1). */}
          <Button asChild size="sm" appearance="tonal" className="pointer-events-none cursor-default">
            <span>Review</span>
          </Button>
        </div>
      )}
    </div>
  );
}

/**
 * Made-up customer logos for LogoStrip: a mark and a wordmark, set in a few
 * different styles the way real logo rows are. No real brands (Theya rule).
 */
export const DEMO_LOGOS: { name: string; icon: ComponentType<SVGProps<SVGSVGElement>>; style: string }[] = [
  { name: 'Northwind', icon: Wind, style: 'font-heading font-semibold' },
  { name: 'Fieldnote', icon: Book, style: 'font-display-serif font-semibold italic text-[1.25em]' },
  { name: 'Quartz', icon: Hexagon, style: 'font-heading font-bold uppercase tracking-[0.12em] text-[0.85em]' },
  { name: 'Lumen', icon: SunLight, style: 'font-heading font-medium' },
  { name: 'Kestrel', icon: Compass, style: 'font-heading font-bold' },
  { name: 'Orbitly', icon: Planet, style: 'font-heading font-semibold lowercase' },
  { name: 'Greenhouse', icon: Leaf, style: 'font-display-serif font-semibold text-[1.25em]' },
  { name: 'Loop & Co', icon: Infinite, style: 'font-heading font-medium' },
  { name: 'Bloom', icon: Flower, style: 'font-heading font-bold' },
];

/** The first `count` demo logos (all nine by default). */
export function DemoLogos({ count = DEMO_LOGOS.length }: { count?: number }) {
  return (
    <>
      {DEMO_LOGOS.slice(0, count).map(({ name, icon: Icon, style }) => (
        <span key={name} data-slot="demo-logo" className={cn('inline-flex items-center gap-2 whitespace-nowrap text-heading-s', style)}>
          <Icon aria-hidden className="size-7 shrink-0" />
          {name}
        </span>
      ))}
    </>
  );
}

/** The product mark for the landing stories: a link home. */
/** `name`: the word beside the mark (the site pages call the product Daybook, as its blocks do). */
export function DemoProductLogo({ href = '#top', name = 'Bookmarks' }: { href?: string; name?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)] font-heading text-heading-xs font-semibold text-[var(--color-text-text)] no-underline outline-none focus-visible:focus-ring"
    >
      <span className="flex size-8 items-center justify-center rounded-[var(--size-border-radius-border-radius-lg)] bg-[var(--color-bg-primary-bg-primary)] text-[var(--color-text-text-on-primary)]">
        <Bookmark aria-hidden className="size-5" />
      </span>
      {/* Under 360 px the mark stands alone, so logo, actions and the menu button fit a 320 px
          screen (WCAG 1.4.10); the word stays as the link's name. */}
      <span className="max-[359px]:sr-only">{name}</span>
    </a>
  );
}

/** Site navigation of the bookmarks product's landing page (for SiteHeader + MegaMenu). */
export const DEMO_LANDING_MENU: MegaItem[] = [
  {
    id: 'product',
    label: 'Product',
    overview: { label: 'Product tour', href: '#tour' },
    columns: [
      {
        title: 'Features',
        links: [
          { label: 'Import', href: '#import', description: 'From any browser or a bookmarks file' },
          { label: 'Folders and tags', href: '#folders', description: 'Sort by hand, or let rules do it' },
          { label: 'Search', href: '#search', description: 'Titles, notes and the text of every page' },
          { label: 'Duplicates', href: '#duplicates', badge: 'New' },
        ],
      },
      {
        title: 'Works with',
        links: [
          { label: 'Chrome', href: '#chrome' },
          { label: 'Firefox', href: '#firefox' },
          { label: 'Safari', href: '#safari' },
          { label: 'Edge', href: '#edge' },
        ],
      },
    ],
    featured: { title: 'Shared folders for teams', description: 'One reading list for the whole team, with comments on links.', href: '#teams', cta: 'See team plans' },
  },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'changelog', label: 'Changelog', href: '#changelog' },
  { id: 'blog', label: 'Blog', href: '#blog' },
];

// ---------------------------------------------------------------------------
// Feature visuals (FeatureSplit / FeatureShowcase): one slice of the product per
// feature, built from Theya components. Each is a picture: role="img" with a
// label, and no real controls inside.

const card =
  // Standalone 2xl; inside a LandingCard it takes --landing-inner-radius (xl), a step below the card.
  'w-full max-w-[32rem] overflow-hidden rounded-[var(--landing-inner-radius,var(--size-border-radius-border-radius-2xl))] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] p-4';
// first:pt-0 / last:pb-0: the card's own 16px padding is the only space at its top and bottom edges.
const row = 'flex items-center gap-3 border-b border-solid border-[var(--color-border-border-subtler)] py-3 first:pt-0 last:border-b-0 last:pb-0';

function ImportVisual() {
  const browsers = [
    { name: 'Chrome', done: 412, total: 412 },
    { name: 'Firefox', done: 168, total: 230 },
    { name: 'Safari', done: 0, total: 96 },
  ];
  return (
    <div className={card}>
      <p className="m-0 mb-1 font-body text-body-m font-semibold text-[var(--color-text-text)]">Importing bookmarks</p>
      <p className="m-0 mb-2 font-body text-body-s text-[var(--color-text-text-subtle)]">580 of 738 links</p>
      {browsers.map((b) => (
        <div key={b.name} className={row}>
          <span className="w-16 shrink-0 font-body text-body-s text-[var(--color-text-text)]">{b.name}</span>
          <Progress value={(b.done / b.total) * 100} aria-label={`${b.name} import`} className="flex-1" />
          <span className="w-16 shrink-0 text-end font-body text-body-s tabular-nums text-[var(--color-text-text-subtle)]">
            {b.done === b.total ? <Check aria-hidden className="ms-auto size-4 text-[var(--color-icon-icon-success)]" /> : `${b.done}/${b.total}`}
          </span>
        </div>
      ))}
    </div>
  );
}

function FoldersVisual() {
  return (
    <div className={card}>
      {DEMO_FOLDERS.map((f, i) => (
        <div key={f.id} className={row}>
          <Folder aria-hidden className="size-4 shrink-0 text-[var(--color-icon-icon-subtle)]" />
          <span className="min-w-0 flex-1 truncate font-body text-body-m text-[var(--color-text-text)]">{f.name}</span>
          <Badge tone={i === 0 ? 'primary' : 'neutral'}>
            {/* The rule's detail only where there is room: on a phone the folder name comes first. */}
            {i === 0 ? (
              // One span: the badge spaces its children apart, which would read "auto : longreads".
              <span>
                auto<span className="max-sm:hidden">: longreads</span>
              </span>
            ) : (
              ['tokens', 'summer', 'hiking'][i - 1]
            )}
          </Badge>
          <span className="w-8 shrink-0 text-end font-body text-body-s tabular-nums text-[var(--color-text-text-subtle)]">{f.count}</span>
        </div>
      ))}
    </div>
  );
}

function SearchVisual() {
  return (
    <div className={card}>
      <div className="mb-2 flex h-10 items-center gap-2 rounded-[var(--size-border-radius-border-radius-lg)] border border-solid border-[var(--color-border-border)] px-3 font-body text-body-m text-[var(--color-text-text)]">
        <Search aria-hidden className="size-4 shrink-0 text-[var(--color-icon-icon-subtle)]" />
        attention
      </div>
      {[
        { t: 'Notes on attention', d: 'letters.example', q: '…what we give our attention to becomes…' },
        { t: 'A year without notifications', d: 'journal.example', q: '…my attention came back slowly…' },
        { t: 'How we read on screens', d: 'research.example', q: '…attention drops after the first…' },
      ].map((r) => (
        <div key={r.t} className="flex flex-col gap-0.5 border-b border-solid border-[var(--color-border-border-subtler)] py-3 last:border-b-0 last:pb-0">
          <span className="font-body text-body-m font-semibold text-[var(--color-text-text)]">{r.t}</span>
          <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">
            {r.q.split('attention').map((part, i, all) => (
              <span key={i}>
                {part}
                {i < all.length - 1 && <mark className="rounded-[var(--size-border-radius-border-radius-sm)] bg-[var(--color-bg-warning-bg-warning-subtle)] px-0.5 font-medium text-[var(--color-text-text)]">attention</mark>}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function DuplicatesVisual() {
  return (
    <div className={card}>
      <div className="mb-3 flex items-center gap-2 font-body text-body-m font-semibold text-[var(--color-text-text)]">
        <Copy aria-hidden className="size-4 text-[var(--color-icon-icon-warning)]" />3 duplicates found
      </div>
      {[
        ['Notes on attention', 'Reading list', 'keep'],
        ['Notes on attention', 'Design systems', 'merge'],
        ['Cold cucumber soup', 'Recipes', 'keep'],
      ].map(([t, folder, action], i) => (
        <div key={i} className={row}>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-body text-body-m text-[var(--color-text-text)]">{t}</span>
            <span className="font-body text-body-s text-[var(--color-text-text-subtle)]">{folder}</span>
          </span>
          <Badge tone={action === 'keep' ? 'success' : 'warning'}>{action}</Badge>
        </div>
      ))}
    </div>
  );
}

export const DEMO_FEATURES = [
  {
    id: 'import',
    title: 'Bring everything over',
    description: 'Import from Chrome, Firefox, Safari and Edge at once, or from a bookmarks file. Folders come with it.',
    label: 'Import in progress: Chrome done, Firefox 168 of 230 links, Safari waiting.',
    Visual: ImportVisual,
  },
  {
    id: 'folders',
    title: 'Folders that sort themselves',
    description: 'Set a rule once (by site, by tag, by length) and new links land in the right folder.',
    label: 'Four folders with tags; Reading list sorts long reads in automatically.',
    Visual: FoldersVisual,
  },
  {
    id: 'search',
    title: 'Search the words, not just the titles',
    description: 'Every saved page is indexed, so a phrase you half remember finds it.',
    label: 'Searching “attention” finds three pages, with the word highlighted inside each.',
    Visual: SearchVisual,
  },
  {
    id: 'duplicates',
    title: 'No more duplicates',
    description: 'The same link saved twice is spotted and merged, with its tags and notes.',
    label: 'Three duplicates found: two to keep and one to merge.',
    Visual: DuplicatesVisual,
  },
] as const;

export type DemoFeatureId = (typeof DEMO_FEATURES)[number]['id'];

/** A feature's visual as one labelled picture. */
export function DemoFeatureVisual({ id }: { id: DemoFeatureId }) {
  const f = DEMO_FEATURES.find((x) => x.id === id)!;
  return (
    <div role="img" aria-label={f.label} className="flex w-full cursor-default select-none justify-center">
      <f.Visual />
    </div>
  );
}

/**
 * The bookmarks product's team, for team, about and contact schemes. Each
 * person has a 4:5 portrait (team-NN: room above the head, cut below the
 * chest) and a square face crop (team-NN-face) of the same Unsplash photo.
 */
export const DEMO_TEAM = [
  { id: 'nora', name: 'Linh Tran', role: 'Founder, CEO', team: 'Leadership', bio: 'Started Daybook to find one article again.' },
  { id: 'mei', name: 'Mei Tanaka', role: 'Design lead', team: 'Design', bio: 'Draws every screen on paper first.' },
  { id: 'ada', name: 'Ada Brooks', role: 'Head of product', team: 'Product', bio: 'Reads every support ticket.' },
  { id: 'luca', name: 'Luca Ferri', role: 'Engineer, search', team: 'Engineering', bio: 'Made search find half-remembered words.' },
  { id: 'lea', name: 'Lea Haddad', role: 'Engineer, sync', team: 'Engineering', bio: 'Keeps every device in step.' },
  { id: 'sam', name: 'Sam Keller', role: 'Partnerships', team: 'Sales', bio: 'Brings Daybook to schools and libraries.' },
  { id: 'omar', name: 'Omar Aziz', role: 'Support lead', team: 'Support', bio: 'Answers within the hour, most days.' },
  { id: 'theo', name: 'Theo Marsh', role: 'Marketing', team: 'Sales', bio: 'Writes the monthly letter.' },
  { id: 'greta', name: 'Greta Holm', role: 'Finance and people', team: 'Leadership', bio: 'Keeps the lights on and the team paid.' },
  { id: 'ingrid', name: 'Ingrid Berg', role: 'Advisor', team: 'Leadership', bio: 'Moved a city library network online.' },
].map((p, i) => {
  const n = String(i + 1).padStart(2, '0');
  return { ...p, portrait: `asset-examples/photos/team-${n}.webp`, avatar: `asset-examples/photos/team-${n}-face.webp` };
});

/** Footer columns of the bookmarks product's landing page (for SiteFooter). */
export const DEMO_LANDING_FOOTER: FooterColumn[] = [
  { title: 'Product', links: [{ label: 'Import', href: '#import' }, { label: 'Search', href: '#search' }, { label: 'Teams', href: '#teams' }, { label: 'Pricing', href: '#pricing' }] },
  { title: 'Get the app', links: [{ label: 'Chrome', href: '#chrome' }, { label: 'Firefox', href: '#firefox' }, { label: 'Safari', href: '#safari' }, { label: 'Edge', href: '#edge' }] },
  { title: 'Resources', links: [{ label: 'Help centre', href: '#help' }, { label: 'Changelog', href: '#changelog' }, { label: 'Blog', href: '#blog' }] },
  { title: 'Company', links: [{ label: 'About', href: '#about' }, { label: 'Careers', href: '#careers' }, { label: 'Contact', href: '#contact' }] },
];

/** A small saved-link card: decoration for DepthTunnel and other scenes. */
export function DemoMiniLink({ index = 0 }: { index?: number }) {
  const l = LINKS[index % LINKS.length];
  return (
    <div className="flex w-56 items-center gap-3 rounded-[var(--landing-inner-radius,var(--size-border-radius-border-radius-2xl))] border border-solid border-[var(--color-border-border-subtle)] bg-[var(--color-bg-surface-bg-surface)] p-3">
      <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-[var(--size-border-radius-border-radius-lg)] text-body-m font-semibold', HUE[l.hue])}>{l.letter}</span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-body text-body-s font-semibold text-[var(--color-text-text)]">{l.title}</span>
        <span className="truncate font-body text-body-xs text-[var(--color-text-text-subtle)]">{l.domain}</span>
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Demo surfaces for cards in examples (Maria, 3.11): no photos on cards, least of all in
// motion. Cards take a soft tonal fill (lib/tonal-fills); a picture slot takes one of the
// blue silk pictures in /asset-examples/silk (Maria, 7.11); the dark theme swaps in their -dark copies.

/** A theme's own films (Maria's stills, set in slow motion by scripts/lime-films.py), one per silk tone. */
const THEME_FILMS: Record<string, Record<string, string>> = {
  lime: {
    '': 'architectural-folds',
    blue: 'liquid-chrome',
    violet: 'fluted-glass',
    teal: 'digital-mesh',
    orange: 'motion-blur',
    lime: 'parametric-waves',
    slate: 'ribbed-metal',
  },
  // Iris, Maria 23.12.
  iris: {
    '': 'paper-cuts',
    blue: 'optical-glass',
    violet: 'violet-fins',
    teal: 'signal-lines',
    orange: 'light-slit',
    lime: 'prism-shadow',
    slate: 'folded-titanium',
  },
};

/** Whether a theme has its own films (lime, iris). */
export function hasThemeFilms(brand: unknown): boolean {
  return typeof brand === 'string' && brand in THEME_FILMS;
}

/**
 * The demo film for a theme: the silk slow zoom in a tone ('' is the cream
 * original), or in a theme with its own films (lime 21.12, iris 23.12) the
 * film for that slot: the silk suits neither theme's colour nor its mood.
 */
export function demoFilm(brand: unknown, tone = ''): { src: string; poster: string } {
  if (hasThemeFilms(brand)) {
    const films = THEME_FILMS[brand as string];
    const name = films[tone] ?? films[''];
    return { src: `asset-examples/video/${brand}/${name}.mp4`, poster: `asset-examples/video/${brand}/${name}-poster.jpg` };
  }
  const base = `asset-examples/video/silk-slow-zoom${tone ? `-${tone}` : ''}`;
  return { src: `${base}.mp4`, poster: `${base}-poster.jpg` };
}
