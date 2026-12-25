import { Plus, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { getCustomers } from '@/api/customerApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { CustomerDialog } from '@/components/common/CustomerDialog'
import { DataTable } from '@/components/common/DataTable'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { SearchBox } from '@/components/common/SearchBox'
import { Button } from '@/components/ui/button'
import { useSearchList } from '@/hooks/useSearchList'
import { phone } from '@/lib/format'

const COLUMNS = [
  {
    header: 'Name',
    cell: (c) => (
      <Link to={`/customers/${c.id}`} className="font-medium underline-offset-4 hover:underline">
        {c.name}
      </Link>
    ),
  },
  { header: 'Phone', cell: (c) => phone(c.phone) },
  { header: 'Address', cell: (c) => c.address ?? '-', className: 'max-w-72 truncate' },
  { header: 'Status', cell: (c) => <ActiveBadge active={c.active} /> },
]

export function CustomersPage() {
  const list = useSearchList('customers', getCustomers)
  const [adding, setAdding] = useState(false)
  const navigate = useNavigate()
  return (
    <>
      <PageHeader title="Customers" description="Customers and their three-wheelers.">
        <SearchBox value={list.search} onChange={list.setSearch} placeholder="Name, phone or registration number" className="w-80" autoFocus />
        <Button onClick={() => setAdding(true)}>
          <Plus /> Add customer
        </Button>
      </PageHeader>
      <Panel>
        <DataTable source={list.source} columns={COLUMNS} empty={{ icon: Users, title: list.search ? 'No customer matches this search' : 'No customers yet' }} />
        <Pagination data={list.source.data} onPage={list.setPage} />
      </Panel>
      {adding && <CustomerDialog onSaved={(customer) => navigate(`/customers/${customer.id}`)} onClose={() => setAdding(false)} />}
    </>
  )
}
