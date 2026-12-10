import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { ActivityHistory } from './activity-history';
import { activityHistoryGuidelines } from './activity-history.guidelines';
import { testOnly } from '../../lib/test-only';

const meta: Meta<typeof ActivityHistory> = {
  title: 'Patterns: App/ActivityHistory',
  component: ActivityHistory,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    guidelines: activityHistoryGuidelines,
    docs: {
      description: {
        component:
          'Who did what, and when: an activity feed with search, filters by category and date, and an empty state that tells a filtered result from no events at all.',
      },
    },
  },
  argTypes: {
    title: { description: 'Section heading.' },
    description: { description: 'Supporting copy under the title.' },
    events: { control: false, description: 'The events, newest first. Defaults to a seeded feed.' },
    categories: { control: false, description: 'Category facet options for the filter.' },
    loading: { description: 'Shows a loading skeleton instead of the event list.' },
    searchPlaceholder: { description: 'Placeholder for the search input.' },
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof ActivityHistory>;

/** Search, the category facet and the date range narrow the feed together; clearing puts focus back in search. */
export const Default: Story = {};

/** `loading` shows placeholder rows in place of the events, and the status line reads "Loading events…". */
export const Loading: Story = { args: { loading: true } };

/** No events at all: the "nothing yet" state, not the "no matches" one, and no clear button. */
export const Empty: Story = { args: { events: [] } };

/** Interaction test for Default, kept apart so Default opens untouched. */
export const TestInteractions: Story = {
  play: testOnly(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('searchbox', { name: 'Search events by actor, action or target' });
    await expect(canvas.getByText('8')).toBeVisible();

    await userEvent.type(search, 'Ian');
    await waitFor(() => expect(canvas.getAllByRole('row')).toHaveLength(3));
    await expect(canvas.getByText('events match your filters')).toBeVisible();

    await userEvent.clear(search);
    await userEvent.type(search, 'zzz');
    await expect(await canvas.findByText('No events match your filters')).toBeVisible();

    const clears = canvas.getAllByRole('button', { name: 'Clear filters' });
    await userEvent.click(clears[clears.length - 1]);
    await waitFor(() => expect(search).toHaveFocus());
    await expect(search).toHaveValue('');
    await expect(canvas.queryByRole('button', { name: 'Clear filters' })).toBeNull();
  }),
};
