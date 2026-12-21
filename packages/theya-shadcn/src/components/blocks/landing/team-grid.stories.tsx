import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ArrowRight } from 'iconoir-react';
import { Button } from '../../ui/button';
import { TeamGrid } from './team-grid';
import { teamGridGuidelines } from './team-grid.guidelines';

const P = 'asset-examples/photos';

const meta: Meta<typeof TeamGrid> = {
  title: 'Patterns: Landing/TeamGrid',
  component: TeamGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', guidelines: teamGridGuidelines },
};
export default meta;
type Story = StoryObj<typeof TeamGrid>;

const MEMBERS = [
  { id: '1', name: 'Mira Petrova', role: 'Founder, chandler', photo: `${P}/portrait-01.webp`, bio: 'Pours every scent first.', href: '#mira' },
  { id: '2', name: 'Ivo Stanev', role: 'Workshops', photo: `${P}/portrait-02.webp`, href: '#ivo' },
  { id: '3', name: 'Lena Koleva', role: 'Packaging and gifts', photo: `${P}/portrait-03.webp`, href: '#lena' },
  { id: '4', name: 'Dan Ilov', role: 'Orders and delivery', photo: `${P}/portrait-06.webp`, href: '#dan' },
];

/** Four people, each with a portrait (a card without a photo reads as a bug: Maria 20.12). Each card is one link. */
export const Default: Story = {
  args: {
    eyebrow: 'The workshop',
    title: 'Who makes the candles',
    description: 'Four of us, one room, small batches.',
    members: MEMBERS,
    action: (
      <Button appearance="outlined" tone="neutral" rightIcon={<ArrowRight />} asChild>
        <a href="#jobs">Join us</a>
      </Button>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await expect(canvas.getByRole('link', { name: 'Mira Petrova' })).toBeInTheDocument();
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  },
};
