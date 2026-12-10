import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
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
