import { JOB_STATUS } from '@/lib/labels'
import { StatusBadge } from './StatusBadge'

const TONES = { PENDING: 'neutral', IN_PROGRESS: 'brand', COMPLETED: 'success', DELIVERED: 'dark', CANCELLED: 'danger' }

export function JobStatus({ status, billed }) {
  return (
    <span className="inline-flex gap-1">
      <StatusBadge tone={TONES[status]}>{JOB_STATUS[status]}</StatusBadge>
      {status === 'COMPLETED' && <StatusBadge tone={billed ? 'success' : 'warning'}>{billed ? 'Paid' : 'Not paid'}</StatusBadge>}
    </span>
  )
}
