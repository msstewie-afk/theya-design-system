import { C, type ComponentGuidelines } from '../../docs/guidelines';

export const layoutGridGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'Laying out a page or a landing section on shared columns, so blocks in different sections line up.',
    'A block that runs to the screen edge through the margin (a full-bleed photo next to text on the columns).',
  ],
  whenNotToUse: [
    { text: 'A row of equal cards', instead: 'a plain CSS grid or Bento' },
    { text: 'Layout inside a component (a form, a card)', instead: 'flex / gap from the spacing tokens' },
  ],
  anatomy: [
    { part: 'Columns', description: <>4 on a phone, 8 from 768 px, 12 from 1024 px (<C>--layout-grid-columns</C>).</> },
    { part: 'Gap', description: <>16 / 24 / 24 px between columns (<C>--layout-grid-gap</C>).</> },
    { part: 'Margin', description: <>the fluid page gutter, 16–40 px (<C>--display-gutter</C>); past 1440 px the extra width goes here.</> },
    { part: 'Item', description: <><C>cols</C> / <C>md</C> / <C>lg</C> = first and last column; <C>bleed</C> runs it to the screen edge.</> },
  ],
  doDont: [
    {
      do: { example: <span>Photo: bleed start, lg 1–7 · Cards: lg 8–12</span>, caption: 'One element leaves the grid on purpose; the rest share its columns.' },
      dont: { example: <span>Every block with its own width and margin</span>, caption: 'If everything breaks the grid, there is no grid.' },
    },
    {
      do: { example: <span>Phone 1–4, md 1–4, lg 1–6</span>, caption: 'Each breakpoint within its own column count.' },
      dont: { example: <span>Phone 1–7</span>, caption: 'A phone has 4 columns: line 8 does not exist and adds columns of its own.' },
    },
  ],
  a11y: [
    'Layout only: no roles, no landmarks. Reading and tab order follow the source order, so keep the source order the visual order.',
    'Do not reorder with grid-row or a later from than an earlier sibling to move something visually ahead of what is read first.',
  ],
};
