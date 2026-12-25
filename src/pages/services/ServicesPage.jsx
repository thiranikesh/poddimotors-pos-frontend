import { Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { createService, getServices, updateService } from '@/api/serviceApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { ActiveField } from '@/components/common/ActiveField'
import { DataTable } from '@/components/common/DataTable'
import { MoneyField, TextField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { money } from '@/lib/format'
import { toValues } from '@/lib/toValues'
import { serviceSchema } from '@/schemas/serviceSchema'

const NEW = { name: '', standardPrice: '', active: 'true' }

export function ServicesPage() {
  const services = useLoad('services', () => getServices({ includeInactive: true }))
  const [dialog, setDialog] = useState(null)
  const service = dialog?.service
  const columns = [
    { header: 'Service', cell: (s) => <span className="font-medium">{s.name}</span> },
    { header: 'Standard price', align: 'right', cell: (s) => money(s.standardPrice) },
    { header: 'Status', cell: (s) => <ActiveBadge active={s.active} /> },
    {
      header: 'Actions',
      hideHeader: true,
      align: 'right',
      cell: (s) => (
        <Button variant="outline" size="sm" onClick={() => setDialog({ service: s })}>
          Edit
        </Button>
      ),
    },
  ]
  return (
    <>
      <PageHeader title="Services" description="Repair work and its standard price. The price can be changed on each job.">
        <Button onClick={() => setDialog({})}>
          <Plus /> Add service
        </Button>
      </PageHeader>
      <Panel>
        <DataTable source={services} columns={columns} empty={{ title: 'No services yet', children: 'Add the work you do, such as Full service or Brake repair.' }} />
      </Panel>
      {dialog && (
        <FormDialog
          title={service ? 'Edit service' : 'Add service'}
          schema={serviceSchema}
          values={toValues(NEW, service)}
          onSave={async (data) => {
            await (service ? updateService(service.id, data) : createService(data))
            toast.success('Service saved.')
            setDialog(null)
            services.reload()
          }}
          onClose={() => setDialog(null)}
        >
          {(form) => (
            <>
              <TextField form={form} name="name" label="Service name" required autoFocus />
              <MoneyField form={form} name="standardPrice" label="Standard price" hint="A new price does not change old jobs or bills." required />
              <ActiveField form={form} record={service} />
            </>
          )}
        </FormDialog>
      )}
    </>
  )
}
