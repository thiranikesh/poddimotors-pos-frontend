import { Plus, Truck } from 'lucide-react'
import { Link } from 'react-router'
import { getPurchases } from '@/api/purchaseApi'
import { DataTable } from '@/components/common/DataTable'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { SearchBox } from '@/components/common/SearchBox'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { useSearchList } from '@/hooks/useSearchList'
import { money } from '@/lib/format'

const COLUMNS = [
  {
    header: 'Purchase',
    cell: (p) => (
      <Link to={`/purchases/${p.id}`} className="font-medium underline-offset-4 hover:underline">
        {p.purchaseNo}
      </Link>
    ),
  },
  { header: 'Date', cell: (p) => p.purchaseDate },
  { header: 'Supplier', cell: (p) => p.supplierName },
  { header: 'Supplier bill', cell: (p) => p.supplierBillNo ?? '-' },
  { header: 'Status', cell: (p) => (p.status === 'VOID' ? <StatusBadge tone="danger">Void</StatusBadge> : <StatusBadge tone="success">Saved</StatusBadge>) },
  { header: 'Total', align: 'right', cell: (p) => money(p.total) },
]

export function PurchasesPage() {
  const list = useSearchList('purchases', getPurchases)
  return (
    <>
      <PageHeader title="Purchases" description="Spare parts bought from suppliers.">
        <SearchBox value={list.search} onChange={list.setSearch} placeholder="Purchase, supplier or bill number" className="w-80" />
        <Button asChild>
          <Link to="/purchases/new">
            <Plus /> New purchase
          </Link>
        </Button>
      </PageHeader>
      <Panel>
        <DataTable source={list.source} columns={COLUMNS} empty={{ icon: Truck, title: list.search ? 'No purchase matches this search' : 'No purchases yet' }} />
        <Pagination data={list.source.data} onPage={list.setPage} />
      </Panel>
    </>
  )
}
