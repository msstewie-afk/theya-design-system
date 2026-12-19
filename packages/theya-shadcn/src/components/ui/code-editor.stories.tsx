import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { resetFocus, tabTo } from '../../test/keyboard';
import { Button } from './button';
import { CodeEditor } from './code-editor';
import { codeEditorGuidelines } from './code-editor.guidelines';

const meta: Meta<typeof CodeEditor> = {
  title: 'Code/CodeEditor',
  component: CodeEditor,
  tags: ['autodocs'],
  parameters: { guidelines: codeEditorGuidelines },
  decorators: [(Story) => <div className="w-full max-w-[480px]">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof CodeEditor>;

const CONFIG = `{
  "preset": "web-2048",
  "quality": 88
}`;

export const NoHighlighting: Story = {
  args: { defaultValue: '  # Export notes\n\nRename files to the client’s order before each export.', 'aria-label': 'Notes' } as never,
};

export const FileNameBar: Story = {
  args: { defaultValue: CONFIG, filename: 'config.json', language: 'json', clearable: true, copy: true, minHeight: '10rem', 'aria-label': 'Config editor' } as never,
};

export const ReadOnly: Story = {
  args: {
    defaultValue: '<div class="callout">\n  <p>Your gallery is ready to view.</p>\n</div>',
    filename: 'block.html',
    language: 'html',
    copy: true,
    readOnly: true,
    'aria-label': 'Generated config (read only)',
  } as never,
};

export const Languages: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <CodeEditor
        filename="styles.css"
        language="css"
        minHeight="6rem"
        aria-label="CSS example"
        defaultValue={'.callout {\n  color: var(--color-text-text-danger);\n  border: 1px solid #e5484d;\n}'}
      />
      <CodeEditor
        filename="export.sh"
        language="bash"
        inverse
        minHeight="6rem"
        aria-label="Bash example"
        defaultValue={'#!/usr/bin/env bash\nset -euo pipefail\n\necho "Exporting Golden hour..."\naether export --gallery golden-hour'}
      />
    </div>
  ),
};

export const Inverse: Story = {
  args: { defaultValue: CONFIG, filename: 'config.json', language: 'json', copy: true, inverse: true, minHeight: '10rem', 'aria-label': 'Config editor (inverse)' } as never,
};

export const Controlled: Story = {
  render: function Render() {
    const [value, setValue] = useState('echo "hello world"');
    return (
      <div className="flex flex-col gap-2">
        <CodeEditor value={value} onChange={setValue} minHeight="6rem" aria-label="Script" />
        <p className="text-body-xs text-[var(--color-text-text-subtler)]">{value.length} characters</p>
      </div>
    );
  },
};

/**
 * Keyboard walk (2.1.1, 2.1.2, 2.4.3, 1.4.13): Tab in, type, Tab indents, Escape then Tab leaves to the next control,
 * Shift+Tab comes back, Clear keeps focus in the editor, Escape dismisses the copy feedback.
 */
export const TestKeyboard: Story = {
  tags: ['!autodocs'],
  render: () => (
    <div className="flex flex-col gap-3">
      <CodeEditor defaultValue="a" filename="notes.txt" clearable copy minHeight="6rem" aria-label="Notes editor" />
      <Button size="sm" appearance="outlined" tone="neutral">Next control</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const content = canvasElement.querySelector<HTMLElement>('.cm-content')!;
    const next = c.getByRole('button', { name: 'Next control' });

    resetFocus();
    await tabTo(content);
    await userEvent.keyboard('{End}bc');
    await expect(content).toHaveTextContent('abc');

    // A Tab keypress either indents (the editor swallows it, preventDefault) or is left to the browser, which moves
    // focus on. CodeMirror reads keyCode (27 / 9), which user-event leaves at 0, so these two keys are real
    // KeyboardEvents; whether the editor swallowed Tab is the dispatch result.
    const press = (key: 'Escape' | 'Tab', keyCode: number) => {
      const ev = new KeyboardEvent('keydown', { key, code: key, bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { get: () => keyCode });
      return !content.dispatchEvent(ev); // true = swallowed
    };
    await userEvent.keyboard('{Home}');
    await expect(press('Tab', 9)).toBe(true); // Tab indents inside the editor
    await expect(content).toHaveFocus();
    await expect(content.textContent?.startsWith('abc')).toBe(false);
    press('Escape', 27);
    await expect(press('Tab', 9)).toBe(false); // Escape, then Tab is the browser's: focus moves on (no trap, 2.1.2)

    // ...and Shift+Tab from the next control comes back into the editor
    next.focus();
    await userEvent.tab({ shift: true });
    await expect(content).toHaveFocus();

    // The header controls come before the content in the tab order, so they are reached from the top of the page.
    // Copy feedback opens in a tooltip; Escape dismisses it and focus stays on the button (1.4.13)
    const copy = c.getByRole('button', { name: 'Copy code' });
    resetFocus();
    await tabTo(copy);
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(document.querySelector('[role="tooltip"]')).not.toBeNull());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(document.querySelector('[role="tooltip"]')).toBeNull());
    await expect(copy).toHaveFocus();

    // Clear empties the editor and puts focus in it (the button disables itself, focus must not drop to the body)
    const clear = c.getByRole('button', { name: 'Clear' });
    resetFocus();
    await tabTo(clear);
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(content).toHaveFocus());
    await expect(content.textContent).toBe('');
  },
};
