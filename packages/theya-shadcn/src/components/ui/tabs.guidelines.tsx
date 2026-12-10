import { C, type ComponentGuidelines } from '../../docs/guidelines';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const panel = 'pt-3 font-body text-body-s text-[var(--color-text-text-subtle)]';

export const tabsGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['Switching between views of the same object: Overview, Settings, Logs.', 'Two to about six sections people move between freely, in any order.'],
  whenNotToUse: [
    { text: 'Steps people go through in order', instead: 'Stepper' },
    { text: 'A tab state that should survive reload or be shared', instead: 'RouteTabs' },
    { text: 'Filtering one list (All / Unread)', instead: 'ToggleGroup' },
    { text: 'Navigating between pages', instead: 'links, Sidebar or NavigationMenu' },
  ],
  anatomy: [
    { part: 'List', description: <>underline (default) or <C>variant="chips"</C> — segmented, for a compact switch of views in a card or toolbar; scrolls when it doesn’t fit, and the scroll button fades from the track’s colour: set <C>--tabs-track-bg</C> (an opaque colour, so the fade can hide the chips under it) on <C>Tabs</C> or an ancestor to recolour both. The active chip scrolls into view on mount and whenever the value changes. The marker glides to the active tab. <C>fill</C> stretches the track over its container and shares it equally between the chips (sides drop to 8px when tight): on a phone, up to three chips of about ten characters fit a card without scrolling — keep other controls, such as a pause button, on their own row.</> },
    { part: 'Focus ring', description: 'keyboard only: after a click or tap the focused tab shows no ring (Theya tracks the input modality on <html>, data-theya-input).' },
    { part: 'Trigger', description: <>label, optional <C>icon</C>, badge; <C>onClose</C> for closable tabs.</> },
    { part: 'Panel', description: <><C>TabsContent</C> for each value.</> },
  ],
  doDont: [
    {
      do: {
        example: (
          <Tabs defaultValue="overview">
            <TabsList aria-label="Gallery sections">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="photos">Photos</TabsTrigger>
              <TabsTrigger value="picks">Picks</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            {['overview', 'photos', 'picks', 'activity'].map((v) => (
              <TabsContent key={v} value={v} className={panel}>The gallery’s {v}.</TabsContent>
            ))}
          </Tabs>
        ),
        caption: 'Parallel views of one gallery, visited in any order.',
      },
      dont: {
        example: (
          <Tabs defaultValue="1">
            <TabsList aria-label="Checkout">
              <TabsTrigger value="1">1. Account</TabsTrigger>
              <TabsTrigger value="2">2. Plan</TabsTrigger>
              <TabsTrigger value="3">3. Payment</TabsTrigger>
            </TabsList>
            {['1', '2', '3'].map((v) => (
              <TabsContent key={v} value={v} className={panel}>Step {v} form.</TabsContent>
            ))}
          </Tabs>
        ),
        caption: 'Numbered steps as tabs: people can skip to Payment with nothing filled in — use Stepper.',
      },
    },
  ],
  a11y: [
    <>Name the list (<C>aria-label</C>) when no heading does. Tab enters the list once; arrows switch tabs.</>,
    'Each panel is labelled by its tab; keep focusable content inside panels reachable with Tab.',
    <>Closable tabs: Delete or Backspace closes the focused tab; the × is for the pointer, with <C>closeLabel</C> as its tooltip.</>,
  ],
};
