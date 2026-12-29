import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { BadgeIndicator } from '../../ui/badge-indicator';
import { Button } from '../../ui/button';
import { Chip } from '../../ui/chip';
import { StatusDot } from '../../ui/status-dot';
import { SectionPanel } from './section-panel';
import { sectionPanelGuidelines } from './section-panel.guidelines';

const meta: Meta<typeof SectionPanel> = {
  title: 'Patterns: Landing/SectionPanel',
  component: SectionPanel,
  tags: ['autodocs'],
  parameters: {
    guidelines: sectionPanelGuidelines,
    layout: 'fullscreen',
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'subtle', 'inverse', 'primary'] },
  },
};
export default meta;
type Story = StoryObj<typeof SectionPanel>;

function Content({ title, body }: { title: string; body: string }) {
  return (
    <div className="container-display-narrow flex flex-col items-start gap-4">
      <h2 className="m-0 font-landing text-heading-2xl text-[var(--color-text-text)]">{title}</h2>
      <p className="m-0 text-body-l text-[var(--color-text-text-subtle)]">{body}</p>
    </div>
  );
}

/** One panel; switch `tone` in the controls. */
export const Playground: Story = {
  args: { tone: 'subtle' },
  render: (args) => (
    <SectionPanel {...args} aria-labelledby="panel-title">
      <div className="container-display-narrow flex flex-col items-start gap-4">
        <h2 id="panel-title" className="m-0 font-landing text-heading-2xl text-[var(--color-text-text)]">
          Built for big collections
        </h2>
        <p className="m-0 text-body-l text-[var(--color-text-text-subtle)]">Drag links between folders, or let rules sort them.</p>
        <Button size="2xl">Get started</Button>
      </div>
    </SectionPanel>
  ),
};

/** Sheets laid over each other: page → dark band → brand → page again. */
export const Stacked: Story = {
  render: () => (
    <div className="bg-[var(--color-bg-surface-bg-surface)]">
      <section data-scale="display" className="section-display">
        <Content title="Every link, one place" body="Import from any browser and keep going where you left off." />
      </section>
      <SectionPanel tone="inverse" overlap aria-label="Why people switch">
        <Content title="Search that reads the page" body="Titles, notes and the text of every saved page, as you type." />
      </SectionPanel>
      <SectionPanel tone="primary" overlap aria-label="Get started">
        <div className="container-display-narrow flex flex-col items-start gap-6">
          <h2 className="m-0 font-landing text-heading-2xl">Start with your browser’s bookmarks</h2>
          <Button size="2xl">Import bookmarks</Button>
        </div>
      </SectionPanel>
      <SectionPanel overlap aria-label="Questions">
        <Content title="Good questions" body="Answers about import, sync and privacy." />
      </SectionPanel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dark = canvas.getByRole('region', { name: 'Why people switch' });
    await expect(dark).toHaveAttribute('data-theme', 'dark');
    await expect(canvas.getByRole('region', { name: 'Get started' })).toHaveAttribute('data-surface', 'primary');
  },
};

/** WCAG contrast of an element's text against its own fill (both opaque). */
function ownContrast(el: Element): number {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const luminance = (color: string) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  };
  const { color, backgroundColor } = getComputedStyle(el);
  const [a, b] = [luminance(color), luminance(backgroundColor)].sort((x, y) => y - x);
  return (a! + 0.05) / (b! + 0.05);
}

function ToneRow({ label }: { label: string }) {
  return (
    <div role="group" aria-label={label} className="container-display flex flex-wrap items-center gap-4">
      <Button appearance="tonal">See the plans</Button>
      <Button tone="warning">Renew now</Button>
      <Chip tone="warning">Ends Friday</Chip>
      <Chip tone="warning" appearance="filled">
        2 seats left
      </Chip>
      <BadgeIndicator tone="warning" value="3" />
      <span className="inline-flex items-center gap-2 text-body-m text-[var(--color-text-text)]">
        <StatusDot tone="success" /> Online
      </span>
    </div>
  );
}

/** `contentTheme="light"` on a dark page: components inside follow the panel, not the page. A dark panel nested in it is dark again. */
export const LightPanelInDarkPage: Story = {
  render: () => (
    <div data-theme="dark" className="flex flex-col gap-6 bg-[var(--color-bg-surface-bg-surface)] py-6">
      <ToneRow label="Dark page" />
      <SectionPanel contentTheme="light" shape="bleed" padding="none" className="flex flex-col gap-6 bg-[var(--color-bg-surface-bg-surface)] py-6" aria-label="Light panel">
        <ToneRow label="Light panel" />
        <SectionPanel contentTheme="dark" shape="bleed" padding="none" className="bg-[var(--color-bg-surface-bg-surface)] py-6" aria-label="Dark panel">
          <ToneRow label="Dark panel inside" />
        </SectionPanel>
      </SectionPanel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const color = (group: string, name: string) => getComputedStyle(within(canvas.getByRole('group', { name: group })).getByRole('button', { name })).color;
    const light = within(canvas.getByRole('group', { name: 'Light panel' }));
    for (const name of ['See the plans', 'Renew now']) {
      await expect(ownContrast(light.getByRole('button', { name }))).toBeGreaterThanOrEqual(4.5);
      await expect(color('Light panel', name)).not.toBe(color('Dark page', name));
      await expect(color('Dark panel inside', name)).toBe(color('Dark page', name));
    }
  },
};
