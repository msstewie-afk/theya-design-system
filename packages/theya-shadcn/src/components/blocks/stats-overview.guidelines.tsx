import type { ComponentGuidelines } from '../../docs/guidelines';

export const statsOverviewGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['An account overview built triage-first: what needs action, then KPIs, the views chart beside usage, then recent activity.', 'Every prop is optional; it renders seeded data on its own.'],
  whenNotToUse: [{ text: 'A single metric on a card', instead: 'Stat' }],
  anatomy: [
    { part: 'Needs attention', description: 'worst first, with a mono id, a severity word, a reason and an action (only with onAttentionAction); a count badge and View all; a success Alert when nothing needs attention.' },
    { part: 'KPIs', description: 'Stat cards, 2 per row, 4 on wide screens.' },
    { part: 'Views and usage', description: 'an AreaChart beside a progress bar per quota and a storage breakdown (QuotaBar); badges say Healthy and Near limit (90% and over).' },
    { part: 'Activity', description: 'a Timeline of recent events below a divider.', optional: true },
  ],
  doDont: [],
  a11y: [
    'Each zone is a section with a heading; the KPI heading is visually hidden.',
    'Severity is a hidden word before the text; action buttons say "{action}: {id}" (2.4.6).',
    'A quota bar is named in full: "{resource}: X of Y, N percent, near limit" — the same as the visible text.',
    'Status is always words and numbers too, never colour alone (1.4.1).',
  ],
};
