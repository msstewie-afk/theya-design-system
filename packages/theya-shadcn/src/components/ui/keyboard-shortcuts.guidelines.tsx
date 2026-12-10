import type { ComponentGuidelines } from '../../docs/guidelines';

export const keyboardShortcutsGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'A help dialog with the app\'s keyboard shortcuts, opened from a menu item or a hotkey such as "?".',
    'It only lists shortcuts: the app wires the real handlers itself. The hotkey helpers in lib/hotkey (parse, match, "is typing") are public for that.',
  ],
  whenNotToUse: [{ text: 'One shortcut next to its own action', instead: 'Kbd in the menu item or tooltip' }],
  anatomy: [
    { part: 'Group heading', description: 'small, uppercase and muted.', optional: true },
    { part: 'Row', description: 'what it does on the left, the keys on the right: keys pressed together share one key cap (⌘ K), steps of a sequence are joined by "then".' },
  ],
  doDont: [],
  a11y: [
    'Rows are term–definition pairs: the description is the term, the keys the definition, read in order ("G then D").',
    'Group headings are real headings; the dialog name, description and focus come from Dialog.',
    'A single-character hotkey is ignored while people type. Under 2.1.4 the app must also let people turn it off or remap it (pass an empty value or their own chord), or limit it to a work area with scopeRef.',
  ],
};
