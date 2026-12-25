import { PackageCheck, Printer, Truck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { getLowStock } from '@/api/lowStockApi'
import { DataTable } from '@/components/common/DataTable'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { StatusBadge } from '@/components/common/StatusBadge'
import { LowStockA4 } from '@/components/print/LowStockA4'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuth } from '@/hooks/useAuth'
import { useLoad } from '@/hooks/useLoad'
import { usePrint } from '@/hooks/usePrint'
import { useSettings } from '@/hooks/useSettings'
import { dateTime, money, now, quantityWithUnit } from '@/lib/format'

const CAUSES = { INVOICE: 'Counter sale', JOB: 'Repair job', PURCHASE: 'Voided purchase', PART: 'Stock or level change' }

export function LowStockPage() {
  const { isAdmin } = useAuth()
  const { settings } = useSettings()
  const print = usePrint()
  const [view, setView] = useState({ status: 'open', page: 0 })
  const source = useLoad(`low-stock:${JSON.stringify(view)}`, () => getLowStock({ ...view, size: 20 }))
  const open = view.status === 'open'

  const printList = async () => {
    try {
      const { items } = await getLowStock({ status: 'open', size: 500 })
      print(<LowStockA4 items={items} settings={settings} printedAt={now()} isAdmin={isAdmin} />, 'A4')
    } catch (error) {
      toast.error(error.message)
    }
  }

  const columns = [
    {
      header: 'Part',
      cell: (r) => (
        <>
          <Link to={`/parts/${r.partId}`} className="font-medium underline-offset-4 hover:underline">
            {r.partName}
          </Link>
          <p className="text-xs text-muted-foreground">
            {r.partNo}
            {r.location && `, ${r.location}`}
          </p>
        </>
      ),
    },
    {
      header: open ? 'In stock' : 'Lowest record',
      align: 'right',
      cell: (r) => (Number(r.remainingQty) === 0 ? <StatusBadge tone="danger">Out of stock</StatusBadge> : quantityWithUnit(r.remainingQty, r.unit)),
    },
    { header: 'Low-stock level', align: 'right', cell: (r) => quantityWithUnit(r.lowStockLevel, r.unit) },
    { header: 'Low since', cell: (r) => dateTime(r.openedAt) },
    { header: 'Caused by', cell: (r) => CAUSES[r.triggerType] },
    ...(open ? [] : [{ header: 'Restocked', cell: (r) => dateTime(r.closedAt) }]),
    ...(isAdmin
      ? [
          { header: 'Last supplier', cell: (r) => (r.lastSupplier ? [r.lastSupplier, r.lastSupplierPhone].filter(Boolean).join(', ') : '-') },
          { header: 'Last buying price', align: 'right', cell: (r) => money(r.lastBuyingPrice) },
        ]
      : []),
  ]

  return (
    <>
      <PageHeader title="Low stock" description="Parts at or below their low-stock level.">
        <Button variant="outline" onClick={printList} disabled={!open || !source.data?.totalItems}>
          <Printer /> Print reorder list
        </Button>
        {isAdmin && (
          <Button asChild>
            <Link to="/purchases/new">
              <Truck /> Record a purchase
            </Link>
          </Button>
        )}
      </PageHeader>
      <Tabs value={view.status} onValueChange={(status) => setView({ status, page: 0 })} className="mb-3">
        <TabsList>
          <TabsTrigger value="open">Low now</TabsTrigger>
          <TabsTrigger value="closed">History</TabsTrigger>
        </TabsList>
      </Tabs>
      <Panel>
        <DataTable source={source} columns={columns} empty={{ icon: PackageCheck, title: open ? 'No part is running low' : 'No history yet' }} />
        <Pagination data={source.data} onPage={(page) => setView({ ...view, page })} />
      </Panel>
    </>
  )
}
