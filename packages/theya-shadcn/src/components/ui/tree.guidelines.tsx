import type { ComponentGuidelines } from '../../docs/guidelines';

export const treeGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Real hierarchy that people expand and select in: photo folders, studios and their albums, nested categories.',
    'Single selection, after the WAI-ARIA APG Tree View.',
  ],
  whenNotToUse: [
    { text: 'A flat list', instead: 'ListItem or a menu' },
    { text: 'Site navigation', instead: 'Sidebar' },
    { text: 'Rows with several columns', instead: 'DataGrid' },
    { text: 'Showing and hiding sections of content', instead: 'Accordion' },
  ],
  anatomy: [
    { part: 'Row', description: '32 px: chevron (or a spacer on leaves), icon, label truncated with an ellipsis.' },
    { part: 'Nesting', description: '1rem more per level, as a logical inset; the row keeps its own 8 px padding at every level.' },
  ],
  doDont: [],
  a11y: [
    'One tab stop: the selected row, else the first enabled one. Inside, arrows move; Right / Left open, enter, close or go up; Home / End; Enter or Space select; typing jumps to the next matching row.',
    'Each row announces its level, position, expanded and selected state ("2 of 5, level 3").',
    'A row is named by its own label, not by everything inside it.',
    'Name the tree with aria-label or aria-labelledby; development builds warn when it has none, or when ids repeat.',
  ],
};
