import type { Meta, StoryObj } from '@storybook/react';
import { InfoCircle, WarningCircle } from 'iconoir-react';
import { Alert, AlertActions, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { Link } from '../components/ui/link';
import { Radio, RadioGroup } from '../components/ui/radio';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Switch } from '../components/ui/switch';
import { TextField } from '../components/ui/text-field';

/**
 * The focus ring on the main controls. Press Tab to walk through them. Theya
 * draws a soft 4px halo; a theme can draw a solid line with a gap instead
 * (`focusRing` in its profile). Switch Brand to compare: Ash has the solid ring.
 */
const meta: Meta = {
  title: 'Design System/Focus ring',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

const APPEARANCES = ['filled', 'tonal', 'outlined', 'ghost'] as const;
const label = { filled: 'Filled', tonal: 'Tonal', outlined: 'Outlined', ghost: 'Ghost' };

/** Buttons, fields, selection controls, links, alerts and a card, on the surfaces they sit on. */
export const Controls: Story = {
  render: () => (
    <div className="grid max-w-[880px] grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-2">
      <div className="flex flex-col items-start gap-6">
        <div className="flex flex-wrap gap-4">
          {APPEARANCES.map((a) => (
            <Button key={a} appearance={a} tone="primary">
              {label[a]}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <Button tone="danger">Delete</Button>
          <Button tone="success">Approve</Button>
          <Button tone="warning">Pause</Button>
        </div>
        <TextField label="Full name" defaultValue="Dawn Ellery" widthSize="lg" />
        <TextField label="Email" defaultValue="dawn@" error="Add the domain after the @, e.g. example.com." widthSize="lg" />
        <div className="flex max-w-full flex-col gap-1">
          <Label htmlFor="focus-ring-select">Studio</Label>
          <Select defaultValue="selene">
            <SelectTrigger id="focus-ring-select" widthSize="lg">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="selene">Selene Weddings</SelectItem>
              <SelectItem value="eos">Eos Portraits</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Link href="#focus-ring">Read about client portals</Link>
      </div>
      <div className="flex flex-col gap-6">
        <RadioGroup defaultValue="yearly" aria-label="Billing" className="flex flex-col gap-3">
          <Radio value="monthly" label="Monthly" />
          <Radio value="yearly" label="Yearly" />
        </RadioGroup>
        <Checkbox label="Send me a copy" defaultChecked />
        <Checkbox label="Keep the originals" />
        <Switch label="Client portal" defaultChecked />
        <Alert tone="info">
          <InfoCircle />
          <div>
            <AlertTitle>Scheduled maintenance</AlertTitle>
            <AlertDescription>Portals are read-only from 02:00 to 02:30 UTC.</AlertDescription>
            <AlertActions>
              <Button size="sm" appearance="outlined">
                See details
              </Button>
            </AlertActions>
          </div>
        </Alert>
        <Alert tone="danger">
          <WarningCircle />
          <div>
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>Check the card details or use another card.</AlertDescription>
            <AlertActions>
              <Button size="sm" appearance="outlined" tone="danger">
                Update card
              </Button>
            </AlertActions>
          </div>
        </Alert>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Gallery details</CardTitle>
              <CardDescription>Client portal and studio for this gallery.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Button appearance="tonal">Open gallery</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  ),
};
