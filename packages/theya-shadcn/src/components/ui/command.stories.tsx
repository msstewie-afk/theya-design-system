import { useState, useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

// Spy for the "Disabled item" story's play function.
const onSelectAction = fn();
import { Globe, Settings, HomeSimple, Wrench, ArrowUpRight, RefreshDouble, EyeClosed, Trash, MediaImageList } from 'iconoir-react';
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
  CommandFooter,
  CommandLoading,
} from './command';
import type { CommandItemProps } from './command';
import { Button } from './button';
import { commandGuidelines } from './command.guidelines';
import { testOnly } from '../../lib/test-only';

// Docs-only args type: Command's own props plus the CommandItem props
// we want documented in this single table — they live on a different
// sub-component and Meta<typeof Command> alone can't see them.
type CommandStoryArgs = React.ComponentProps<typeof Command> & Pick<CommandItemProps, 'icon' | 'toneIcon' | 'description' | 'breadcrumb'>;

// Notes moved from the Docs description (the page now shows a reader-facing
// summary):
//   Not built on Base UI Autocomplete or cmdk — a self-contained inline list
//   with our own filtering and keyboard nav (↑/↓/↵/Esc).
const meta: Meta<CommandStoryArgs> = {
  title: 'Search & Filter/Command',
  tags: ['autodocs'],
  parameters: {
    guidelines: commandGuidelines,
    docs: {
      description: {
        component: "A ⌘K palette to jump to any page or run any action by typing, or a searchable list of actions inside a popover.",
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'On Command. Accessible name fallback for the input.', table: { category: 'Content' } },
    shouldFilter: { control: 'boolean', description: 'On Command. Set false to render every item unfiltered — the query only drives the input.', table: { category: 'Behavior' } },
    loading: { control: 'boolean', description: 'On Command. Shows CommandLoading and suppresses CommandEmpty.', table: { category: 'State' } },
    icon: { control: false, description: 'On CommandItem. Leading 16px icon — mutually exclusive with toneIcon (same slot).', table: { category: 'Content' } },
    toneIcon: { control: false, description: 'On CommandItem. Tone-tinted glyph before the label instead of icon.', table: { category: 'Content' } },
    breadcrumb: { control: false, description: 'On CommandItem. Path/context line ABOVE the label.', table: { category: 'Content' } },
    description: { control: false, description: 'On CommandItem. Second line under the label.', table: { category: 'Content' } },
  },
};

export default meta;
type Story = StoryObj<CommandStoryArgs>;

/** An inline list with grouped items and a shortcut: typing filters, the arrow keys move the highlight, and Escape clears the query. */
export const Inline: Story = {
  render: () => (
    <div className="w-full max-w-[380px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu">
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem value="dashboard">
              <HomeSimple /> Dashboard
            </CommandItem>
            <CommandItem value="galleries">
              <MediaImageList /> Galleries
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem value="settings">
              <Settings /> General settings
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
            <CommandItem value="tools">
              <Wrench /> Tools
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </Command>
    </div>
  ),
  // Keyboard model: the first option starts highlighted and is exposed via
  // aria-activedescendant; arrows move it; typing filters; Escape clears.
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Command menu' });
    const highlighted = () => canvas.getByRole('option', { selected: true });

    await userEvent.click(input);
    await waitFor(() => expect(highlighted()).toHaveTextContent('Dashboard'));
    await expect(input).toHaveAttribute('aria-activedescendant', highlighted().id);

    await userEvent.keyboard('{ArrowDown}');
    await expect(highlighted()).toHaveTextContent('Galleries');
    await expect(input).toHaveAttribute('aria-activedescendant', highlighted().id);

    await userEvent.type(input, 'tool');
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(1));
    await expect(highlighted()).toHaveTextContent('Tools');

    // No matches: the empty text is announced through the menu's status region (WCAG 4.1.3).
    await userEvent.type(input, 'zzz');
    await waitFor(() => expect(canvas.getAllByRole('status').some((s) => s.textContent === 'No results found.')).toBe(true));

    await userEvent.keyboard('{Escape}');
    await expect(input).toHaveValue('');
    await expect(canvas.getAllByRole('option')).toHaveLength(4);
  }),
};

/** `icon`/`toneIcon` (leading glyph) and `description` (second line) — for results that need more than a bare label, like search hits or entities. */
export const WithDescriptions: Story = {
  name: 'With icons and descriptions',
  render: () => (
    <div className="w-full max-w-[420px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu">
        <CommandInput placeholder="Search galleries, pages and actions…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Galleries">
            <CommandItem value="golden-hour" toneIcon={{ tone: 'primary' }} description="Helios Studio · 248 photos">
              Golden hour
            </CommandItem>
            <CommandItem value="blue-hour" toneIcon={{ tone: 'success' }} description="Exported 2 minutes ago">
              Blue hour
            </CommandItem>
            <CommandItem value="moonrise-over-othrys" toneIcon={{ tone: 'warning' }} description="Print license expires in 3 days">
              Moonrise over Othrys
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </Command>
    </div>
  ),
};

/** `breadcrumb` renders a path/context line above the label — e.g. jumping straight to a nested settings page from search. */
export const WithBreadcrumb: Story = {
  name: 'With breadcrumb',
  render: () => (
    <div className="w-full max-w-[420px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu">
        <CommandInput placeholder="Search settings…" value="watermark" readOnly />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Results">
            <CommandItem value="watermark" breadcrumb="Settings">
              Watermark
            </CommandItem>
            <CommandItem value="watermark-previews" breadcrumb="Settings > Watermark" description="Applies to every gallery shared in a client portal">
              Add watermark to client previews
            </CommandItem>
            <CommandItem value="watermark-opacity" breadcrumb="Settings > Watermark">
              Watermark opacity
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </Command>
    </div>
  ),
};

/** Entity results — searchable client portal list with font-mono identifiers and a trailing "open" affordance. */
export const GalleriesAndClients: Story = {
  name: 'Galleries and clients',
  render: () => (
    <div className="w-full max-w-[380px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu">
        <CommandInput placeholder="Search client portals…" />
        <CommandList>
          <CommandEmpty>No portals match.</CommandEmpty>
          <CommandGroup heading="Client portals">
            <CommandItem value="selene-weddings.aether.photo" icon={<Globe />} keywords={['selene', 'weddings']}>
              <span className="font-mono">selene-weddings.aether.photo</span>
              <ArrowUpRight className="ml-auto" />
            </CommandItem>
            <CommandItem value="helios.aether.photo" icon={<Globe />} keywords={['helios', 'commercial']}>
              <span className="font-mono">helios.aether.photo</span>
              <ArrowUpRight className="ml-auto" />
            </CommandItem>
            <CommandItem value="eos-portraits.aether.photo" icon={<Globe />} keywords={['eos', 'portraits']}>
              <span className="font-mono">eos-portraits.aether.photo</span>
              <ArrowUpRight className="ml-auto" />
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </Command>
    </div>
  ),
};

/** Disabled items are skipped by filtering/keyboard nav and render dimmed (never color-alone). Here "Delete gallery" is unavailable until the published gallery is unpublished. */
export const UnavailableCommand: Story = {
  name: 'Unavailable command',
  render: () => (
    <div className="w-full max-w-[380px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu">
        <CommandInput placeholder="Run a command…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem value="reissue" onSelect={onSelectAction}>
              <RefreshDouble /> Reissue license
            </CommandItem>
            <CommandItem value="unpublish" onSelect={onSelectAction}>
              <EyeClosed /> Unpublish gallery
            </CommandItem>
            <CommandItem value="delete" disabled onSelect={onSelectAction}>
              <Trash /> Delete gallery
              <CommandShortcut>unpublish first</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </Command>
    </div>
  ),
  // The disabled row never takes the highlight, so Enter can't land on it.
  play: testOnly(async ({ canvasElement }) => {
    onSelectAction.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Command menu' });
    const highlighted = () => canvas.getByRole('option', { selected: true });
    await expect(canvas.getByRole('option', { name: /Delete gallery/ })).toHaveAttribute('aria-disabled', 'true');

    await userEvent.click(input);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    await expect(highlighted()).toHaveTextContent('Unpublish gallery');

    await userEvent.keyboard('{Enter}');
    await expect(onSelectAction).toHaveBeenCalledTimes(1);
    await expect(onSelectAction).toHaveBeenLastCalledWith('unpublish');

    await userEvent.type(input, 'delete');
    await expect(canvas.queryByRole('option', { selected: true })).toBeNull();
    await userEvent.keyboard('{Enter}');
    await expect(onSelectAction).toHaveBeenCalledTimes(1);
  }),
};

/** The empty state — a query pre-seeded to match nothing, so CommandEmpty shows without interaction. */
export const Empty: Story = {
  render: () => (
    <div className="w-full max-w-[380px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu">
        <CommandInput placeholder="Search…" value="no-such-command" readOnly />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem value="dashboard">
              <HomeSimple /> Dashboard
            </CommandItem>
            <CommandItem value="galleries">
              <MediaImageList /> Galleries
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </Command>
    </div>
  ),
};

/** Pass `<Command loading>` while fetching and place a `<CommandLoading>` as a sibling of `<CommandList>` (a listbox may not own a status region). It shows a spinner + "Loading…" and suppresses CommandEmpty. This story stays loading so the row is visible. */
export const Loading: Story = {
  render: () => (
    <div className="w-full max-w-[380px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu" loading>
        <CommandInput placeholder="Search galleries…" />
        <CommandLoading />
        <CommandList>
          <CommandEmpty>No galleries match.</CommandEmpty>
        </CommandList>
      </Command>
    </div>
  ),
};

function AsyncFetchDemo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="w-full max-w-[380px] overflow-hidden rounded-[var(--size-border-radius-border-radius-xl)] border border-solid border-[var(--color-border-border)] shadow-elevation-sm">
      <Command label="Command menu" loading={loading}>
        <CommandInput placeholder="Search galleries…" />
        <CommandLoading />
        <CommandList>
          <CommandEmpty>No galleries match.</CommandEmpty>
          <CommandGroup heading="Galleries">
            <CommandItem value="golden-hour">
              Golden hour
            </CommandItem>
            <CommandItem value="first-light">
              First light
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

/** A realistic async fetch: `loading` starts true and flips false after ~1.6s, so the palette shows the loading row first and then the results. */
export const RemoteSearch: Story = {
  name: 'Remote search',
  render: () => <AsyncFetchDemo />,
};

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button appearance="outlined" tone="secondary" onClick={() => setOpen(true)}>
        Open command palette (⌘K)
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem value="dashboard" onSelect={() => setOpen(false)}>
              <HomeSimple /> Dashboard
            </CommandItem>
            <CommandItem value="galleries" onSelect={() => setOpen(false)}>
              <MediaImageList /> Galleries
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter />
      </CommandDialog>
    </>
  );
}

/** `CommandDialog`: the same list in a modal, opened from a button here — the usual shape for an app-wide ⌘K palette. */
export const AsDialog: Story = {
  name: 'As dialog',
  render: () => <DialogDemo />,
};

/** Render-open by default so the modal palette is visible without interaction. Excluded from the combined autodocs page — an always-open Dialog focus-traps and aria-hides siblings, making the rest of the Docs page unreachable. Canvas-only. */
export const PaletteDialog: Story = {
  name: 'Palette dialog',
  // Always open (no onOpenChange): Escape can't close it here. The
  // keyboard model is checked on "As dialog".
  parameters: { docs: { disable: true }, a11y: { states: { skip: ['keyboard'], reason: 'Static open state; Escape is tested on As dialog.' }, auto: { skip: ['2.1.2'], reason: 'Static open state: nothing can close it; the trap and Escape are checked on As dialog.' } } },
  render: () => (
    <CommandDialog open>
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="dashboard">
            <HomeSimple /> Dashboard
          </CommandItem>
          <CommandItem value="galleries">
            <MediaImageList /> Galleries
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick actions">
          <CommandItem value="new-gallery">
            Create gallery
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter />
    </CommandDialog>
  ),
};
