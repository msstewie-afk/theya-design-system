import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { HomeSimple, MediaImage, Settings, ShieldCheck, Key, Lifebelt, Plus, Trash, EditPencil, User } from 'iconoir-react';
import { KebabIconHorizontal } from './kebab-icon';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarBrand,
  SidebarCollapse,
  SidebarNav,
  SidebarSection,
  SidebarItem,
  SidebarFooter,
} from './sidebar';
import { TruncatedText } from './truncated-text';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from './dropdown-menu';
import { Avatar, AvatarFallback } from './avatar';
import { sidebarGuidelines } from './sidebar.guidelines';
import { TopbarMenu } from './topbar';

const meta: Meta<typeof Sidebar> = {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  parameters: {
    guidelines: sidebarGuidelines,
    docs: {
      description: {
        component: 'A collapsible rail (224px → 64px). Below md it becomes a slide-over Drawer.',
      },
    },
  },
  argTypes: {
    inverse: {
      control: 'boolean',
      description: 'Dark, inverse-color rail regardless of the page\'s own theme — sets data-theme="dark" locally on the rail (and its mobile slide-over). Default false.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

function DemoLayout({ inverse }: { inverse?: boolean }) {
  const [active, setActive] = useState('galleries');
  return (
    <SidebarProvider>
      <div className="flex h-[560px] border border-solid border-[var(--color-border-border-subtle)] rounded-[var(--size-border-radius-border-radius-2xl)] overflow-hidden" style={{ width: '100%', maxWidth: 760 }}>
        <Sidebar inverse={inverse} className="!h-full">
          <SidebarHeader>
            <SidebarBrand>Aether</SidebarBrand>
            <SidebarCollapse />
          </SidebarHeader>
          <SidebarNav>
            <SidebarSection label="Manage">
              <SidebarItem icon={<HomeSimple />} active={active === 'dashboard'} onClick={() => setActive('dashboard')}>
                Dashboard
              </SidebarItem>
              <SidebarItem icon={<MediaImage />} badge="128" active={active === 'galleries'} onClick={() => setActive('galleries')}>
                Galleries
              </SidebarItem>
              <SidebarItem icon={<ShieldCheck />} badge="3" badgeTone="warning" active={active === 'licenses'} onClick={() => setActive('licenses')}>
                Licenses
              </SidebarItem>
              <SidebarItem
                icon={<Key />}
                badge="!" badgeTone="danger"
                active={active === 'credentials'}
                onClick={() => setActive('credentials')}
                actions={
                  <>
                    <DropdownMenuItem><EditPencil /> Rename</DropdownMenuItem>
                    <DropdownMenuItem tone="danger"><Trash /> Delete</DropdownMenuItem>
                  </>
                }
              >
                Credentials
              </SidebarItem>
            </SidebarSection>
            <SidebarSection
              label="Clients"
              action={
                <button
                  type="button"
                  aria-label="Add client"
                  className="grid size-5 shrink-0 place-content-center rounded-[var(--size-border-radius-border-radius-sm)] text-[var(--color-icon-icon-subtle)] hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] hover:text-[var(--color-icon-icon)] focus-visible:outline-none focus-visible:focus-ring"
                >
                  <Plus width={14} height={14} aria-hidden="true" />
                </button>
              }
            >
              <SidebarItem
                icon={<User />}
                active={active === 'rhea'}
                onClick={() => setActive('rhea')}
                actions={
                  <>
                    <DropdownMenuItem><EditPencil /> Rename</DropdownMenuItem>
                    <DropdownMenuItem tone="danger"><Trash /> Delete</DropdownMenuItem>
                  </>
                }
              >
                Rhea Okafor
              </SidebarItem>
            </SidebarSection>
          </SidebarNav>
          <SidebarFooter>
            <SidebarItem icon={<Settings />}>Settings</SidebarItem>
            <SidebarItem icon={<Lifebelt />}>Support</SidebarItem>
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-1 flex-col items-start gap-4 p-6 font-body text-body-s text-[var(--color-text-text-subtler)]">
          {/* On a phone the rail is a drawer from the end; this is the opener a real
              page's Topbar provides, in the top end corner. */}
          <TopbarMenu className="self-end" />
          <p className="m-0">Main content area.</p>
        </div>
      </div>
    </SidebarProvider>
  );
}

export const Default: Story = {

  render: () => <DemoLayout />,
};

/** `inverse` puts the rail on the dark token set regardless of the page's own theme (`data-theme="dark"` scoped to the rail). */
export const Inverse: Story = {
  render: () => <DemoLayout inverse />,
};

function AccountLayout() {
  return (
    <SidebarProvider>
      <div className="flex h-[420px] border border-solid border-[var(--color-border-border-subtle)] rounded-[var(--size-border-radius-border-radius-lg)] overflow-hidden" style={{ width: '100%', maxWidth: 760 }}>
        <Sidebar className="!h-full">
          <SidebarHeader>
            <SidebarBrand>Aether</SidebarBrand>
            <SidebarCollapse />
          </SidebarHeader>
          <SidebarNav>
            <SidebarSection label="Manage">
              <SidebarItem icon={<HomeSimple />} active>
                Dashboard
              </SidebarItem>
              <SidebarItem icon={<MediaImage />} badge="128">
                Galleries
              </SidebarItem>
            </SidebarSection>
          </SidebarNav>
          <SidebarFooter>
            <SidebarItem icon={<Settings />}>Settings</SidebarItem>
            <SidebarItem icon={<Lifebelt />}>Support</SidebarItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="mt-1 flex w-full items-center gap-2 rounded-[var(--size-border-radius-border-radius-md)] px-3 py-2 text-left outline-none transition-colors duration-standard ease-enter hover:bg-[var(--color-bg-neutral-bg-neutral-subtle)] focus-visible:focus-ring data-[state=open]:bg-[var(--color-bg-neutral-bg-neutral-subtle)]"
                >
                  <Avatar>
                    <AvatarFallback>MS</AvatarFallback>
                  </Avatar>
                  <span className="min-w-0 flex-1">
                    <TruncatedText className="font-body text-body-m font-medium text-[var(--color-text-text)]">Maria Smith</TruncatedText>
                    <TruncatedText className="font-body text-body-xs text-[var(--color-text-text-subtler)]">Design system specialist</TruncatedText>
                  </span>
                  <KebabIconHorizontal className="shrink-0 text-[var(--color-text-text)]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Switch workspace</DropdownMenuItem>
                <DropdownMenuItem>Account settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem tone="danger">Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-1 flex-col items-start gap-4 p-6 font-body text-body-s text-[var(--color-text-text-subtler)]">
          {/* On a phone the rail is a drawer from the end; this is the opener a real
              page's Topbar provides, in the top end corner. */}
          <TopbarMenu className="self-end" />
          <p className="m-0">Main content area.</p>
        </div>
      </div>
    </SidebarProvider>
  );
}

/** A realistic footer: Settings/Support items, then an account row (Avatar + name + role) with a chevron for a workspace switcher. */
export const WithAccount: Story = {
  name: 'With account',
  render: () => <AccountLayout />,
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    // Phone (below md): the rail becomes a drawer, opened from the topbar's menu button.
    const phone = window.matchMedia('(max-width: 767.98px)').matches;
    if (phone) {
      const c = within(canvasElement);
      const menu = c.getByRole('button', { name: 'Open menu' });
      await userEvent.click(menu);
      const drawer = await within(document.body).findByRole('dialog');
      const dashboard = within(drawer).getByRole('button', { name: 'Dashboard' });
      await userEvent.click(dashboard);
      await expect(dashboard).toHaveAttribute('aria-current', 'page');
      await userEvent.keyboard('{Escape}');
      // vaul keeps the drawer mounted through its exit animation (~500ms).
      await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull(), { timeout: 2500 });
      await waitFor(() => expect(menu).toHaveFocus(), { timeout: 2500 });
      return;
    }

    const canvas = within(canvasElement);
    const nav = within(canvas.getByRole('navigation', { name: 'Main' }));
    // onClick-only items are real, focusable buttons with aria-current.
    const galleries = nav.getByRole('button', { name: /Galleries/ });
    await expect(galleries).toHaveAttribute('aria-current', 'page');
    const dashboard = nav.getByRole('button', { name: 'Dashboard' });
    dashboard.focus();
    await userEvent.keyboard('{Enter}');
    await expect(dashboard).toHaveAttribute('aria-current', 'page');
    await expect(galleries).not.toHaveAttribute('aria-current');

    // Collapse <-> expand swaps buttons; focus follows instead of dropping.
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse sidebar' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Expand sidebar' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Collapse sidebar' })).toHaveFocus());
  },
};
