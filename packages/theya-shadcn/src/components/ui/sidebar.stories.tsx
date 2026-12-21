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
  SectionNav,
  type SidebarSize,
} from './sidebar';
import { TruncatedText } from './truncated-text';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from './dropdown-menu';
import { Avatar, AvatarFallback } from './avatar';
import { sidebarGuidelines } from './sidebar.guidelines';
import { testOnly } from '../../lib/test-only';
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

function DemoLayout({ inverse, size }: { inverse?: boolean; size?: SidebarSize }) {
  const [active, setActive] = useState('galleries');
  return (
    <SidebarProvider>
      <div className="flex h-[560px] border border-solid border-[var(--color-border-border-subtle)] rounded-[var(--size-border-radius-border-radius-2xl)] overflow-hidden" style={{ width: '100%', maxWidth: 760 }}>
        <Sidebar inverse={inverse} size={size} className="!h-full">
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

/**
 * `size="lg"` for product admin rails: 17px labels, 24px icons, 48px rows and a
 * filled current item (issue #170). Same parts, same collapse; collapsed items
 * are 40px squares.
 */
export const Large: Story = {
  name: 'Large (admin rail)',
  render: () => <DemoLayout size="lg" />,
  play: testOnly(async ({ canvasElement }) => {
    if (window.innerWidth < 768) return; // the rail is a drawer on a phone
    const current = canvasElement.querySelector<HTMLElement>('aside [aria-current=page]')!;
    await expect(Math.round(current.getBoundingClientRect().height)).toBe(48);
    await expect(getComputedStyle(current).fontSize).toBe('17px');
    await expect(Math.round(current.querySelector('svg')!.getBoundingClientRect().width)).toBe(24);
  }),
};

/**
 * `SectionNav`: the same sections and items as an in-page nav — a client page's
 * Overview / Services / Domains… No SidebarProvider, never collapsed, and not
 * tied to the rail's `theya-rail-collapsed` cookie (issue #170). Here it sits
 * inside a collapsed rail's provider and still shows its labels.
 */
export const SectionNavInPage: Story = {
  name: 'SectionNav (in a page)',
  render: () => {
    const [active, setActive] = useState('overview');
    const item = (id: string, label: string, icon: React.ReactNode, badge?: string) => (
      <SidebarItem icon={icon} badge={badge} active={active === id} onClick={() => setActive(id)}>
        {label}
      </SidebarItem>
    );
    return (
      <SidebarProvider defaultCollapsed>
        <div className="flex gap-8">
          <SectionNav aria-label="Client sections" className="w-56">
            <SidebarSection label="Client">
              {item('overview', 'Overview', <HomeSimple />)}
              {item('services', 'Services', <MediaImage />, '4')}
              {item('domains', 'Domains', <ShieldCheck />, '12')}
            </SidebarSection>
            <SidebarSection label="Billing">
              {item('invoices', 'Invoices', <Key />, '2')}
              {item('settings', 'Settings', <Settings />)}
            </SidebarSection>
          </SectionNav>
          <SectionNav aria-label="Client sections, large" size="lg" className="w-64">
            <SidebarSection label="Client">
              {item('overview', 'Overview', <HomeSimple />)}
              {item('services', 'Services', <MediaImage />, '4')}
              {item('domains', 'Domains', <ShieldCheck />, '12')}
            </SidebarSection>
          </SectionNav>
        </div>
      </SidebarProvider>
    );
  },
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole('navigation', { name: 'Client sections' });
    // Labels visible although the surrounding provider is collapsed.
    const domains = within(nav).getByRole('button', { name: /Domains/ });
    await expect(domains.querySelector('.sr-only')).toBeNull();
    await userEvent.click(domains);
    await waitFor(() => expect(domains).toHaveAttribute('aria-current', 'page'));
    await expect(document.cookie.includes('theya-rail-collapsed=1')).toBe(false);
  }),
};
