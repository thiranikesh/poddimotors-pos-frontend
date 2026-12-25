import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { toast } from 'sonner'
import { changeJobStatus, getJob, updateJob } from '@/api/jobApi'
import { Details } from '@/components/common/Details'
import { ErrorState } from '@/components/common/ErrorState'
import { FormDialog } from '@/components/common/FormDialog'
import { JobStatus } from '@/components/common/JobStatus'
import { PageHeader } from '@/components/common/PageHeader'
import { PageLoader } from '@/components/common/PageLoader'
import { Panel } from '@/components/common/Panel'
import { ReasonDialog } from '@/components/common/ReasonDialog'
import { TotalsList } from '@/components/common/TotalsList'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useLoad } from '@/hooks/useLoad'
import { useStockChanged } from '@/hooks/useStockChanged'
import { dateTime, money, phone, quantity, quantityWithUnit } from '@/lib/format'
import { toField } from '@/schemas/common'
import { jobDetailsSchema } from '@/schemas/jobSchema'
import { JobActions } from './components/JobActions'
import { JobFields } from './components/JobFields'
import { JobHistory } from './components/JobHistory'
import { JobParts } from './components/JobParts'
import { JobServices } from './components/JobServices'

const link = 'underline underline-offset-4'

export function JobPage() {
  const { id } = useParams()
  const { isAdmin } = useAuth()
  const source = useLoad(`job:${id}`, () => getJob(id))
  const stockChanged = useStockChanged()
  const [dialog, setDialog] = useState(null)
  const [busy, setBusy] = useState(false)
  const job = source.data
  if (source.error && !job) return <ErrorState error={source.error} onRetry={source.reload} />
  if (!job) return <PageLoader />

  const show = (next) => {
    source.setData(next)
    stockChanged()
    next.lowStockWarnings?.forEach((part) => toast.warning(`${part.partName} is running low: ${quantityWithUnit(part.remainingQty, part.unit)} left.`))
  }
  /** Every part of this page changes the job in one of these ways. */
  const change = {
    busy,
    show,
    reload: source.reload,
    now: async (action, message) => {
      setBusy(true)
      try {
        show(await action())
        if (message) toast.success(message)
      } catch (error) {
        toast.error(error.message)
        source.reload()
      } finally {
        setBusy(false)
      }
    },
  }

  const isPaid = Boolean(job.invoiceId)
  const isFinal = job.status === 'DELIVERED' || job.status === 'CANCELLED'
  const canChange = job.status === 'PENDING' || job.status === 'IN_PROGRESS'

  return (
    <>
      <PageHeader title={job.jobNo} back={{ to: '/jobs', label: 'Repair jobs' }} badge={<JobStatus status={job.status} billed={isPaid} />}>
        {!isFinal && (
          <Button variant="outline" onClick={() => setDialog('edit')}>
            <Pencil /> Edit details
          </Button>
        )}
        {isAdmin && !isFinal && !isPaid && (
          <Button variant="destructive" onClick={() => setDialog('cancel')}>
            Cancel job
          </Button>
        )}
      </PageHeader>
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_19rem]">
        <div className="grid min-w-0 gap-5">
          {job.status === 'CANCELLED' && <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">Cancelled. Reason: {job.cancelReason}</p>}
          <Panel padded>
            <Details
              className="grid-cols-2 xl:grid-cols-4"
              items={[
                ['Three-wheeler', <span key="reg" className="font-heading text-2xl leading-none font-bold">{job.vehicle.registrationNo}</span>],
                ['Make and model', [job.vehicle.make, job.vehicle.model, job.vehicle.colour].filter(Boolean).join(' ')],
                ['Customer', <Link key="customer" to={`/customers/${job.customer.id}`} className={link}>{job.customer.name}</Link>],
                ['Phone', phone(job.customer.phone)],
                ['Received', dateTime(job.receivedAt)],
                ['Mechanic', job.mechanicName],
                ['Meter reading', job.meterReading !== null && `${quantity(job.meterReading)} km`],
                ['Bill', isPaid && <Link key="bill" to={`/invoices/${job.invoiceId}`} className={link}>{job.invoiceNo}</Link>],
              ].map(([label, value]) => [label, value || '-'])}
            />
            <Details className="mt-3 grid-cols-1" items={[['Reported problem', job.problem], ...(job.notes ? [['Notes', job.notes]] : [])]} />
          </Panel>
          <JobServices job={job} canChange={canChange} change={change} />
          <JobParts job={job} canChange={canChange} change={change} />
        </div>
        <div className="grid gap-5 lg:sticky lg:top-0">
          <Panel className="border-ink bg-ink text-white" padded>
            <dl className="grid gap-1 text-sm text-zinc-300">
              {[
                ['Services', money(job.servicesTotal)],
                ['Spare parts', money(job.partsTotal)],
                ['Discount', money(-job.discountTotal)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-zinc-300">{isPaid ? 'Total paid' : 'Total to pay'}</p>
            <p className="mb-4 font-heading text-4xl font-bold text-brand">{money(job.total)}</p>
            <JobActions job={job} change={change} />
          </Panel>
          {isAdmin && (
            <Panel padded>
              <TotalsList
                title="Admin only"
                className="w-full"
                rows={[
                  ['Cost of parts', money(job.partsCost)],
                  ['Profit', money(job.profit)],
                ]}
              />
            </Panel>
          )}
          <JobHistory history={job.history} />
        </div>
      </div>
      {dialog === 'edit' && (
        <FormDialog
          wide
          title="Edit job details"
          schema={jobDetailsSchema}
          values={{ problem: job.problem, meterReading: toField(job.meterReading), mechanicName: toField(job.mechanicName), notes: toField(job.notes) }}
          onSave={async (details) => {
            source.setData(await updateJob(job.id, details))
            toast.success('Job saved.')
            setDialog(null)
          }}
          onClose={() => setDialog(null)}
        >
          {(form) => <JobFields form={form} />}
        </FormDialog>
      )}
      {dialog === 'cancel' && (
        <ReasonDialog
          title={`Cancel ${job.jobNo}?`}
          description="All spare parts on the job return to stock. A cancelled job cannot be opened again."
          submitLabel="Cancel job"
          onConfirm={async (reason) => {
            show(await changeJobStatus(job.id, 'CANCELLED', reason))
            toast.success('Job cancelled.')
            setDialog(null)
          }}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  )
}
