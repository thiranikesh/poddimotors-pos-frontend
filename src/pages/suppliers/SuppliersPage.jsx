import { Plus, Store } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { createSupplier, getSuppliers, updateSupplier } from '@/api/supplierApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { ActiveField } from '@/components/common/ActiveField'
import { DataTable } from '@/components/common/DataTable'
import { TextAreaField, TextField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { toValues } from '@/lib/toValues'
import { supplierSchema } from '@/schemas/supplierSchema'

const NEW = { name: '', phone: '', address: '', notes: '', active: 'true' }

export function SuppliersPage() {
  const suppliers = useLoad('suppliers', getSuppliers)
  const [dialog, setDialog] = useState(null)
  const supplier = dialog?.supplier
  const columns = [
    { header: 'Supplier', cell: (s) => <span className="font-medium">{s.name}</span> },
    { header: 'Phone', cell: (s) => s.phone ?? '-' },
    { header: 'Address', cell: (s) => s.address ?? '-', className: 'max-w-72 truncate' },
    { header: 'Status', cell: (s) => <ActiveBadge active={s.active} /> },
    {
      header: 'Actions',
      hideHeader: true,
      align: 'right',
      cell: (s) => (
        <Button variant="outline" size="sm" onClick={() => setDialog({ supplier: s })}>
          Edit
        </Button>
      ),
    },
  ]
  return (
    <>
      <PageHeader title="Suppliers" description="Shops and companies you buy spare parts from.">
        <Button onClick={() => setDialog({})}>
          <Plus /> Add supplier
        </Button>
      </PageHeader>
      <Panel>
        <DataTable source={suppliers} columns={columns} empty={{ icon: Store, title: 'No suppliers yet' }} />
      </Panel>
      {dialog && (
        <FormDialog
          title={supplier ? 'Edit supplier' : 'Add supplier'}
          schema={supplierSchema}
          values={toValues(NEW, supplier)}
          onSave={async (data) => {
            await (supplier ? updateSupplier(supplier.id, data) : createSupplier(data))
            toast.success('Supplier saved.')
            setDialog(null)
            suppliers.reload()
          }}
          onClose={() => setDialog(null)}
        >
          {(form) => (
            <>
              <TextField form={form} name="name" label="Supplier name" required autoFocus />
              <TextField form={form} name="phone" label="Phone" inputMode="tel" />
              <TextField form={form} name="address" label="Address" />
              <TextAreaField form={form} name="notes" label="Notes" rows={2} />
              <ActiveField form={form} record={supplier} />
            </>
          )}
        </FormDialog>
      )}
    </>
  )
}
