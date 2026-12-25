import { useWatch } from 'react-hook-form'
import { getPart } from '@/api/partApi'
import { DiscountInput } from '@/components/common/DiscountInput'
import { TextField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { useDiscountLimit } from '@/hooks/useDiscountLimit'
import { useLoad } from '@/hooks/useLoad'
import { partLine } from '@/lib/bill'
import { money, quantityWithUnit } from '@/lib/format'
import { UNITS } from '@/lib/labels'
import { toField } from '@/schemas/common'
import { jobPartSchema } from '@/schemas/jobSchema'

function PartFields({ form, unit, cost, limit }) {
  const values = useWatch({ control: form.control })
  const line = partLine({ ...values, cost })
  return (
    <>
      <TextField form={form} name="quantity" label={`Quantity (${UNITS[unit].toLowerCase()})`} inputMode="decimal" autoComplete="off" required autoFocus />
      <div className="grid gap-1.5">
        <p className="text-sm font-medium">
          Discount <span className="font-normal text-muted-foreground">{limit === null ? '(optional)' : `(optional, up to ${limit}%)`}</span>
        </p>
        <DiscountInput form={form} label="Discount" />
        {line.belowCost && <p className="text-xs font-medium text-warning">Warning: this is below the buying price.</p>}
      </div>
      <p className="flex items-baseline justify-between border-t pt-3">
        <span>Total</span>
        <span className="font-heading text-2xl font-bold">{money(line.net)}</span>
      </p>
    </>
  )
}

/** Give `line` to change a part on the job, or only `part` to add one. */
export function JobPartDialog({ part, line, onSave, onClose }) {
  const limit = useDiscountLimit()
  const latest = useLoad(`job-part:${part.id}`, () => getPart(part.id)).data
  const available = latest ? Number(latest.stockQty) + Number(line?.quantity ?? 0) : null
  // A part already on the job keeps the price it was added with.
  const price = Number(line?.unitPrice ?? part.sellingPrice)
  return (
    <FormDialog
      title={part.name}
      description={`${money(price)} each. ${available === null ? 'Checking the stock…' : `${quantityWithUnit(available, part.unit)} available.`}`}
      schema={jobPartSchema(limit, available)}
      values={{
        partId: part.id,
        unit: part.unit,
        price,
        quantity: toField(line?.quantity ?? 1),
        discountType: line?.discountType ?? 'AMOUNT',
        discountValue: toField(line?.discountValue),
      }}
      submitLabel={line ? 'Save' : 'Add to job'}
      onSave={({ quantity, discountType, discountValue }) => onSave({ quantity, discountType: discountValue ? discountType : null, discountValue: discountValue || null })}
      onClose={onClose}
    >
      {(form) => <PartFields form={form} unit={part.unit} cost={latest?.averageCost} limit={limit} />}
    </FormDialog>
  )
}
