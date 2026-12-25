import { useId } from 'react'
import { createPart, getPartCategories, updatePart } from '@/api/partApi'
import { ActiveField } from '@/components/common/ActiveField'
import { MoneyField, SelectField, TextField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { useLoad } from '@/hooks/useLoad'
import { UNITS } from '@/lib/labels'
import { toValues } from '@/lib/toValues'
import { partSchema } from '@/schemas/partSchema'

const NEW = { partNo: '', barcode: '', name: '', category: '', brand: '', unit: 'PIECE', sellingPrice: '', lowStockLevel: '', location: '', active: 'true' }

export function PartDialog({ part, onSaved, onClose }) {
  const categories = useLoad('categories', getPartCategories)
  const listId = useId()
  return (
    <FormDialog
      wide
      title={part ? 'Edit spare part' : 'Add spare part'}
      description={part ? undefined : 'Add the stock afterwards, as opening stock or a purchase.'}
      schema={partSchema}
      values={toValues(NEW, part)}
      onSave={async (data) => onSaved(part ? await updatePart(part.id, data) : await createPart(data))}
      onClose={onClose}
    >
      {(form) => (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField form={form} name="name" label="Part name" className="sm:col-span-2" required autoFocus />
          <TextField form={form} name="partNo" label="Part number" required />
          <TextField
            form={form}
            name="barcode"
            label="Barcode"
            hint="Click here and scan the part."
            // A scanner presses Enter after the code. That must not save the form.
            onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
          />
          <MoneyField form={form} name="sellingPrice" label="Selling price" required />
          <SelectField form={form} name="unit" label="Unit" options={UNITS} required />
          <TextField form={form} name="lowStockLevel" label="Low-stock level" inputMode="decimal" hint="A warning appears at this quantity or below." required />
          <TextField form={form} name="location" label="Shelf location" />
          <TextField form={form} name="category" label="Category" list={listId} />
          <TextField form={form} name="brand" label="Brand" />
          <ActiveField form={form} record={part} />
          <datalist id={listId}>
            {categories.data?.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </div>
      )}
    </FormDialog>
  )
}
