import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { getCustomer } from '@/api/customerApi'
import { createJob } from '@/api/jobApi'
import { CustomerDialog } from '@/components/common/CustomerDialog'
import { CustomerPicker } from '@/components/common/CustomerPicker'
import { FormError } from '@/components/common/FormError'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { useSaveForm } from '@/hooks/useSaveForm'
import { phone } from '@/lib/format'
import { jobDetailsSchema } from '@/schemas/jobSchema'
import { JobFields } from './components/JobFields'
import { VehicleChoice } from './components/VehicleChoice'

export function NewJobPage() {
  const navigate = useNavigate()
  const [query] = useSearchParams()
  const [customerId, setCustomerId] = useState(query.get('customer'))
  const [chosenId, setChosenId] = useState(null)
  const [adding, setAdding] = useState(false)
  const [missing, setMissing] = useState(null)
  const source = useLoad(`job-customer:${customerId}`, async () => (customerId ? getCustomer(customerId) : null))
  const customer = customerId ? source.data : null
  const vehicles = customer?.vehicles.filter((vehicle) => vehicle.active) ?? []
  // Most customers have one three-wheeler, so it is already chosen.
  const vehicleId = chosenId ?? (vehicles.length === 1 ? vehicles[0].id : null)

  const { form, submit, saving, formError } = useSaveForm({
    schema: jobDetailsSchema,
    values: { problem: '', meterReading: '', mechanicName: '', notes: '' },
    onSave: async (details) => {
      if (!customer || !vehicleId) return
      const job = await createJob({ ...details, customerId: customer.id, vehicleId })
      toast.success(`${job.jobNo} created.`)
      navigate(`/jobs/${job.id}`)
    },
  })

  const choose = (id) => {
    setCustomerId(id)
    setChosenId(null)
    setMissing(null)
  }

  return (
    <form
      noValidate
      className="max-w-3xl"
      onSubmit={(event) => {
        setMissing(!customer ? 'Choose a customer.' : !vehicleId ? 'Choose a three-wheeler.' : null)
        submit(event)
      }}
    >
      <PageHeader title="New repair job" back={{ to: '/jobs', label: 'Repair jobs' }} />
      <div className="grid gap-5">
        <FormError message={missing ?? formError ?? source.error?.message} />
        <Panel
          title="Customer and three-wheeler"
          className="overflow-visible"
          padded
          actions={
            !customer && (
              <Button type="button" variant="outline" size="sm" onClick={() => setAdding(true)}>
                <Plus /> New customer
              </Button>
            )
          }
        >
          {customer ? (
            <div className="grid gap-4">
              <div className="flex items-start justify-between gap-2">
                <p>
                  <span className="font-medium">{customer.name}</span>
                  <br />
                  <span className="text-sm text-muted-foreground">{phone(customer.phone)}</span>
                </p>
                <Button type="button" variant="outline" size="sm" onClick={() => choose(null)}>
                  Change
                </Button>
              </div>
              <VehicleChoice
                customer={customer}
                vehicles={vehicles}
                value={vehicleId}
                onChange={(id) => {
                  setChosenId(id)
                  setMissing(null)
                }}
                onAdded={(vehicle) => {
                  setChosenId(vehicle.id)
                  setMissing(null)
                  source.reload()
                }}
              />
            </div>
          ) : (
            <CustomerPicker onPick={(picked) => choose(picked.id)} autoFocus large />
          )}
        </Panel>
        <Panel title="Work" padded>
          <div className="grid gap-4">
            <JobFields form={form} />
          </div>
        </Panel>
        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={saving}>
            {saving ? 'Saving…' : 'Create job'}
          </Button>
        </div>
      </div>
      {adding && (
        <CustomerDialog
          onSaved={(saved) => {
            setAdding(false)
            choose(saved.id)
          }}
          onClose={() => setAdding(false)}
        />
      )}
    </form>
  )
}
