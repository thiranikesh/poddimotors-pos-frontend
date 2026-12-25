import { ClipboardList, Plus } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { getJobs } from '@/api/jobApi'
import { DataTable } from '@/components/common/DataTable'
import { jobColumns } from '@/components/common/jobColumns'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { Panel } from '@/components/common/Panel'
import { SearchBox } from '@/components/common/SearchBox'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useSearchList } from '@/hooks/useSearchList'
import { JOB_STATUS } from '@/lib/labels'

export function JobsPage() {
  const [query] = useSearchParams()
  const wanted = query.get('status')
  // The dashboard links here with a status. A new link starts a new list.
  return <JobList key={wanted ?? ''} status={wanted in JOB_STATUS ? wanted : ''} />
}

function JobList({ status }) {
  const list = useSearchList('jobs', getJobs, { status })
  return (
    <>
      <PageHeader title="Repair jobs" description="Every three-wheeler received for repair.">
        <SearchBox value={list.search} onChange={list.setSearch} placeholder="Job, customer, phone or registration" className="w-80" />
        <Button asChild>
          <Link to="/jobs/new">
            <Plus /> New job
          </Link>
        </Button>
      </PageHeader>
      <Tabs value={list.filters.status || 'ALL'} onValueChange={(value) => list.setFilter('status', value === 'ALL' ? '' : value)} className="mb-3">
        <TabsList>
          <TabsTrigger value="ALL" className="px-3">
            All
          </TabsTrigger>
          {Object.entries(JOB_STATUS).map(([value, label]) => (
            <TabsTrigger key={value} value={value} className="px-3">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Panel>
        <DataTable source={list.source} columns={jobColumns()} empty={{ icon: ClipboardList, title: list.search || list.filters.status ? 'No job matches' : 'No repair jobs yet' }} />
        <Pagination data={list.source.data} onPage={list.setPage} />
      </Panel>
    </>
  )
}
