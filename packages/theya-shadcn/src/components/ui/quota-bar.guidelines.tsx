import type { ComponentGuidelines } from '../../docs/guidelines';

export const quotaBarGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'One total split into a few labelled parts: storage by file type, downloads by gallery, seats by role.',
    'Parts against a limit: used versus free, with the free rest of the track left empty.',
  ],
  whenNotToUse: [
    { text: 'One value in a range', instead: 'Meter' },
    { text: 'Progress of a task', instead: 'Progress' },
    { text: 'Many parts, or a comparison over time', instead: 'DonutChart or BarChart' },
  ],
  anatomy: [
    { part: 'Track', description: 'rounded fills, one per part, and a free track when `total` is larger than the sum.' },
    { part: 'Legend', description: 'a colour square, the label and the formatted value for each part.' },
  ],
  doDont: [],
  a11y: [
    'The bar is one image named by a text summary of every part; the fills are hidden.',
    'The legend repeats each label and value as text, so the parts never rely on colour alone (1.4.1).',
    'Fills use the chart palette plus purple 400, which keeps 3:1 on the dark surface (1.4.11).',
  ],
};
