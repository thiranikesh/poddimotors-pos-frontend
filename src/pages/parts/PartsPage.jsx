import { Package, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { getPartCategories, getParts } from '@/api/partApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { DataTable } from '@/components/common/DataTable'
import { FilterSelect } from '@/components/common/FilterSelect'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { SearchBox } from '@/components/common/SearchBox'
import { StockLevel } from '@/components/common/StockLevel'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useLoad } from '@/hooks/useLoad'
import { useSearchList } from '@/hooks/useSearchList'
import { money } from '@/lib/format'
import { PartDialog } from './components/PartDialog'

const COLUMNS = [
  {
    header: 'Part',
    cell: (p) => (
      <>
        <Link to={`/parts/${p.id}`} className="font-medium underline-offset-4 hover:underline">
          {p.name}
        </Link>
        <p className="text-xs text-muted-foreground">{p.partNo}</p>
      </>
    ),
  },
  { header: 'Category', cell: (p) => p.category ?? '-' },
  { header: 'Location', cell: (p) => p.location ?? '-' },
  { header: 'Stock', align: 'right', cell: (p) => <StockLevel part={p} /> },
  { header: 'Selling price', align: 'right', cell: (p) => money(p.sellingPrice) },
]

const ADMIN_COLUMNS = [...COLUMNS, { header: 'Average cost', align: 'right', cell: (p) => money(p.averageCost) }]

const STATUS_COLUMN = { header: 'Status', cell: (p) => <ActiveBadge active={p.active} /> }

export function PartsPage() {
  const { isAdmin } = useAuth()
  const list = useSearchList('parts', getParts, { active: 'true', category: '' })
  const categories = useLoad('categories', getPartCategories)
  const [adding, setAdding] = useState(false)
  const navigate = useNavigate()
  const filtered = list.search || list.filters.category
  return (
    <>
      <PageHeader title="Spare parts" description="Prices and stock.">
        {isAdmin && (
          <Button onClick={() => setAdding(true)}>
            <Plus /> Add part
          </Button>
        )}
      </PageHeader>
      <div className="mb-3 flex flex-wrap gap-2">
        <SearchBox value={list.search} onChange={list.setSearch} placeholder="Name, part number or barcode" autoFocus />
        <FilterSelect
          label="Category"
          allLabel="All categories"
          options={Object.fromEntries((categories.data ?? []).map((c) => [c, c]))}
          value={list.filters.category}
          onChange={(v) => list.setFilter('category', v)}
        />
        <FilterSelect label="Status" allLabel="Active and not active" options={{ true: 'Active', false: 'Not active' }} value={list.filters.active} onChange={(v) => list.setFilter('active', v)} />
      </div>
      <Panel>
        <DataTable
          source={list.source}
          columns={[...(isAdmin ? ADMIN_COLUMNS : COLUMNS), ...(list.filters.active === 'true' ? [] : [STATUS_COLUMN])]}
          empty={{ icon: Package, title: filtered ? 'No part matches this search' : 'No spare parts yet' }}
        />
        <Pagination data={list.source.data} onPage={list.setPage} />
      </Panel>
      {adding && <PartDialog onSaved={(part) => navigate(`/parts/${part.id}`)} onClose={() => setAdding(false)} />}
    </>
  )
}
