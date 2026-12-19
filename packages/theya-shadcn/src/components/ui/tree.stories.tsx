import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import { resetFocus, tabTo } from '../../test/keyboard';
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

/**
 * Keyboard walk (2.1.1, 2.1.2, 2.4.3): Tab enters once (roving tabindex), arrows move, ArrowRight opens then steps in,
 * ArrowLeft closes / steps out, Home and End, Enter selects, Tab leaves in one step.
 */
export const TestKeyboard: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Tree {...args} />
      <button type="button">After the tree</button>
    </div>
  ),
  args: { items: LIBRARY, 'aria-label': 'Photo library' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const item = (name: string) => c.getByRole('treeitem', { name });
    const items = c.getAllByRole('treeitem');
    // one tab stop
    await expect(items.filter((i) => i.tabIndex === 0)).toHaveLength(1);

    resetFocus();
    await tabTo(items.find((i) => i.tabIndex === 0)!);
    const firstFolder = document.activeElement as HTMLElement;
    await userEvent.keyboard('{ArrowDown}');
    await expect(firstFolder).not.toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    await expect(firstFolder).toHaveFocus();

    // ArrowRight opens a closed folder, a second press steps into its first child
    await expect(firstFolder).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowRight}');
    await expect(firstFolder).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await expect(firstFolder).not.toHaveFocus();
    // ArrowLeft goes back to the parent, a second press closes it
    await userEvent.keyboard('{ArrowLeft}');
    await expect(firstFolder).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(firstFolder).toHaveAttribute('aria-expanded', 'false');

    // Home / End, Enter selects
    await userEvent.keyboard('{End}');
    const last = item('Model releases.pdf');
    await expect(last).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(last).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}');
    await expect(firstFolder).toHaveFocus();

    // Tab leaves the tree in one step (2.1.2)
    await userEvent.tab();
    await expect(c.getByRole('button', { name: 'After the tree' })).toHaveFocus();
  },
};
