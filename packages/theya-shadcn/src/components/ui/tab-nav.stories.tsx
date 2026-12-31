import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { TabNav, TabNavLink } from './tab-nav';
import { tabNavGuidelines } from './tab-nav.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof TabNav> = {
  title: 'Navigation/TabNav',
  component: TabNav,
  tags: ['autodocs'],
  parameters: { guidelines: tabNavGuidelines },
};
export default meta;
type Story = StoryObj<typeof TabNav>;

/** Links to separate pages; the current one is underlined and has aria-current="page". */
export const Default: Story = {
  render: () => (
    <TabNav aria-label="Shop sections" className="w-full max-w-[480px]">
      <TabNavLink href="#candles" current>
        Candles
      </TabNavLink>
      <TabNavLink href="#workshops">Workshops</TabNavLink>
      <TabNavLink href="#gifts">Gift cards</TabNavLink>
      <TabNavLink href="#refill">Refill</TabNavLink>
    </TabNav>
  ),
  play: testOnly(async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Shop sections' });
    const links = within(nav).getAllByRole('link');
    await expect(links[0]).toHaveAttribute('aria-current', 'page');
    await expect(links[1]).not.toHaveAttribute('aria-current');
    await userEvent.tab();
    await expect(links[0]).toHaveFocus();
    await userEvent.tab();
    await expect(links[1]).toHaveFocus();
  }),
};

/** On a phone the row scrolls sideways instead of wrapping. */
export const Overflow: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <TabNav aria-label="Account" className="w-[320px]">
      {['Overview', 'Orders', 'Workshops', 'Gift cards', 'Addresses', 'Settings'].map((label, i) => (
        <TabNavLink key={label} href={`#${i}`} current={i === 1}>
          {label}
        </TabNavLink>
      ))}
    </TabNav>
  ),
};
