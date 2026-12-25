import { Banknote, CheckCheck, Play, Truck } from 'lucide-react'
import { useState } from 'react'
import { changeJobStatus, payJob } from '@/api/jobApi'
import { PaidDialog } from '@/components/common/PaidDialog'
import { PaymentDialog } from '@/components/common/PaymentDialog'
import { Button } from '@/components/ui/button'

/** The one next step of the job is always the large button. */
export function JobActions({ job, change }) {
  const [paying, setPaying] = useState(false)
  const [paid, setPaid] = useState(null)
  const isPaid = Boolean(job.invoiceId)
  const move = (status, message) => change.now(() => changeJobStatus(job.id, status), message)
  const step = {
    PENDING: { icon: Play, label: 'Start work', run: () => move('IN_PROGRESS', 'Work started.') },
    IN_PROGRESS: { icon: CheckCheck, label: 'Mark as completed', run: () => move('COMPLETED', 'Job completed.'), disabled: job.services.length + job.parts.length === 0 },
    COMPLETED: isPaid
      ? { icon: Truck, label: 'Mark as delivered', run: () => move('DELIVERED', 'Job delivered.') }
      : { icon: Banknote, label: 'Take payment', run: () => setPaying(true) },
  }[job.status]

  return (
    <>
      {step && (
        <Button size="lg" className="w-full" onClick={step.run} disabled={step.disabled || change.busy}>
          <step.icon /> {step.label}
        </Button>
      )}
      {step?.disabled && <p className="mt-2 text-xs text-zinc-300">Add at least one service or part first.</p>}
      {job.status === 'COMPLETED' && !isPaid && (
        <Button variant="ghost" className="mt-2 w-full text-white hover:bg-white/10 hover:text-white" onClick={() => move('IN_PROGRESS', 'The job is open again.')} disabled={change.busy}>
          More work needed
        </Button>
      )}
      {paying && (
        <PaymentDialog
          total={Number(job.total)}
          onPay={async (cashReceived) => {
            const result = await payJob(job.id, { expectedTotal: job.total, cashReceived })
            setPaying(false)
            setPaid(result)
            change.reload()
          }}
          onClose={() => {
            setPaying(false)
            // Shows the bill if it was saved but the answer did not arrive
            change.reload()
          }}
        />
      )}
      {paid && <PaidDialog invoice={paid.invoice} warnings={paid.lowStockWarnings} closeLabel="Back to the job" onClose={() => setPaid(null)} />}
    </>
  )
}
