import type { ComponentGuidelines } from '../../docs/guidelines';

// Patterns are whole screens: no do / don't pairs.
export const signInFormGuidelines: ComponentGuidelines = {
  status: 'stable',
  whenToUse: [
    'The sign-in step of a product on a narrow centred page; wire `onSubmit` to your sign-in call and the links to real routes. For 2FA, follow it with InputOTP.',
  ],
  whenNotToUse: [
    { text: 'Sign-up', instead: 'RegisterForm' },
    { text: 'SSO-only sign-in', instead: 'provider buttons without fields' },
    { text: 'A wide two-column page', instead: 'SignInFormSplit' },
  ],
  anatomy: [
    { part: 'Header', description: 'a brand square with the first letter, "Sign in to {appName}" (h1) and a one-line welcome.' },
    { part: 'Fields', description: 'email and password with visible labels, "Forgot password?" under the password, "Keep me signed in for 30 days" (on by default) and a full-width Sign in.' },
    { part: 'SSO', description: '"or continue with" and an outlined GitHub button; `showSso={false}` removes both.' },
    { part: 'Footer', description: '"Don\'t have an account? Create one".' },
  ],
  doDont: [],
  a11y: [
    'Fields are checked before submit: errors sit on the fields and focus goes to the first one.',
    'Email messages name the actual problem (a missing @, an incomplete domain…); the email is checked on leaving the field and live while an error shows.',
    'A server error is a danger Alert with an assertive live region above the fields.',
    '"Forgot password?" sits under the password, so it does not land between the two fields in tab order.',
  ],
};
