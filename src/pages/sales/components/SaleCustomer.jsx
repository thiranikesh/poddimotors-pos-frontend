import { Plus } from 'lucide-react'
import { useState } from 'react'
import { CustomerDialog } from '@/components/common/CustomerDialog'
import { CustomerPicker } from '@/components/common/CustomerPicker'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { phone } from '@/lib/format'

/** Choosing a customer is optional. */
export function SaleCustomer({ customer, onChange }) {
  const [adding, setAdding] = useState(false)
  return (
    <Panel
      title="Customer"
      className="overflow-visible"
      padded
      actions={
        !customer && (
          <Button type="button" variant="outline" size="sm" onClick={() => setAdding(true)}>
            <Plus /> New
          </Button>
        )
      }
    >
      {customer ? (
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium">{customer.name}</p>
            <p className="text-sm text-muted-foreground">{phone(customer.phone)}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => onChange(null)}>
            Remove
          </Button>
        </div>
      ) : (
        <>
          <CustomerPicker onPick={onChange} placeholder="Name or phone" />
          <p className="mt-2 text-xs text-muted-foreground">Leave empty for a walk-in customer.</p>
        </>
      )}
      {adding && (
        <CustomerDialog
          onSaved={(saved) => {
            onChange(saved)
            setAdding(false)
          }}
          onClose={() => setAdding(false)}
        />
      )}
    </Panel>
  )
}
