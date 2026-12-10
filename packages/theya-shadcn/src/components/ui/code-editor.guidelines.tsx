import type { ComponentGuidelines } from '../../docs/guidelines';

export const codeEditorGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Editing configs, snippets, templates and rules inside the product: JSON, HTML, CSS, JS / TS, shell.',
    'Long read-only code where line numbers and selection help.',
  ],
  whenNotToUse: [
    { text: 'A short snippet to read and copy', instead: 'CodeBlock' },
    { text: 'Formatted prose', instead: 'RichTextEditor' },
    { text: 'Plain multi-line text', instead: 'TextArea' },
    { text: 'Comparing versions', instead: 'DiffViewer' },
  ],
  anatomy: [
    { part: 'Header', description: 'file name, a small language badge, Copy and Clear; always on the themed surface.', optional: true },
    { part: 'Code area', description: 'line numbers, highlighting and the active line; optionally on a fixed dark surface (inverse).' },
  ],
  doDont: [],
  a11y: [
    'Always name the editable area: aria-label or aria-labelledby.',
    'Tab indents inside the editor. To leave by keyboard press Escape, then Tab — say so next to editors in forms. This is the recorded exception to 2.1.2.',
    'The content is an explicit tab stop, so the scrolling area is reachable by keyboard.',
    'Highlighting is not the only signal: validate on save and name the line in the error message.',
    'The code area is always left-to-right, also in RTL interfaces.',
  ],
};
