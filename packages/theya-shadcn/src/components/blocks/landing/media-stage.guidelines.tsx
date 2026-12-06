import { C, type ComponentGuidelines } from '../../../docs/guidelines';

export const mediaStageGuidelines: ComponentGuidelines = {
  status: 'beta',
  whenToUse: [
    'The first screen of a brand or shop page where the picture or film carries the mood: a workshop, a collection, a place.',
    'Under the heading and the first links, never instead of them: what the page is and where to go stay readable without the media.',
  ],
  whenNotToUse: [
    { text: 'A picture behind the heading text', instead: 'Hero with backdrop / ImageGround' },
    { text: 'Slides the visitor must read (offers, terms)', instead: 'Carousel or plain sections' },
    { text: 'Product screenshots', instead: 'DeviceFrame / ProductCollage' },
  ],
  anatomy: [
    { part: 'Stage', description: <>full width; 4:5 on a phone, 21:9 from 768 px; 420 px to 78vh tall.</> },
    { part: 'Media', description: <><C>image</C>, <C>video</C> (muted, looping) or <C>slides</C> (one every <C>interval</C> ms, crossfade).</> },
    { part: 'Caption', description: 'short text on a dark scrim at the bottom, light in both themes.' },
    { part: 'Controls', description: 'slide dots and Pause / Play, at the bottom end; only for video and slides.' },
  ],
  doDont: [
    {
      do: { example: <span>A slow, quiet film of the workshop</span>, caption: 'Mood, not information; nothing the visitor must catch.' },
      dont: { example: <span>Prices and dates in the slides</span>, caption: 'Moving text people have to read.' },
    },
    {
      do: { example: <span>3–5 slides, 6 s each</span>, caption: 'Enough time to look at each one.' },
      dont: { example: <span>Fast cuts, flashing</span>, caption: 'Never more than three flashes a second (WCAG 2.3.1).' },
    },
  ],
  a11y: [
    'Pause / Play stops all movement on the stage — the video and the slides — and is remembered (localStorage) for the next page and visit (WCAG 2.2.2).',
    'Under prefers-reduced-motion the stage starts paused: the video shows its poster, the slides stay on the first one; Play still works.',
    'Slides hold while hovered or while anything in the stage has focus.',
    'A video is decorative (aria-hidden) unless `label` names the stage as one picture; slides keep their own alt text, hidden ones are aria-hidden.',
    'The dots are 24 px targets; the current slide is a wider bar, so its state is told by shape, not lightness.',
  ],
};
