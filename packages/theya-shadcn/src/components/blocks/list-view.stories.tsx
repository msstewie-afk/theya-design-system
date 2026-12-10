import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { Mail, Trash } from 'iconoir-react';
import { ListView } from './list-view';
import { listViewGuidelines } from './list-view.guidelines';

interface User {
  id: string;
  name: string;
}

const meta: Meta<typeof ListView> = {
  title: 'Patterns: App/ListView',
  component: ListView,
  tags: ['autodocs'],
  parameters: { guidelines: listViewGuidelines, layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="px-4 py-6 md:px-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof ListView>;

/** The seeded list of a team's users: search by name and a Status facet. */
export const Default: Story = {};

/** Selection with bulk actions, and a row menu whose Remove asks first and can be undone. */
export const WithBulkAndRowActions: Story = {
  args: {
    bulkActions: [
      { label: 'Email', icon: <Mail />, onSelect: () => {} },
      { label: 'Remove', icon: <Trash />, onSelect: () => {} },
    ],
    rowActions: [
      { label: 'View profile', onSelect: () => {} },
      {
        label: 'Remove',
        tone: 'danger',
        separatorBefore: true,
        confirm: {
          title: (row) => `Remove ${(row as User).name}?`,
          onConfirm: () => {},
          undo: { title: (row) => `${(row as User).name} removed` },
        },
      },
    ],
  },
};

/** While the data loads: skeleton rows, no count. */
export const Loading: Story = { args: { loading: true } };

/** Typing filters the rows as you go; Enter keeps the query. */
export const TestInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('combobox', { name: 'Search users…' });
    await userEvent.type(search, 'elio');
    await expect(canvas.getByText('Elio Sanz')).toBeInTheDocument();
    await expect(canvas.queryByText('Thea Marlow')).not.toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await expect(search).toHaveValue('elio');
  },
};
