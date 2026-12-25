import { useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { isNumber, subtractMoney, toNumber } from '@/lib/bill'
import { money } from '@/lib/format'
import { paymentSchema } from '@/schemas/saleSchema'
import { MoneyField } from './fields'
import { FormDialog } from './FormDialog'

/** The exact amount, then the amounts a customer is likely to hand over. */
const suggestions = (total) => [...new Set([total, ...[100, 500, 1000, 5000].map((note) => Math.ceil(total / note) * note)])].slice(0, 4)

function Cash({ form, total }) {
  const cash = useWatch({ control: form.control, name: 'cashReceived' })
  const change = subtractMoney(toNumber(cash), total)
  const enough = isNumber(cash) && change >= 0
  return (
    <>
      <div className="rounded-lg bg-ink px-4 py-3 text-white">
        <p className="text-sm text-zinc-300">Total to pay</p>
        <p className="font-heading text-4xl font-bold text-brand">{money(total)}</p>
      </div>
      <MoneyField form={form} name="cashReceived" label="Cash received" required autoFocus />
      <div className="flex flex-wrap gap-2">
        {suggestions(total).map((value) => (
          <Button key={value} type="button" variant="outline" onClick={() => form.setValue('cashReceived', String(value), { shouldValidate: true })}>
            {value === total ? 'Exact amount' : money(value)}
          </Button>
        ))}
      </div>
      <p className="flex items-baseline justify-between border-t pt-3" aria-live="polite">
        <span>Change</span>
        <span className="font-heading text-3xl font-bold">{enough ? money(change) : '-'}</span>
      </p>
    </>
  )
}

/** Payment is cash only, and always the full amount. */
export function PaymentDialog({ total, onPay, onClose }) {
  return (
    <FormDialog
      title="Take payment"
      description="Enter the cash from the customer."
      schema={paymentSchema(total)}
      values={{ cashReceived: '' }}
      submitLabel="Finish and save bill"
      onSave={({ cashReceived }) => onPay(cashReceived)}
      onClose={onClose}
    >
      {(form) => <Cash form={form} total={total} />}
    </FormDialog>
  )
}
