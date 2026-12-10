import type { Meta, StoryObj } from '@storybook/react';
import { useRef } from 'react';
import { KeyCommand } from 'iconoir-react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Button } from './button';
import { KeyboardShortcuts, type ShortcutGroup } from './keyboard-shortcuts';
import { keyboardShortcutsGuidelines } from './keyboard-shortcuts.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof KeyboardShortcuts> = {
  title: 'Overlays/KeyboardShortcuts',
  component: KeyboardShortcuts,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    guidelines: keyboardShortcutsGuidelines,
    docs: {
      description: {
        component: 'A help dialog that lists an app’s keyboard shortcuts in groups, opened from a menu or with “?”.',
      },
    },
  },
  argTypes: {
    groups: { control: false, description: 'Grouped shortcut lists shown in the dialog.' },
    trigger: { control: false, description: 'Element that opens the dialog when clicked.' },
    hotkey: { control: 'text', description: 'Key combo that opens the dialog from anywhere, e.g. "?" or "Mod+/".' },
  },
};
export default meta;
type Story = StoryObj<typeof KeyboardShortcuts>;

const GROUPS: ShortcutGroup[] = [
  {
    heading: 'General',
    shortcuts: [
      { description: 'Open command palette', keys: ['Mod', 'K'] },
      { description: 'Show keyboard shortcuts', keys: ['?'] },
      { description: 'Toggle the sidebar', keys: ['Mod', '/'] },
    ],
  },
  {
    heading: 'Navigation',
    shortcuts: [
      { description: 'Go to dashboard', keys: ['g', 'then', 'd'] },
      { description: 'Go to galleries', keys: ['g', 'then', 'g'] },
      { description: 'Search everything', keys: ['Mod', 'Shift', 'F'] },
    ],
  },
  {
    heading: 'Actions',
    shortcuts: [
      { description: 'Create a gallery', keys: ['c'] },
      { description: 'Save and close', keys: ['Mod', 'Enter'] },
      { description: 'Dismiss the current dialog', keys: ['esc'] },
    ],
  },
];

const DESCRIPTION = 'A quick reference for getting around faster.';

const trigger = (label: string, icon?: boolean) => (
  <Button appearance="outlined" tone="secondary" leftIcon={icon ? <KeyCommand /> : undefined}>
    {label}
  </Button>
);

/** Opened from a help button; grouped rows, one Kbd per set of keys pressed together. */
export const Default: Story = {
  args: { groups: GROUPS, description: DESCRIPTION, trigger: trigger('Shortcuts', true) },
};

/** No trigger: "?" opens it from anywhere on the page. */
export const OpensWithKey: Story = {
  args: { groups: GROUPS, hotkey: '?' },
  render: (args) => (
    <div className="flex flex-col items-center gap-3 font-body text-body-s text-[var(--color-text-text-subtler)]">
      <p>
        Press{' '}
        <kbd className="rounded-[var(--size-border-radius-border-radius-sm)] border border-solid border-[var(--color-border-border)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] px-1.5 py-0.5 font-mono text-[11px]">?</kbd>{' '}
        to open the shortcuts.
      </p>
      <KeyboardShortcuts {...args} />
    </div>
  ),
};

/**
 * `scopeRef` limits the hotkey to one container (WCAG 2.1.4: active only on
 * focus). Focus the sidebar button and press "?": nothing opens. Focus the
 * main area button and press "?": it opens.
 */
export const KeyInOneArea: Story = {
  args: { groups: GROUPS, hotkey: '?' },
  render: function Render(args) {
    const main = useRef<HTMLDivElement>(null);
    return (
      <div className="flex w-full max-w-[420px] flex-col gap-4 font-body text-body-s">
        <div className="rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-subtle)] p-4">
          <p className="mb-2 font-medium text-[var(--color-text-text)]">Sidebar (out of scope)</p>
          <Button size="md" appearance="outlined" tone="secondary">
            Sidebar button
          </Button>
        </div>
        <div ref={main} className="rounded-[var(--size-border-radius-border-radius-2xl)] border border-solid border-[var(--color-border-border-primary)] p-4">
          <p className="mb-2 font-medium text-[var(--color-text-text)]">Main area (in scope)</p>
          <Button size="md" appearance="filled" tone="secondary">
            Main area button
          </Button>
        </div>
        <KeyboardShortcuts {...args} scopeRef={main} />
      </div>
    );
  },
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    canvas.getByRole('button', { name: 'Sidebar button' }).focus();
    await userEvent.keyboard('?');
    await expect(page.queryByRole('dialog')).toBeNull();
    canvas.getByRole('button', { name: 'Main area button' }).focus();
    await userEvent.keyboard('?');
    await expect(await page.findByRole('dialog', { name: 'Keyboard shortcuts' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
  }),
};

/**
 * A chord ("Mod+/": ⌘/ on Apple, Ctrl+/ elsewhere) instead of a bare
 * character. Shortcuts with ⌘, Ctrl or Alt are outside WCAG 2.1.4, and a
 * chord read from a user setting is how an app lets people remap it.
 */
export const ChordHotkey: Story = {
  args: { groups: GROUPS, hotkey: 'Mod+/' },
  render: (args) => (
    <>
      <p className="font-body text-body-s text-[var(--color-text-text-subtler)]">Press ⌘/ (Ctrl+/ on Windows and Linux) to open the shortcuts.</p>
      <KeyboardShortcuts {...args} />
    </>
  ),
};

/** Open on load: the baseline for the open state. */
export const ShownOnLoad: Story = {
  args: { groups: GROUPS, description: DESCRIPTION, trigger: trigger('Shortcuts'), defaultOpen: true },
};

/** A short list in one group with no heading. */
export const OneSection: Story = {
  args: {
    trigger: trigger('Keyboard help'),
    groups: [
      {
        shortcuts: [
          { description: 'Open command palette', keys: ['Mod', 'K'] },
          { description: 'Save changes', keys: ['Mod', 'S'] },
          { description: 'Close', keys: ['esc'] },
        ],
      },
    ],
  },
};
