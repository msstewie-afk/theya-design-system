import type { ComponentGuidelines } from '../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs.
export const setupFlowGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['A setup that only makes sense in order: one step at a time, with Back and Next.', 'Every prop is optional; without steps it renders a demo flow.'],
  whenNotToUse: [
    { text: 'One form', instead: 'EntityForm' },
    { text: 'Getting to know an interface', instead: 'ProductTour' },
    { text: 'Steps that can be done in any order', instead: 'Tabs' },
  ],
  anatomy: [
    { part: 'Header', description: 'h2 title, a description and the Stepper; completed steps link back, later ones cannot be jumped to.' },
    { part: 'Step', description: 'the active step\'s content between two rules; inactive steps stay mounted and hidden.' },
    { part: 'Actions', description: 'Back (outlined) and Next (filled), large; on the last step Next becomes the complete button with a check.' },
  ],
  doDont: [],
  a11y: [
    'The flow is a group named by its heading; the Stepper is named "{title} progress".',
    'A polite live region announces "Step N of M: label" on every move; the step panel has a matching hidden h3.',
    'When a move leaves focus nowhere, it goes to the first field of the new step, or to Next (2.4.3).',
    'Edit links on a review step say what they edit to screen readers ("Edit plan").',
  ],
};
