import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Bell, Lifebelt, HomeSimple, MediaImage, Settings } from 'iconoir-react';
import { Topbar, TopbarMenu, TopbarSearch, TopbarSpacer, TopbarAction } from './topbar';
import { SidebarProvider } from './sidebar';
import { ThemeToggle } from './theme-toggle';
import { Avatar, AvatarFallback } from './avatar';
import { Button } from './button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Plus } from 'iconoir-react';
import { topbarGuidelines } from './topbar.guidelines';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { resetFocus, tabTo } from '../../test/keyboard';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof Topbar> = {
  title: 'Navigation/Topbar',
  component: Topbar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "The app header above the content: page context on the left, a few global actions on the right.",
      },
    },
    guidelines: topbarGuidelines,
  },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'], description: 'Defaults to horizontal.' },
  },
};

export default meta;
type Story = StoryObj<typeof Topbar>;

const SEARCH_ITEMS = [
  { label: 'Dashboard', icon: <HomeSimple /> },
  { label: 'Galleries', icon: <MediaImage /> },
  { label: 'Gallery: Golden hour', icon: <MediaImage /> },
  { label: 'Gallery: Blue hour', icon: <MediaImage /> },
  { label: 'Settings', icon: <Settings /> },
];

// A live, self-contained results dropdown — typing filters in place, no
// dialog. Not built on Command's own building blocks (CommandItem etc.
// require the <Command> provider's context, so they can't be dropped
// standalone into an arbitrary Popover) — a plain listbox instead, the
// same pattern FilterField's own step-one picker uses.
function SearchResults({ query, onSelect }: { query: string; onSelect: (label: string) => void }) {
  const matches = SEARCH_ITEMS.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()));
  if (matches.length === 0) {
    return <p className="px-3 py-6 text-center font-body text-body-s text-[var(--color-text-text-subtler)]">No results.</p>;
  }
  return (
    <div role="listbox" aria-label="Search results" className="max-h-72 overflow-y-auto p-1">
      {matches.map((item) => (
        <div
          key={item.label}
          role="option"
          aria-selected={false}
          // Focusable by the arrow keys (TopbarSearch moves focus here), not by Tab.
          tabIndex={-1}
          onClick={() => onSelect(item.label)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onSelect(item.label);
            }
          }}
          className={
            'flex cursor-pointer select-none items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)] px-3 py-2 ' +
            'font-body text-body-m text-[var(--color-text-text)] outline-none hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] focus-visible:bg-[var(--color-bg-neutral-bg-neutral-subtle)] ' +
            '[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-[var(--color-icon-icon-subtle)]'
          }
        >
          {item.icon}
          <span className="min-w-0 flex-1 truncate">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function DefaultDemo() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <SidebarProvider>
      <Topbar>
        <TopbarSearch value={query} onValueChange={setQuery} open={open} onOpenChange={setOpen}>
          <SearchResults query={query} onSelect={(label) => {
              // The picked suggestion fills the field, then the list closes.
              setQuery(label);
              setOpen(false);
            }} />
        </TopbarSearch>
        <TopbarSpacer />
        <TopbarAction badge aria-label="Notifications">
          <Bell />
        </TopbarAction>
        <TopbarAction aria-label="Help">
          <Lifebelt />
        </TopbarAction>
        <ThemeToggle />
        <button
          type="button"
          aria-label="Open account menu"
          className="ml-1 rounded-full outline-none focus-visible:focus-ring"
        >
          <Avatar>
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>
        </button>
        {/* Last: the menu lives in the top end corner on phones. */}
        <TopbarMenu />
      </Topbar>
    </SidebarProvider>
  );
}

/** The full workspace-layout header. Type in the search field — results drop into a Popover anchored right under it, never leaving the field (no dialog teleport). */
export const Default: Story = {
  render: () => <DefaultDemo />,
};

/** Just the search field on its own, already typed into. */
export const SearchButton: Story = {
  name: 'Search button',
  render: function SearchOnly() {
    const [query, setQuery] = useState('gal');
    const [open, setOpen] = useState(true);
    return (
      <SidebarProvider>
        <Topbar>
          <TopbarSearch placeholder="Search galleries…" value={query} onValueChange={setQuery} open={open} onOpenChange={setOpen}>
            <SearchResults query={query} onSelect={(label) => {
              // The picked suggestion fills the field, then the list closes.
              setQuery(label);
              setOpen(false);
            }} />
          </TopbarSearch>
          <TopbarSpacer />
        </Topbar>
      </SidebarProvider>
    );
  },
  // Keyboard: ArrowDown goes from the field into the results and between
  // them, ArrowUp from the first one back to the field; Enter picks a result
  // and returns focus to the field.
  play: testOnly(async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Search galleries…' });
    resetFocus();
    await tabTo(field);
    const options = await within(document.body).findAllByRole('option');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(options[0]).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(options[1]).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    await expect(field).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(options[0]).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(within(document.body).queryByRole('option')).toBeNull());
    await waitFor(() => expect(field).toHaveFocus());
  }),
};

/** Icon actions at the trailing edge — each needs its own aria-label; badge folds ", unread" into the accessible name. */
export const IconButtons: Story = {
  render: () => (
    <SidebarProvider>
      <Topbar>
        <TopbarSpacer />
        <ThemeToggle />
        <TopbarAction aria-label="Help">
          <Lifebelt />
        </TopbarAction>
        <TopbarAction aria-label="Notifications" badge>
          <Bell />
        </TopbarAction>
      </Topbar>
    </SidebarProvider>
  ),
};

/** A compact left-docked version without breadcrumbs — search is icon-only in this orientation, and an avatar anchors the account action at the top of the rail. */
export const LeftRail: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex bg-[var(--color-bg-surface-bg-surface)]">
        <Topbar orientation="vertical" aria-label="Application toolbar" className="!h-fit">
          <button
            type="button"
            aria-label="Open account menu"
            className="mb-2 rounded-full outline-none focus-visible:focus-ring"
          >
            <Avatar>
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
          </button>
          <TopbarSearch placeholder="Search delivery log…" />
          <TopbarAction aria-label="Notifications" badge>
            <Bell />
          </TopbarAction>
          <TopbarAction aria-label="Help">
            <Lifebelt />
          </TopbarAction>
          <ThemeToggle />
          <TopbarSpacer />
        </Topbar>
        <main className="flex-1 p-6">
          <h1 className="font-body text-body-l font-semibold text-[var(--color-text-text)]">Delivery log</h1>
        </main>
      </div>
    </SidebarProvider>
  ),
};

/** A select plus a button pair on the trailing edge — a secondary/outlined action and a primary one, the "New file"-style pattern of a workspace topbar. */
export const WithButtons: Story = {
  name: 'With buttons',
  render: () => (
    <SidebarProvider>
      <Topbar>
        <TopbarSpacer />
        {/* A visible "Sort by" before the select (WCAG 3.3.2; Мария, 2026-11-29). Hidden with it on phones. */}
        <div className="flex items-center gap-2 max-sm:hidden">
          <label htmlFor="topbar-sort" className="font-body text-body-m text-[var(--color-text-text-subtle)]">Sort by</label>
          <Select defaultValue="modified" heightSize="sm">
            <SelectTrigger id="topbar-sort" className="w-40 text-body-m">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modified" className="text-body-m">Last modified</SelectItem>
              <SelectItem value="created" className="text-body-m">Date created</SelectItem>
              <SelectItem value="name" className="text-body-m">Name</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {/* On a phone only the main action stays; sort and Import move to a menu in a real app. */}
        <Button appearance="outlined" tone="secondary" size="md" className="max-sm:hidden">
          Import
        </Button>
        <Button appearance="filled" tone="primary" size="md" leftIcon={<Plus />}>
          New file
        </Button>
      </Topbar>
    </SidebarProvider>
  ),
};

/** Mobile layout (≤ md): the rail toggle appears as a 44px touch target and the search shrinks narrower. Shown in a 360px container. */
export const PhoneWidth: Story = {
  parameters: { viewport: { defaultViewport: 'android360' } },
  render: () => (
    <SidebarProvider>
      <div className="w-full max-w-[360px]">
        <Topbar>
          <TopbarSearch />
          <TopbarSpacer />
          <TopbarAction aria-label="Notifications" badge>
            <Bell />
          </TopbarAction>
          {/* Last: the menu lives in the top end corner on phones. */}
          <TopbarMenu />
        </Topbar>
      </div>
    </SidebarProvider>
  ),
};
