import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { SignInFormSplit } from './sign-in-form-split';
import { signInFormSplitGuidelines } from './sign-in-form-split.guidelines';
import { testOnly } from '../../lib/test-only';

const SILK = [
  { src: 'asset-examples/silk/4-vertical.webp', alt: 'Soft blue silk glow', tint: 'var(--color-blue-blue-900)' },
  { src: 'asset-examples/silk/5-vertical.webp', alt: 'Blue silk ribbons', tint: 'var(--color-blue-blue-900)' },
  { src: 'asset-examples/silk/6-vertical.webp', alt: 'Blue silk folds', tint: 'var(--color-blue-blue-900)' },
];

const meta: Meta<typeof SignInFormSplit> = {
  title: 'Patterns: App/SignInFormSplit',
  component: SignInFormSplit,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: signInFormSplitGuidelines,
    docs: {
      description: {
        component:
          'Wide two-column sign-in: a full-height photo or carousel on the left with a tagline and dots, SignInForm without its card on the right. The photo hides below md.',
      },
    },
  },
  argTypes: {
    slides: { control: false, description: 'src, alt and the tint of the shade behind the text.' },
    tagline: { control: 'text', description: 'Line over the image, above the dots.' },
    logo: { control: false, description: 'Mark in the top corner of the image.' },
    backHref: { description: 'Link back to the marketing site; hidden without it.' },
    backLabel: { description: 'Text of the back link.' },
    autoplayInterval: { control: 'number', description: 'Milliseconds between slides, or false.' },
  },
  args: { onSubmit: fn(), slides: SILK, tagline: 'Galleries your clients will keep' },
  decorators: [
    (Story) => (
      <div className="flex min-h-[640px] items-center justify-center p-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof SignInFormSplit>;

/** Three photos that turn every six seconds, with dots and a pause button. */
export const Default: Story = {};

/** One still photo: no autoplay, so no pause button. */
export const StillPhoto: Story = { args: { slides: SILK.slice(0, 1), autoplayInterval: false } };

/** A logo and "Back to website" over the top of the photo, on their own short shade. */
export const BrandAndBackLink: Story = {
  args: {
    logo: <span className="font-body text-body-l font-semibold text-[var(--color-text-text-on-dark)]">Aether</span>,
    backHref: '#',
  },
};

/** Interaction test: the pause button stops autoplay and turns into Play. */
export const TestInteractions: Story = {
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }));
    await expect(canvas.getByRole('button', { name: 'Play' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  }),
};
