import type { ComponentGuidelines } from '../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs.
export const planUsageGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'The current plan, what it costs, how much of each quota is used, and recent invoices on one account page.',
    'Every prop is optional; it renders a realistic Pro plan on its own.',
  ],
  whenNotToUse: [
    { text: 'A pricing page where people pick a plan', instead: 'plan cards with Price and OptionCard' },
    { text: 'The full payment history', instead: 'a separate page with DataGrid' },
  ],
  anatomy: [
    { part: 'Plan', description: 'card icon on a tinted square, "Current plan" with the plan badge, the price large and the renewal muted; "Upgrade plan" on the right only when `onUpgrade` is set.' },
    { part: 'KPIs', description: 'Stat cards, one, two or three to a row.' },
    { part: 'Usage', description: 'a Progress bar per quota with "used of total (N%)", and one stacked bar for the storage pool.' },
    { part: 'Invoices', description: 'Invoice, Date, Amount (right-aligned figures, start-aligned on a phone) and Status as a dot plus a word.' },
  ],
  doDont: [],
  a11y: [
    'A visually hidden h2 names the block; each section has an h3 (the KPI one is hidden and names its region).',
    'Each quota bar is named with the whole sentence it shows: "Storage: 9.2 GB of 10 GB, 92 percent, near limit".',
    'From 85% a quota says "near limit" in words, not only in the warning colour (1.4.1).',
    'Invoice status is a dot plus a word; the plan icon is decorative.',
  ],
};
