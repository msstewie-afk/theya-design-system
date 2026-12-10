import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { RouteTabs } from './route-tabs';
import { TabsContent, TabsList, TabsTrigger } from './tabs';
import { routeTabsGuidelines } from './route-tabs.guidelines';

const meta: Meta<typeof RouteTabs> = {
  title: 'Navigation/RouteTabs',
  component: RouteTabs,
  tags: ['autodocs'],
  parameters: { guidelines: routeTabsGuidelines },
};
export default meta;
type Story = StoryObj<typeof RouteTabs>;

const PANEL = 'rounded-[var(--size-border-radius-border-radius-md)] p-3 font-body text-body-s text-[var(--color-text-text)]';

function GalleryTabs() {
  return (
    <RouteTabs defaultValue="overview" values={['overview', 'picks', 'security']} className="w-full max-w-[400px]">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="picks">Client picks</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className={PANEL}>
        Overview content — switching tabs updates the URL&apos;s ?tab= param.
      </TabsContent>
      <TabsContent value="picks" className={PANEL}>
        Client picks content.
      </TabsContent>
      <TabsContent value="security" className={PANEL}>
        Security content.
      </TabsContent>
    </RouteTabs>
  );
}

/** Switching tabs writes `?tab=`; the first tab keeps the URL clean. */
export const Default: Story = { render: () => <GalleryTabs /> };

/** A tab writes its value into the URL; the default tab removes it again. */
export const TestInteractions: Story = {
  render: () => <GalleryTabs />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('tab', { name: 'Client picks' }));
    await expect(new URL(window.location.href).searchParams.get('tab')).toBe('picks');
    await userEvent.click(canvas.getByRole('tab', { name: 'Overview' }));
    await expect(new URL(window.location.href).searchParams.get('tab')).toBeNull();
  },
};
