// Fixture for check-product-ui: the same form done right, no findings (issue #198).
import { Button, Checkbox, Link, Radio, RadioGroup, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@theya/shadcn';

const COUNTRIES = ['Bulgaria', 'Georgia', 'Germany', 'France', 'Spain', 'Italy', 'Greece', 'Portugal'];

export function BillingForm() {
  return (
    <>
      <form>
        <RadioGroup aria-label="Billing period">
          <Radio value="m" label="Monthly" />
          <Radio value="y" label="Yearly" />
        </RadioGroup>
        <Select>
          <SelectTrigger widthSize="fit" fitOptions={COUNTRIES} aria-label="Country">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {COUNTRIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Checkbox label="Send invoices by email" />
        <Link href="/billing/history">Billing history</Link>
        <Button type="submit">Save</Button>
      </form>
      {/* Outside a form: applies at once, so a switch is right. */}
      <Switch label="Dark mode" />
    </>
  );
}
