import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { type ReactNode } from 'react';
import { Button } from '../../ui/button';
import { MegaMenu } from '../navigation/mega-menu';
import { DEMO_LANDING_MENU, DemoProductLogo } from './demo-data';
import { SiteHeader } from './site-header';

/**
 * Navigation blocks: the familiar schemes from Awwwards Elements 2026
 * (navigation 29, menu 25), 17.12. Catalogue: project doc
 * claude/landing-block-schemes.md. All three are MegaMenu (one set of
 * items) inside different bars: a full header, a floating pill, a phone
 * sheet. Product and links are invented.
 */
const meta: Meta = {
  title: 'Patterns: Landing/Blocks/Navigation',
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
};
export default meta;
type Story = StoryObj;

const noSideScroll = async () => {
  // No sideways scroll at any width (WCAG 1.4.10).
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
};

/** A bit of page under the bar, so the bar is seen where it lives. */
function Page({ children, ground = 'surface' }: { children: ReactNode; ground?: 'surface' | 'photo' }) {
  return (
    <div className="relative min-h-[40rem] bg-[var(--color-bg-surface-bg-surface)]">
      {ground === 'photo' && <img src="asset-examples/photos/plates-seafood-dark.webp" alt="" className="absolute inset-0 size-full object-cover" />}
      {children}
      <main id="main" tabIndex={-1} className="relative container-display py-24 outline-none">
        <h1 className={ground === 'photo' ? 'sr-only' : 'm-0 max-w-[40rem] font-heading text-heading-xl text-[var(--color-text-text)] sm:text-heading-2xl heading-long'}>Everything you saved, one search away</h1>
      </main>
    </div>
  );
}

/* 1 · Mega menu panel with columns and a promo card ------------------------------------ */

/**
 * The full header (4 of 29): links in a bar, one of them opens a wide
 * panel with columns and a promo card. SiteHeader + MegaMenu; a drawer on
 * a phone.
 */
export const MegaMenuPanel: Story = {
  name: '1 · Mega menu with a promo card',
  // Radix NavigationMenu's focus guard: a known false positive, as in MegaMenu's own stories.
  parameters: { a11y: { config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] } } },
  render: () => (
    <Page>
      <SiteHeader
        skipToId="main"
        logo={<DemoProductLogo />}
        nav={<MegaMenu items={DEMO_LANDING_MENU} layout="bar" />}
        mobileNav={<MegaMenu items={DEMO_LANDING_MENU} layout="drawer" drawerTrigger="icon" />}
        actions={
          <>
            <Button appearance="ghost" tone="neutral" className="max-sm:hidden">
              Log in
            </Button>
            <Button className="max-[359px]:hidden">Get started</Button>
          </>
        }
      />
    </Page>
  ),
  play: async ({ canvasElement }) => {
    await noSideScroll();
    const c = within(canvasElement);
    const trigger = c.queryByRole('button', { name: 'Product' });
    // On a phone the bar folds into the drawer; the panel is a desktop view.
    if (trigger && getComputedStyle(trigger).display !== 'none' && trigger.offsetParent) {
      await userEvent.click(trigger);
      await expect(await c.findByText('Shared folders for teams')).toBeVisible();
    }
  },
};

/* 2 · Floating pill navigation ------------------------------------------------------------ */

/**
 * The bar as a floating pill (2 of 29): the page runs under it to the top
 * edge, the pill keeps the links and one button. On a phone it is the logo
 * and the menu button.
 */
export const FloatingPill: Story = {
  name: '2 · Floating pill',
  parameters: { a11y: { config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] } } },
  render: () => (
    <Page ground="photo">
      <header className="sticky top-0 z-20 flex justify-center px-[var(--display-gutter)] pt-4">
        <div data-surface="card" className="flex w-full max-w-[56rem] items-center justify-between gap-2 rounded-[var(--size-border-radius-border-radius-max)] sm:gap-4 border border-solid border-[var(--color-border-border-subtle)] bg-[color-mix(in_oklab,var(--color-bg-surface-bg-surface)_88%,transparent)] py-2 ps-4 pe-2 shadow-[var(--shadow-elevation-lg)] backdrop-blur-md">
          <DemoProductLogo />
          <MegaMenu items={DEMO_LANDING_MENU} layout="bar" className="max-md:hidden" />
          <div className="flex items-center gap-2">
            <Button className="rounded-[var(--size-border-radius-border-radius-max)] max-[359px]:hidden">Get started</Button>
            <div className="md:hidden">
              <MegaMenu items={DEMO_LANDING_MENU} layout="drawer" drawerTrigger="icon" />
            </div>
          </div>
        </div>
      </header>
    </Page>
  ),
  play: async ({ canvasElement }) => {
    await noSideScroll();
    const c = within(canvasElement);
    await expect(c.getByRole('banner')).toBeInTheDocument();
  },
};

/* 3 · Mobile menu sheet ----------------------------------------------------------------- */

/**
 * The menu on a phone (5 of 29): one button opens a sheet with every link,
 * the groups as headings and the main action at the end. MegaMenu
 * layout="drawer"; shown at every width here.
 */
export const MobileSheet: Story = {
  name: '3 · Mobile menu sheet',
  render: () => (
    <Page>
      <SiteHeader
        skipToId="main"
        logo={<DemoProductLogo />}
        mobileNav={<MegaMenu items={DEMO_LANDING_MENU} layout="drawer" drawerTrigger="label" />}
        nav={<MegaMenu items={DEMO_LANDING_MENU} layout="drawer" drawerTrigger="label" />}
      />
    </Page>
  ),
  play: async ({ canvasElement }) => {
    await noSideScroll();
    const c = within(canvasElement);
    const menu = c.getAllByRole('button', { name: /menu/i }).find((b) => b.offsetParent)!;
    await userEvent.click(menu);
    const sheet = await within(document.body).findByRole('dialog');
    await expect(within(sheet).getByRole('link', { name: /Pricing/ })).toBeVisible();
  },
};
