import { adjustStock } from '@/api/partApi'
import { MoneyField, SelectField, TextField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { quantityWithUnit } from '@/lib/format'
import { adjustmentSchema, openingSchema } from '@/schemas/stockSchema'

export function OpeningStockDialog({ part, onSaved, onClose }) {
  return (
    <FormDialog
      title="Add opening stock"
      description={`Stock of ${part.name} you already have before using this system.`}
      schema={openingSchema(part.unit)}
      values={{ quantity: '', unitCost: '' }}
      onSave={async ({ quantity, unitCost }) => {
        await adjustStock(part.id, { type: 'OPENING', quantityChange: quantity, unitCost })
        onSaved()
      }}
      onClose={onClose}
    >
      {(form) => (
        <>
          <TextField form={form} name="quantity" label="Quantity" inputMode="decimal" required autoFocus />
          <MoneyField form={form} name="unitCost" label="Buying price of one" hint="Used to calculate profit." required />
        </>
      )}
    </FormDialog>
  )
}

export function AdjustStockDialog({ part, onSaved, onClose }) {
  return (
    <FormDialog
      title="Adjust stock"
      description={`${part.name}: ${quantityWithUnit(part.stockQty, part.unit)} in stock now. Use this for damage, loss or a count correction.`}
      schema={adjustmentSchema(part.unit)}
      values={{ direction: 'OUT', quantity: '', reason: '' }}
      onSave={async ({ direction, quantity, reason }) => {
        await adjustStock(part.id, { type: 'ADJUSTMENT', quantityChange: direction === 'OUT' ? -quantity : quantity, reason })
        onSaved()
      }}
      onClose={onClose}
    >
      {(form) => (
        <>
          <SelectField form={form} name="direction" label="Change" options={{ OUT: 'Take out of stock', IN: 'Add to stock' }} required />
          <TextField form={form} name="quantity" label="Quantity" inputMode="decimal" required autoFocus />
          <TextField form={form} name="reason" label="Reason" required />
        </>
      )}
    </FormDialog>
  )
}
