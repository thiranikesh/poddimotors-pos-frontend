import { Link } from 'react-router'
import { DataTable } from '@/components/common/DataTable'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { useAuth } from '@/hooks/useAuth'
import { dateTime, money, quantity } from '@/lib/format'
import { MOVEMENTS } from '@/lib/labels'
import { cn } from '@/lib/utils'

const LINKS = {
  INVOICE: { path: '/invoices', label: 'Open bill' },
  JOB: { path: '/jobs', label: 'Open job' },
  PURCHASE: { path: '/purchases', label: 'Open purchase', admin: true },
}

export function StockHistory({ source, onPage }) {
  const { isAdmin } = useAuth()
  const columns = [
    { header: 'Date', cell: (m) => dateTime(m.createdAt) },
    {
      header: 'Change',
      cell: (m) => {
        const link = LINKS[m.referenceType]
        return (
          <>
            {MOVEMENTS[m.type]}
            {link && (isAdmin || !link.admin) && (
              <Link to={`${link.path}/${m.referenceId}`} className="ml-2 text-sm underline underline-offset-4">
                {link.label}
              </Link>
            )}
            {m.reason && <p className="text-xs text-muted-foreground">{m.reason}</p>}
          </>
        )
      },
    },
    {
      header: 'Quantity',
      align: 'right',
      cell: (m) => (
        <span className={cn('font-medium', m.quantityChange > 0 ? 'text-success' : 'text-destructive')}>
          {m.quantityChange > 0 && '+'}
          {quantity(m.quantityChange)}
        </span>
      ),
    },
    { header: 'Stock after', align: 'right', cell: (m) => quantity(m.balanceAfter) },
    ...(isAdmin ? [{ header: 'Cost of one', align: 'right', cell: (m) => money(m.unitCost) }] : []),
    { header: 'User', cell: (m) => m.userName ?? '-' },
  ]
  return (
    <Panel title="Stock history">
      <DataTable source={source} columns={columns} empty={{ title: 'No stock changes yet' }} />
      <Pagination data={source.data} onPage={onPage} />
    </Panel>
  )
}
