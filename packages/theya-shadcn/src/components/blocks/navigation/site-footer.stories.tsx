import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { SiteFooter } from './site-footer';
import { DEMO_FOOTER_COLUMNS } from './demo-data';
import { siteFooterGuidelines } from './site-footer.guidelines';

const meta: Meta<typeof SiteFooter> = {
  title: 'Patterns: Navigation/SiteFooter',
  component: SiteFooter,
  tags: ['autodocs'],
  parameters: {
    guidelines: siteFooterGuidelines,
    layout: 'fullscreen',
  },
  args: {
    appName: 'Aether',
    tagline: 'Galleries, prints and an archive for working photographers.',
    columns: DEMO_FOOTER_COLUMNS,
    contact: [
      { label: 'Support, 24/7', value: 'support@aether.photo', href: 'mailto:support@aether.photo' },
      { label: 'Sales', value: '+359 2 400 1234', href: 'tel:+35924001234' },
    ],
    status: { label: 'All systems operational', href: '#status', tone: 'success' },
    social: [
      { network: 'github', href: '#github' },
      { network: 'x', href: '#x' },
      { network: 'linkedin', href: '#linkedin' },
    ],
    legal: [
      { label: 'Terms', href: '#terms' },
      { label: 'Privacy', href: '#privacy' },
      { label: 'Cookies', href: '#cookies' },
    ],
    year: 2026,
  },
};
export default meta;
type Story = StoryObj<typeof SiteFooter>;

/** Contact and status up front, every column visible, legal links last. */
export const Default: Story = {
  render: function Render(args) {
    const [lang, setLang] = useState('en');
    return (
      <SiteFooter
        {...args}
        languages={[
          { value: 'en', label: 'English', country: 'GB' },
          { value: 'de', label: 'Deutsch', country: 'DE' },
          { value: 'bg', label: 'Български', country: 'BG' },
        ]}
        language={lang}
        onLanguageChange={setLang}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole('navigation', { name: 'Footer' });
    await expect(within(nav).getByRole('list', { name: 'Support' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'All systems operational' })).toHaveAttribute('href', '#status');
    await expect(canvas.getByRole('combobox', { name: 'Language' })).toHaveTextContent('EN');
    await expect(canvas.getByRole('link', { name: 'Aether on GitHub' })).toBeVisible();
  },
};

/** Only the link columns and legal links — no tagline, contact details, status, social icons or language picker — for smaller sites. */
export const Minimal: Story = {
  args: { contact: [], status: undefined, social: [], tagline: undefined },
};

/** The sign-up before anyone types: title and line at the start, the field and button at the end. */
export const NewsletterForm: Story = {
  args: {
    newsletter: {
      title: 'One useful email a month',
      description: 'New features, a reading list from the team, nothing else.',
      note: 'No spam. Unsubscribe in one click.',
    },
  },
};

/** A newsletter sign-up across the top. Type an address and submit: the thank-you replaces the form (and is read out). "fail@" shows the error state. */
export const WithNewsletter: Story = {
  args: {
    newsletter: {
      title: 'One useful email a month',
      description: 'New features, a reading list from the team, nothing else.',
      note: 'No spam. Unsubscribe in one click.',
      onSubscribe: async (email: string) => {
        await new Promise((r) => setTimeout(r, 400));
        if (email.startsWith('fail@')) throw new Error('This address bounced before. Check it and try again.');
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada@example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }));
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Thanks — check your inbox to confirm.'));
  },
};

/** The address is refused: the error shows under the field, is read out (status) and focus returns to the field. */
export const NewsletterError: Story = {
  args: WithNewsletter.args,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await userEvent.type(field, 'fail@example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }));
    const message = 'This address bounced before. Check it and try again.';
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent(message));
    await waitFor(() => expect(field).toHaveFocus());
    await expect(field).toHaveAccessibleDescription(expect.stringContaining(message));
    // The error goes under the row: the button stays level with the input (issue #130).
    const button = canvas.getByRole('button', { name: 'Subscribe' }).getBoundingClientRect();
    const input = field.getBoundingClientRect();
    if (button.left > input.right) {
      await expect(Math.abs(button.top - input.top)).toBeLessThanOrEqual(1);
      await expect(Math.abs(button.bottom - input.bottom)).toBeLessThanOrEqual(1);
    }
  },
};
