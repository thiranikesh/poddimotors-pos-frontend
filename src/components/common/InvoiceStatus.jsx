import { INVOICE_STATUS } from '@/lib/labels'
import { StatusBadge } from './StatusBadge'

export const InvoiceStatus = ({ status }) => <StatusBadge tone={status === 'VOID' ? 'danger' : 'success'}>{INVOICE_STATUS[status]}</StatusBadge>
