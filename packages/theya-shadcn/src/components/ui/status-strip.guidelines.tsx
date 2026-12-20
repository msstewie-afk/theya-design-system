import { C, type ComponentGuidelines } from '../../docs/guidelines';
import { StatusStrip } from './status-strip';

const HOURS = Array.from({ length: 12 }, (_, i) => ({
  label: `${String(i * 2).padStart(2, '0')}:00`,
  status: i === 4 ? ('failed' as const) : ('ok' as const),
  count: 2,
}));

export const statusStripGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: ['Many equal runs or periods with a pass / fail result: automation runs, backups, uptime by hour.', 'When where the failures fall matters, not only how many.'],
  whenNotToUse: [
    { text: 'A value that rises and falls', instead: 'Sparkline or LineChart' },
    { text: 'A few named checks', instead: 'a list with StatusDot' },
  ],
  anatomy: [
    {
      part: 'Cells',
      description: (
        <>
          equal width (16px or more); <C>ok</C> quiet, <C>failed</C> filled with its count, <C>none</C> outlined.
        </>
      ),
    },
    {
      part: 'Range',
      description: (
        <>
          the first and last labels under the strip (<C>showRange</C>).
        </>
      ),
      optional: true,
    },
  ],
  doDont: [
    {
      do: {
        example: (
          <div className="w-72">
            <StatusStrip cells={HOURS} ariaLabel="Backups, last 24 hours" />
          </div>
        ),
        caption: 'Failures stand out by fill and carry their count.',
      },
      dont: {
        example: (
          <div className="w-72">
            <StatusStrip cells={HOURS.slice(0, 2)} ariaLabel="Backups" />
          </div>
        ),
        caption: 'Two or three runs: say it in a sentence instead.',
      },
    },
  ],
  a11y: [
    'A list: each cell is read as “label, OK” or “label, 3 failed”; the list’s name adds the summary.',
    'Failed cells show their count, so failure is not colour alone; the fill is 3:1 or more against the page and the ok cells.',
  ],
};
