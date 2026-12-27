import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { Pause, Play } from 'iconoir-react';
import { Button } from '../../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { ArcStage } from './arc-stage';
import { arcStageGuidelines } from './arc-stage.guidelines';

const meta: Meta<typeof ArcStage> = {
  title: 'Patterns: Landing/ArcStage',
  component: ArcStage,
  tags: ['autodocs'],
  parameters: { guidelines: arcStageGuidelines, layout: 'padded' },
  argTypes: { items: { control: false } },
};
export default meta;
type Story = StoryObj<typeof ArcStage>;

/** A plate: a cut-out top-down photo with transparency (Maria 22.12). */
function Plate({ name, src }: { name: string; src: string }) {
  return <img src={`asset-examples/photos/${src}.webp`} alt={name} className="size-full object-contain drop-shadow-[0_8px_12px_rgb(40_30_10_/_0.25)]" />;
}

const MENUS = [
  { id: 'light', label: 'Light', note: 'Small plates for a quiet evening.', plate: <Plate name="Chicken meatballs, mashed potato and carrots" src="plate-cutout-meatballs" /> },
  { id: 'weekday', label: 'Weekday', note: 'On the table in half an hour.', plate: <Plate name="Chicken in a creamy sauce, rice and broccoli" src="plate-cutout-chicken-rice" /> },
  { id: 'weekend', label: 'Weekend', note: 'A longer recipe, worth the wait.', plate: <Plate name="Salmon with tomatoes and spinach" src="plate-cutout-salmon" /> },
];

/**
 * Chips drive the plate, the plate moves on
 * by itself every 7 s, and one round button pauses it. Each plate comes in
 * past the top, turns 120° as it travels and rests at −60°.
 */
export const WithStageChips: Story = {
  name: 'With chips',
  args: { label: 'Dishes by menu', autoplay: 7000 },
  render: function Render(args) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    return (
      <div className="mx-auto flex max-w-[28rem] flex-col gap-4">
        <ArcStage {...args} items={MENUS.map((s) => s.plate)} index={index} onIndexChange={setIndex} paused={paused} />
        {/* Tabs need panels: each menu's panel is its one-line note. */}
        <Tabs value={MENUS[index].id} onValueChange={(v) => setIndex(MENUS.findIndex((s) => s.id === v))} className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <TabsList variant="chips" aria-label="Menu" className="min-w-0 flex-1">
              {MENUS.map((s) => (
                <TabsTrigger key={s.id} value={s.id}>
                  {s.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <Button appearance="tonal" iconOnly aria-label="Pause the dishes" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
              {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
            </Button>
          </div>
          {MENUS.map((s) => (
            <TabsContent key={s.id} value={s.id} className="m-0 font-body text-body-m text-[var(--color-text-text-subtle)]">
              {s.note}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('img', { name: 'Chicken meatballs, mashed potato and carrots' })).toBeVisible();
    await userEvent.click(c.getByRole('tab', { name: 'Weekend' }));
    // Only the shown plate is exposed.
    await waitFor(() => expect(c.getByRole('img', { name: 'Salmon with tomatoes and spinach' })).toBeInTheDocument());
    await expect(c.queryByRole('img', { name: 'Chicken meatballs, mashed potato and carrots' })).toBeNull();
  },
};

/** The arc around the bottom start corner (a hero with its picture on the left). */
export const BottomStart: Story = {
  args: { label: 'Dishes by menu', corner: 'bottom-start', items: MENUS.map((s) => s.plate), defaultIndex: 1 },
};
