import type { ComponentGuidelines } from '../../docs/guidelines';

export const dotSeparatorGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'Between two to four short facts on one line: a project meta line, the actor and the address in a log row.',
  ],
  whenNotToUse: [
    { text: 'Between blocks or sections of a page', instead: 'Separator' },
    { text: 'Between navigation steps', instead: 'Breadcrumb' },
    { text: 'Facts that need labels to make sense (Owner, Region)', instead: 'DescriptionList' },
  ],
  anatomy: [{ part: 'Dot', description: 'a middle dot with 8 px on each side, in the muted text colour.' }],
  doDont: [],
  a11y: [
    'Hidden from assistive technology: screen readers read the facts one after another, so write each fact so it stands on its own ("Created Mar 2026", not "Mar 2026").',
  ],
};
