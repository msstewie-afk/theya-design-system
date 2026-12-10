import type { Meta, StoryObj } from '@storybook/react';
import { Message } from './message';
import { Avatar, AvatarFallback } from './avatar';
import { Attachment } from './attachment';
import { messageGuidelines } from './message.guidelines';

/**
 * Message — one chat/assistant bubble. `received` = left + muted; `sent` =
 * right + primary. Pass `avatar`/`author`/`timestamp`; the body is
 * `children`, so a message can hold text, an `Attachment`, or any content.
 * Group messages inside a Chat transcript; keep the running author/timestamp
 * light (omit on consecutive messages from the same sender).
 */
const meta: Meta<typeof Message> = {
  title: 'AI & Chat/Message',
  component: Message,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          "One turn in a conversation: received on the left, sent on the right, with an author and time when they help. The body can hold text, an attachment or any content.",
      },
    },
    guidelines: messageGuidelines, layout: 'padded',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['received', 'sent'], description: 'Message direction.' },
    appearance: { control: 'inline-radio', options: ['filled', 'tonal'], description: 'Only affects variant="sent": filled (solid primary) or tonal (primary-subtle).' },
    avatar: { control: false, description: 'Leading Avatar (usually shown on received messages).' },
    author: { control: 'text', description: 'Sender name shown above the bubble.' },
    timestamp: { control: 'text', description: 'Time label shown beside the author.' },
  },
};

export default meta;
type Story = StoryObj<typeof Message>;

const botAvatar = (
  <Avatar className="size-8">
    <AvatarFallback className="bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-text-text-link-on-tonal)] text-body-xs">AI</AvatarFallback>
  </Avatar>
);

/** A received message with an avatar, author and timestamp. */
export const Default: Story = {
  render: () => (
    <div className="max-w-xl">
      <Message avatar={botAvatar} author="Assistant" timestamp="9:32 AM">
        I can help you set up a new client portal. Which studio should it belong to?
      </Message>
    </div>
  ),
};

/** A short exchange: received then sent. */
export const Conversation: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-4">
      <Message avatar={botAvatar} author="Assistant" timestamp="9:32 AM">
        I can help you set up a new client portal. Which studio should it belong to?
      </Message>
      <Message variant="sent" timestamp="9:33 AM">
        Selene Weddings, it’s for the Okafor wedding.
      </Message>
      <Message avatar={botAvatar}>Got it. I will create it under Selene Weddings now.</Message>
    </div>
  ),
};

/**
 * A message carrying an attachment above its text. Uses `tone="tonal"`
 * (light primary-subtle bubble) rather than the default `filled` (solid
 * primary) — Attachment's own name/size text and icon are hardcoded to the
 * ink-on-surface tokens, so they only read correctly on a light bubble;
 * `filled`'s solid primary fill would need an -on-primary override instead.
 */
export const FileInMessage: Story = {
  name: 'File in message',
  render: () => (
    <div className="max-w-xl">
      <Message variant="sent" appearance="tonal" timestamp="10:04 AM">
        <div className="flex flex-col gap-2">
          <Attachment name="export-log.txt" size={18400} />
          <span>Here is the log from the failed export.</span>
        </div>
      </Message>
    </div>
  ),
};

/** `tone="tonal"` vs the default `filled` for a sent bubble — softer for a long transcript. */
export const Tone: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col items-end gap-2">
      <Message variant="sent" appearance="filled" timestamp="9:33 AM">
        Filled (default) — solid primary.
      </Message>
      <Message variant="sent" appearance="tonal" timestamp="9:33 AM">
        Tonal — lighter primary-subtle.
      </Message>
    </div>
  ),
};

const userAvatar = (
  <Avatar className="size-8">
    <AvatarFallback className="bg-[var(--color-bg-primary-bg-primary-subtle)] text-[var(--color-text-text-link-on-tonal)] text-body-xs">MS</AvatarFallback>
  </Avatar>
);

/** Driven by the Controls: direction, appearance (sent only), author, time and text. The avatar follows the direction. */
export const Playground: Story = {
  args: {
    variant: 'received',
    appearance: 'filled',
    author: 'Assistant',
    timestamp: '9:32 AM',
    children: 'I can help you set up a new client portal. Which studio should it belong to?',
  },
  render: (args) => (
    <div className="max-w-xl">
      <Message {...args} avatar={args.variant === 'sent' ? userAvatar : botAvatar} />
    </div>
  ),
};
