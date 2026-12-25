import { ClipboardList, PackageCheck, PackageMinus, Plus, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router'
import { getJobs } from '@/api/jobApi'
import { getDashboard } from '@/api/reportApi'
import { DataTable } from '@/components/common/DataTable'
import { ErrorState } from '@/components/common/ErrorState'
import { jobColumns } from '@/components/common/jobColumns'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { StatCard } from '@/components/common/StatCard'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useLoad } from '@/hooks/useLoad'
import { longDate, money, percent, today } from '@/lib/format'
import { JOB_STATUS } from '@/lib/labels'
import { BackupWarning } from './BackupWarning'

const tile = 'rounded-lg border bg-card px-4 py-3 outline-none hover:border-ink focus-visible:ring-3 focus-visible:ring-ring/50'

export function DashboardPage() {
  const { user, isAdmin } = useAuth()
  const source = useLoad('dashboard', getDashboard)
  const jobs = useLoad('dashboard-jobs', () => getJobs({ size: 8 }))
  const data = source.data
  const low = data?.lowStockCount ?? 0
  return (
    <>
      <PageHeader title={`Hello, ${user.fullName}`} description={longDate(today())}>
        <Button asChild size="lg" variant="outline">
          <Link to="/jobs/new">
            <Plus /> New job
          </Link>
        </Button>
        <Button asChild size="lg">
          <Link to="/sales/new">
            <ShoppingCart /> New sale
          </Link>
        </Button>
      </PageHeader>
      {isAdmin && <BackupWarning />}
      {source.error && !data ? (
        <ErrorState error={source.error} onRetry={source.reload} />
      ) : (
        <div className="grid gap-5">
          {data?.today && (
            <section aria-label="Today" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard dark label="Revenue today" value={money(data.today.totalRevenue)} />
              <StatCard label="Gross profit today" value={money(data.today.grossProfit)} />
              <StatCard label="Profit margin today" value={percent(data.today.marginPercent)} />
              <StatCard label="Bills today" value={data.today.invoiceCount} />
            </section>
          )}
          <section aria-label="Jobs and stock" className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {Object.entries(JOB_STATUS).map(([status, label]) => (
              <Link key={status} to={`/jobs?status=${status}`} className={tile}>
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="block font-heading text-3xl leading-tight font-bold">{data ? (data.jobs[status] ?? 0) : '-'}</span>
                <span className="text-xs text-muted-foreground">repair jobs</span>
              </Link>
            ))}
            <Link to="/low-stock" className={tile}>
              <span className="text-sm text-muted-foreground">Low stock</span>
              <span className="flex items-center gap-2 font-heading text-3xl leading-tight font-bold">
                {data ? low : '-'}
                {low > 0 ? <PackageMinus className="size-5 text-warning" aria-hidden /> : <PackageCheck className="size-5 text-success" aria-hidden />}
              </span>
              <span className="text-xs text-muted-foreground">spare parts</span>
            </Link>
          </section>
          <Panel
            title="Newest repair jobs"
            actions={
              <Button asChild variant="outline" size="sm">
                <Link to="/jobs">All jobs</Link>
              </Button>
            }
          >
            <DataTable source={jobs} columns={jobColumns()} empty={{ icon: ClipboardList, title: 'No repair jobs yet' }} />
          </Panel>
        </div>
      )}
    </>
  )
}
