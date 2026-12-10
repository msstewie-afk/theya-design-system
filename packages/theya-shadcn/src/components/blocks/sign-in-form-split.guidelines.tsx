import type { ComponentGuidelines } from '../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs.
export const signInFormSplitGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: ['A wide sign-in page with a brand photo beside the form.'],
  whenNotToUse: [
    { text: 'A phone-first product', instead: 'SignInForm' },
    { text: 'An image that carries information', instead: 'content elsewhere: the photo here is decorative and hides on phones' },
  ],
  anatomy: [
    { part: 'Photo', description: 'full-height image or looping carousel; tagline and dots at the bottom, logo and "Back to website" at the top when given, each on a short shade in the slide\'s own tint.' },
    { part: 'Form', description: 'SignInForm without its card, so there is no frame inside a frame.' },
  ],
  doDont: [],
  a11y: [
    'The carousel is named by the tagline (or "Product highlights"); slides read "Slide N of M".',
    'Autoplay waits while the panel is hovered or focused, does not run with reduced motion, and Pause stops it for good (2.2.2).',
    'Controls on the photo are white on a dark film, so they keep 4.5:1 on a bright image (1.4.3).',
  ],
};
