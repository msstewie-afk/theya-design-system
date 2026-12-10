import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import { Archive, Building, Globe } from 'iconoir-react';
import { Tree, type TreeNode } from './tree';
import { treeGuidelines } from './tree.guidelines';

const meta: Meta<typeof Tree> = {
  title: 'Data/Tree',
  component: Tree,
  tags: ['autodocs'],
  parameters: { guidelines: treeGuidelines },
  decorators: [(Story) => <div className="w-full max-w-sm">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof Tree>;

const LIBRARY: TreeNode[] = [
  {
    id: 'clients',
    label: 'Clients',
    children: [
      { id: 'rhea-theo', label: 'Rhea & Theo', children: [{ id: 'rhea-theo-ceremony', label: 'Ceremony.jpg' }] },
      { id: 'layla', label: 'Layla Haddad', children: [{ id: 'layla-portraits', label: 'Portraits.jpg' }] },
    ],
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    children: [
      { id: 'moonrise', label: 'L4_moonrise.raw' },
      { id: 'blue-0215', label: 'BLUE_0215.jpg' },
    ],
  },
  { id: 'releases', label: 'Model releases.pdf' },
];

const OPEN = ['clients', 'portfolio'];

export const Default: Story = {
  args: { items: LIBRARY, defaultExpandedIds: OPEN, 'aria-label': 'Photo library' },
};

export const StartsFolded: Story = {
  args: { items: LIBRARY, 'aria-label': 'Photo library' },
};

export const PreselectedItem: Story = {
  args: { items: LIBRARY, defaultExpandedIds: OPEN, defaultSelectedId: 'moonrise', 'aria-label': 'Photo library' },
};

export const LockedItem: Story = {
  args: {
    'aria-label': 'Studios',
    defaultExpandedIds: ['selene'],
    items: [
      {
        id: 'selene',
        label: 'Selene Weddings',
        children: [
          { id: 'golden-hour', label: 'Golden hour' },
          { id: 'blue-hour', label: 'Blue hour', disabled: true },
        ],
      },
      { id: 'l4', label: 'Studio L4', disabled: true, children: [{ id: 'l4-moonrise', label: 'L4_moonrise.raw' }] },
    ],
  },
};

export const OwnIcons: Story = {
  args: {
    'aria-label': 'Resources',
    defaultExpandedIds: ['othrys'],
    items: [
      {
        id: 'othrys',
        label: 'Othrys Lodge',
        icon: <Building />,
        children: [
          { id: 'portal', label: <span className="font-mono">othrys.aether.photo</span>, textValue: 'othrys.aether.photo', icon: <Globe /> },
          { id: 'archive', label: 'Mnemosyne', icon: <Archive /> },
        ],
      },
    ],
  },
};

const STUDIOS: TreeNode[] = [
  {
    id: 'helios',
    label: 'Helios Studio',
    children: [
      { id: 'golden', label: 'Golden hour' },
      { id: 'wide-shining', label: 'Wide-shining' },
    ],
  },
  { id: 'selene', label: 'Selene Weddings', children: [{ id: 'blue', label: 'Blue hour' }] },
];

export const Controlled: Story = {
  render: function Render() {
    const [open, setOpen] = useState<string[]>(['helios']);
    const [picked, setPicked] = useState('golden');
    return (
      <div className="flex flex-col gap-3">
        <Tree items={STUDIOS} expandedIds={open} onExpandedChange={setOpen} selectedId={picked} onSelect={(id) => setPicked(id)} aria-label="Studios" />
        <p className="text-body-m text-[var(--color-text-text-subtler)]">
          Selected: <span className="font-mono text-[var(--color-text-text)]">{picked}</span>
        </p>
      </div>
    );
  },
};

export const Empty: Story = {
  args: { items: [], 'aria-label': 'Photo library' },
};

export const TestInteractions: Story = {
  args: { items: LIBRARY, defaultExpandedIds: OPEN, 'aria-label': 'Photo library' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const file = c.getByRole('treeitem', { name: 'Model releases.pdf' });
    await userEvent.click(file);
    await expect(file).toHaveAttribute('aria-selected', 'true');
    (document.activeElement as HTMLElement | null)?.blur();
  },
};
