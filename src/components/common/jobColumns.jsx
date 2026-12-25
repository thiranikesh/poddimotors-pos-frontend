import { Link } from 'react-router'
import { dateTime, phone } from '@/lib/format'
import { JobStatus } from './JobStatus'

/** Columns for a list of repair jobs. The customer page leaves out the customer. */
export const jobColumns = ({ withCustomer = true } = {}) => [
  {
    header: 'Job',
    cell: (j) => (
      <Link to={`/jobs/${j.id}`} className="font-medium underline-offset-4 hover:underline">
        {j.jobNo}
      </Link>
    ),
  },
  { header: 'Received', cell: (j) => dateTime(j.receivedAt) },
  { header: 'Three-wheeler', cell: (j) => <span className="font-medium">{j.registrationNo}</span> },
  ...(withCustomer
    ? [
        {
          header: 'Customer',
          cell: (j) => (
            <>
              {j.customerName}
              <p className="text-xs text-muted-foreground">{phone(j.customerPhone)}</p>
            </>
          ),
        },
      ]
    : []),
  { header: 'Problem', cell: (j) => <span className="block max-w-72 truncate">{j.problem}</span> },
  { header: 'Mechanic', cell: (j) => j.mechanicName ?? '-' },
  { header: 'Status', cell: (j) => <JobStatus status={j.status} billed={j.billed} /> },
]
