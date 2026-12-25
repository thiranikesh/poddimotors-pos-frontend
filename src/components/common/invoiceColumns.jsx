import { Link } from 'react-router'
import { dateTime, money } from '@/lib/format'
import { INVOICE_TYPES } from '@/lib/labels'
import { InvoiceStatus } from './InvoiceStatus'

/** Columns for a list of bills. The customer page leaves out the customer. */
export const invoiceColumns = ({ withCustomer = true } = {}) => [
  {
    header: 'Bill',
    cell: (i) => (
      <Link to={`/invoices/${i.id}`} className="font-medium underline-offset-4 hover:underline">
        {i.invoiceNo}
      </Link>
    ),
  },
  { header: 'Paid at', cell: (i) => dateTime(i.paidAt) },
  { header: 'Type', cell: (i) => INVOICE_TYPES[i.type] },
  ...(withCustomer ? [{ header: 'Customer', cell: (i) => i.customerName ?? 'Walk-in customer' }] : []),
  { header: 'Three-wheeler', cell: (i) => i.vehicleRegistrationNo ?? '-' },
  { header: 'Status', cell: (i) => <InvoiceStatus status={i.status} /> },
  { header: 'Total', align: 'right', cell: (i) => <span className={i.status === 'VOID' ? 'text-muted-foreground line-through' : undefined}>{money(i.total)}</span> },
]
