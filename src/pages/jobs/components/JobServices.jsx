import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useWatch } from 'react-hook-form'
import { addJobService, removeJobService, updateJobService } from '@/api/jobApi'
import { getServices } from '@/api/serviceApi'
import { MoneyField, SelectField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { money } from '@/lib/format'
import { jobServiceSchema } from '@/schemas/jobSchema'

function ServiceFields({ form, services, line }) {
  const serviceId = useWatch({ control: form.control, name: 'serviceId' })
  const previous = useRef(serviceId)
  useEffect(() => {
    if (previous.current === serviceId) return
    previous.current = serviceId
    const service = services.find((s) => String(s.id) === serviceId)
    if (service) form.setValue('price', String(service.standardPrice), { shouldValidate: true })
  }, [serviceId, services, form])
  return (
    <>
      {!line && (
        <SelectField
          form={form}
          name="serviceId"
          label="Service"
          options={Object.fromEntries(services.map((s) => [String(s.id), s.name]))}
          hint={services.length === 0 ? 'An Admin must first add services on the Services page.' : undefined}
          required
        />
      )}
      <MoneyField form={form} name="price" label="Price for this job" hint="Starts with the standard price." required autoFocus={Boolean(line)} />
    </>
  )
}

export function JobServices({ job, canChange, change }) {
  const services = useLoad('job-service-list', getServices)
  const [dialog, setDialog] = useState(null)
  const line = dialog?.line
  return (
    <Panel
      title="Services"
      actions={
        canChange && (
          <Button variant="outline" size="sm" onClick={() => setDialog({})} disabled={!services.data}>
            <Plus /> Add service
          </Button>
        )
      }
    >
      {job.services.length === 0 ? (
        <p className="p-4 text-sm text-muted-foreground">No services added.</p>
      ) : (
        <ul className="divide-y">
          {job.services.map((service) => (
            <li key={service.id} className="flex min-h-13 items-center gap-2 px-4 py-2">
              <span className="flex-1 font-medium">{service.description}</span>
              <span>{money(service.price)}</span>
              {canChange && (
                <>
                  <Button variant="ghost" size="icon" aria-label={`Change price of ${service.description}`} onClick={() => setDialog({ line: service })}>
                    <Pencil />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label={`Remove ${service.description}`} onClick={() => change.now(() => removeJobService(job.id, service.id))}>
                    <Trash2 />
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {dialog && (
        <FormDialog
          title={line ? line.description : 'Add service'}
          schema={jobServiceSchema}
          values={{ serviceId: line ? String(line.serviceId) : '', price: line ? String(line.price) : '' }}
          submitLabel={line ? 'Save price' : 'Add service'}
          onSave={async ({ serviceId, price }) => {
            change.show(await (line ? updateJobService(job.id, line.id, { price }) : addJobService(job.id, { serviceId: Number(serviceId), price })))
            setDialog(null)
          }}
          onClose={() => setDialog(null)}
        >
          {(form) => <ServiceFields form={form} services={services.data ?? []} line={line} />}
        </FormDialog>
      )}
    </Panel>
  )
}
