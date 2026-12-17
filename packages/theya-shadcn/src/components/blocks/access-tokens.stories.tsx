import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { toast } from '../ui/sonner';
import { AccessTokens } from './access-tokens';
import { accessTokensGuidelines } from './access-tokens.guidelines';

const meta: Meta<typeof AccessTokens> = {
  title: 'Patterns: App/AccessTokens',
  component: AccessTokens,
  tags: ['autodocs'],
  parameters: {
    guidelines: accessTokensGuidelines,
    docs: {
      description: {
        component:
          "Creating, listing and revoking API keys: a form for a new key, the key shown once to copy, and a table of existing keys.",
      },
    },
    layout: 'fullscreen',
  },
  argTypes: {
    title: { control: 'text', description: 'Section heading.', table: { category: 'Content' } },
    description: { control: 'text', description: 'Supporting copy under the title.', table: { category: 'Content' } },
    keys: { control: false, description: 'API keys to list. Uncontrolled demo data is used when omitted.', table: { category: 'Content' } },
    onCreate: { control: false, description: 'Called with the new key name; return (or resolve to) the plaintext secret to show once.', table: { category: 'Events' } },
    onRevoke: { control: false, description: 'Called with the key being revoked.', table: { category: 'Events' } },
  },
};

export default meta;
type Story = StoryObj<typeof AccessTokens>;

const body = () => within(document.body);
const toastByTitle = (title: string) => body().findByText(title, { selector: '[data-title]' });

/** Dismiss every toast and wait until none are left (keeps stories isolated). */
async function clearToasts() {
  toast.dismiss();
  await waitFor(() => expect(document.querySelectorAll('[data-sonner-toast]')).toHaveLength(0), { timeout: 3000 });
}

/** Key names in table order. */
const keyNames = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[0].textContent);

/** Creates a key through the form and returns the one-time secret shown in the dialog. */
async function createKey(canvasElement: HTMLElement, name: string) {
  const canvas = within(canvasElement);
  await userEvent.type(canvas.getByLabelText('Key name'), name);
  await userEvent.click(canvas.getByRole('button', { name: 'Create key' }));
  const dialog = await body().findByRole('dialog', { name: 'Copy your new key' });
  // Shown exactly once, already revealed.
  await expect(within(dialog).getByRole('button', { name: `Show ${name}` })).toHaveAttribute('aria-pressed', 'true');
  const secret = dialog.querySelector('code')?.textContent ?? '';
  await expect(secret).toMatch(/^[0-9a-f]{48}$/);
  await userEvent.click(within(dialog).getByRole('button', { name: 'Done' }));
  await waitFor(() => expect(body().queryByRole('dialog')).toBeNull());
  return secret;
}

/** Create → copy-once dialog → revoke behind a confirm → undo puts the key back in place. */
export const Default: Story = {
  args: { onRevoke: fn() },
  render: (args) => (
    <div className="px-4 py-6 md:px-6">
      <AccessTokens {...args} />
    </div>
  ),
};

/** No keys: the empty state gives way to the table once the first key exists. */
export const Empty: Story = {
  render: () => (
    <div className="px-4 py-6 md:px-6">
      <AccessTokens keys={[]} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'No API keys yet' })).toBeInTheDocument();
    await expect(canvas.queryByRole('table')).toBeNull();
    await createKey(canvasElement, 'First key');
    await expect(canvas.queryByRole('heading', { name: 'No API keys yet' })).toBeNull();
    await expect(keyNames(canvasElement)).toEqual(['First key']);
    await expect(canvas.getByText('active key', { exact: false })).toHaveTextContent('1 active key');
    await clearToasts();
  },
};

/** Interaction test for Default, kept out of Default so Default opens untouched. */
export const TestInteractions: Story = {
  ...Default,
  name: 'Test: interactions',
  tags: ['!autodocs'],
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(keyNames(canvasElement)).toEqual(['Portfolio website', 'Print lab sync', 'Legacy script']);
    await expect(canvas.getByText('active keys', { exact: false })).toHaveTextContent('3 active keys');

    // Whitespace-only names can't be submitted.
    const create = canvas.getByRole('button', { name: 'Create key' });
    await expect(create).toBeDisabled();
    await userEvent.type(canvas.getByLabelText('Key name'), '   ');
    await expect(create).toBeDisabled();
    await userEvent.clear(canvas.getByLabelText('Key name'));

    // Create: the full secret only in the dialog, the masked tail in the table.
    const secret = await createKey(canvasElement, 'Studio L4 uploads');
    await expect(await toastByTitle('Key created')).toBeInTheDocument();
    await expect(keyNames(canvasElement)[0]).toBe('Studio L4 uploads');
    const newRow = canvas.getAllByRole('row')[1];
    await expect(within(newRow).getAllByRole('cell')[1]).toHaveTextContent(`••••••••••${secret.slice(-4)}`);
    await expect(canvasElement).not.toHaveTextContent(secret);
    await expect(canvas.getByLabelText('Key name')).toHaveValue('');
    await expect(canvas.getByText('active keys', { exact: false })).toHaveTextContent('4 active keys');
    await clearToasts();

    // Revoke sits behind a confirm; cancelling changes nothing.
    await userEvent.click(canvas.getByRole('button', { name: 'Revoke Print lab sync' }));
    let confirm = await body().findByRole('alertdialog', { name: 'Revoke "Print lab sync"?' });
    await userEvent.click(within(confirm).getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(body().queryByRole('alertdialog')).toBeNull());
    await expect(keyNames(canvasElement)).toContain('Print lab sync');
    await expect(args.onRevoke).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('button', { name: 'Revoke Print lab sync' }));
    confirm = await body().findByRole('alertdialog', { name: 'Revoke "Print lab sync"?' });
    await userEvent.click(within(confirm).getByRole('button', { name: 'Revoke' }));
    await waitFor(() => expect(keyNames(canvasElement)).toEqual(['Studio L4 uploads', 'Portfolio website', 'Legacy script']));
    await expect(args.onRevoke).toHaveBeenCalledWith(expect.objectContaining({ name: 'Print lab sync' }));
    // The row that held the trigger is gone: focus goes straight to the next
    // key's Revoke button, never via the section or <body> (2.4.3).
    await waitFor(() => expect(document.activeElement).toBe(canvas.getByRole('button', { name: 'Revoke Legacy script' })));

    // Undo restores it at its old position.
    const revoked = (await toastByTitle('Key revoked')).closest('[data-sonner-toast]') as HTMLElement;
    await userEvent.click(within(revoked).getByRole('button', { name: 'Undo' }));
    await waitFor(() => expect(keyNames(canvasElement)).toEqual(['Studio L4 uploads', 'Portfolio website', 'Print lab sync', 'Legacy script']));
    await clearToasts();
  },
};
