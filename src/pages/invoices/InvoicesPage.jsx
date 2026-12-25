import { Receipt } from 'lucide-react'
import { Link } from 'react-router'
import { getInvoices } from '@/api/invoiceApi'
import { DataTable } from '@/components/common/DataTable'
import { FilterSelect } from '@/components/common/FilterSelect'
import { invoiceColumns } from '@/components/common/invoiceColumns'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { SearchBox } from '@/components/common/SearchBox'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSearchList } from '@/hooks/useSearchList'
import { INVOICE_STATUS, INVOICE_TYPES } from '@/lib/labels'

export function InvoicesPage() {
  const list = useSearchList('invoices', getInvoices, { type: '', status: '', from: '', to: '' })
  const { filters, setFilter } = list
  const filtered = list.search || Object.values(filters).some(Boolean)
  return (
    <>
      <PageHeader title="Bills" description="Paid bills from repair jobs and counter sales.">
        <Button asChild>
          <Link to="/sales/new">New sale</Link>
        </Button>
      </PageHeader>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <SearchBox value={list.search} onChange={list.setSearch} placeholder="Bill, customer or registration number" className="w-80" />
        <FilterSelect label="Type" allLabel="All types" options={INVOICE_TYPES} value={filters.type} onChange={(v) => setFilter('type', v)} />
        <FilterSelect label="Status" allLabel="Paid and void" options={INVOICE_STATUS} value={filters.status} onChange={(v) => setFilter('status', v)} />
        <label className="flex items-center gap-2 text-sm">
          From
          <Input type="date" className="w-40 bg-card" value={filters.from} max={filters.to || undefined} onChange={(e) => setFilter('from', e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-sm">
          To
          <Input type="date" className="w-40 bg-card" value={filters.to} min={filters.from || undefined} onChange={(e) => setFilter('to', e.target.value)} />
        </label>
      </div>
      <Panel>
        <DataTable source={list.source} columns={invoiceColumns()} empty={{ icon: Receipt, title: filtered ? 'No bill matches this search' : 'No bills yet' }} />
        <Pagination data={list.source.data} onPage={list.setPage} />
      </Panel>
    </>
  )
}
