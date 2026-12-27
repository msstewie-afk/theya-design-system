// Fixture for check-product-ui: every block below breaks one rule (issue #198).
import { Button, Checkbox, Combobox, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@theya/shadcn';

const PLANS = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'business', label: 'Business' },
];

export function BillingForm({ navigate }: { navigate: (to: string) => void }) {
  return (
    <form>
      {/* select-short-list + field-width-fit */}
      <Select>
        <SelectTrigger className="w-full" aria-label="Billing period">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="m">Monthly</SelectItem>
          <SelectItem value="y">Yearly</SelectItem>
        </SelectContent>
      </Select>
      {/* select-short-list + field-width-fit (Combobox) */}
      <Combobox options={PLANS} aria-label="Plan" />
      {/* switch-in-saved-form */}
      <Switch label="Send invoices by email" />
      {/* control-needs-name */}
      <Checkbox />
      {/* link-not-button */}
      <Button onClick={() => navigate('/billing/history')}>Billing history</Button>
      {/* no-custom-control */}
      <input type="checkbox" />
      <div role="switch" aria-checked="false" />
      <div onClick={() => {}}>Pick</div>
      <button type="submit">Save</button>
    </form>
  );
}
