import { createCustomer, updateCustomer } from '@/api/customerApi'
import { phone } from '@/lib/format'
import { toValues } from '@/lib/toValues'
import { customerSchema } from '@/schemas/customerSchema'
import { ActiveField } from './ActiveField'
import { TextAreaField, TextField } from './fields'
import { FormDialog } from './FormDialog'

const NEW = { name: '', phone: '', address: '', notes: '', active: 'true' }

export function CustomerDialog({ customer, onSaved, onClose }) {
  const values = toValues(NEW, customer)
  return (
    <FormDialog
      title={customer ? 'Edit customer' : 'Add customer'}
      schema={customerSchema}
      values={{ ...values, phone: phone(values.phone) }}
      onSave={async (data) => onSaved(customer ? await updateCustomer(customer.id, data) : await createCustomer(data))}
      onClose={onClose}
    >
      {(form) => (
        <>
          <TextField form={form} name="name" label="Name" required autoFocus />
          <TextField form={form} name="phone" label="Phone" inputMode="tel" placeholder="077 123 4567" required />
          <TextField form={form} name="address" label="Address" />
          <TextAreaField form={form} name="notes" label="Notes" rows={2} />
          <ActiveField form={form} record={customer} />
        </>
      )}
    </FormDialog>
  )
}
