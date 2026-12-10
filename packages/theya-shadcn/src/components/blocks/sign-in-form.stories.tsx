import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { SignInForm } from './sign-in-form';
import { signInFormGuidelines } from './sign-in-form.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof SignInForm> = {
  title: 'Patterns: App/SignInForm',
  component: SignInForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: signInFormGuidelines,
    docs: {
      description: {
        component:
          'A ready sign-in block for a centred page: email and password checked before submit, remember-me, SSO and a sign-up link. For a wide two-column page use SignInFormSplit.',
      },
    },
  },
  argTypes: {
    onSubmit: { description: 'Called only after the fields pass the local check.' },
    appName: { description: 'Product name in the heading and on the brand mark.' },
    forgotHref: { description: 'Where "Forgot password?" goes.' },
    signupHref: { description: 'Where "Create one" goes.' },
    showSso: { description: 'The "or continue with" row and the GitHub button.' },
    onSso: { description: 'Called by "Continue with GitHub".' },
    card: { description: 'Wrap the fields in a bordered card.' },
    loading: { description: 'Spinner on the submit button.' },
    error: { control: 'text', description: 'Sign-in error from the server, above the fields.' },
  },
  args: { onSubmit: fn(), onSso: fn() },
  decorators: [
    (Story) => (
      <div className="flex min-h-[600px] items-center justify-center p-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof SignInForm>;

/** Empty form: submitting it shows both field errors and puts focus on the email. */
export const Default: Story = {};

/** The server rejected the password: the alert sits above the fields and the typed email stays. */
export const WrongPassword: Story = {
  args: { error: "That email and password don't match. Check the password, or reset it below." },
};

/** Signing in: the button shows a spinner. */
export const SigningIn: Story = { args: { loading: true } };

/** Email and password only, without the SSO row. */
export const PasswordOnly: Story = { args: { showSso: false } };

/** Without the card, for a form that already sits in its own area; a hidden h2 still names it. */
export const Unframed: Story = { args: { card: false } };

/** On a phone the form takes the full width. */
export const Phone: Story = { parameters: { viewport: { defaultViewport: 'android360' } } };

/** Interaction test, kept apart so Default opens untouched. */
export const TestInteractions: Story = {
  play: testOnly(async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const email = canvas.getByLabelText('Email');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await waitFor(() => expect(email).toHaveFocus());
    await expect(canvas.getByText('Enter your email.')).toBeVisible();
    await expect(canvas.getByText('Enter your password.')).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();

    // While the error shows it updates live, and clears once the address is right.
    await userEvent.type(email, 'anna');
    await expect(canvas.getByText('An email address needs an @, e.g. name@example.com.')).toBeVisible();
    await userEvent.type(email, '@aether.photo');
    await waitFor(() => expect(canvas.queryByText(/An email address/)).toBeNull());

    await userEvent.type(canvas.getByLabelText('Password'), 'secret');
    await expect(canvas.queryByText('Enter your password.')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
  }),
};
