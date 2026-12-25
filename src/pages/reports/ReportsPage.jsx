import { ChevronLeft, ChevronRight, Printer } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { getRevenueReport } from '@/api/reportApi'
import { DataTable } from '@/components/common/DataTable'
import { ErrorState } from '@/components/common/ErrorState'
import { invoiceColumns } from '@/components/common/invoiceColumns'
import { PageHeader } from '@/components/common/PageHeader'
import { PageLoader } from '@/components/common/PageLoader'
import { Panel } from '@/components/common/Panel'
import { StatCard } from '@/components/common/StatCard'
import { ReportA4 } from '@/components/print/ReportA4'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useLoad } from '@/hooks/useLoad'
import { usePrint } from '@/hooks/usePrint'
import { useSettings } from '@/hooks/useSettings'
import { money, now, percent, quantityWithUnit, today } from '@/lib/format'
import { addDays, changeText, reportTitle, shortDay } from '@/lib/report'
import { cn } from '@/lib/utils'
import { ReportFigures } from './components/ReportFigures'
import { RevenueChart } from './components/RevenueChart'

const PERIODS = { daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly' }

const PART_COLUMNS = [
  {
    header: 'Part',
    cell: (p) => (
      <>
        <span className="font-medium">{p.name}</span>
        <p className="text-xs text-muted-foreground">{p.partNo}</p>
      </>
    ),
  },
  { header: 'Quantity', align: 'right', cell: (p) => quantityWithUnit(p.quantity, p.unit) },
  { header: 'Revenue', align: 'right', cell: (p) => money(p.revenue) },
  { header: 'Profit', align: 'right', cell: (p) => money(p.profit) },
]

function Report({ source, report, onDay }) {
  const { current, period } = report
  const dayColumns = [
    {
      header: 'Day',
      cell: (d) => (
        <button type="button" className="font-medium underline-offset-4 hover:underline" onClick={() => onDay(d.date)}>
          {shortDay(d.date)}
        </button>
      ),
    },
    { header: 'Bills', align: 'right', cell: (d) => d.figures.invoiceCount },
    { header: 'Services', align: 'right', cell: (d) => money(d.figures.serviceRevenue) },
    { header: 'Spare parts', align: 'right', cell: (d) => money(d.figures.partsRevenue) },
    { header: 'Total revenue', align: 'right', cell: (d) => money(d.figures.totalRevenue) },
    { header: 'Gross profit', align: 'right', cell: (d) => money(d.figures.grossProfit) },
    { header: 'Margin', align: 'right', cell: (d) => percent(d.figures.marginPercent) },
  ]
  const noParts = { title: 'No spare parts sold' }
  return (
    <div className={cn('grid gap-5 transition-opacity', source.loading && 'opacity-60')} aria-busy={source.loading}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard dark label="Total revenue" value={money(current.totalRevenue)} note={changeText(report.revenueChangePercent, period)} />
        <StatCard label="Gross profit" value={money(current.grossProfit)} note={changeText(report.profitChangePercent, period)} />
        <StatCard label="Profit margin" value={percent(current.marginPercent)} note="Gross profit as a part of revenue" />
        <StatCard label="Bills" value={current.invoiceCount} note={`${money(current.discounts)} given as discounts`} />
      </div>
      {report.days.length > 0 && (
        <Panel title="Revenue">
          <RevenueChart days={report.days} onDay={onDay} />
        </Panel>
      )}
      <Panel title="Revenue and profit">
        <ReportFigures report={report} />
      </Panel>
      {report.days.length > 0 && (
        <Panel title="Each day">
          <DataTable source={source} rows={report.days} rowKey={(d) => d.date} columns={dayColumns} />
        </Panel>
      )}
      {period === 'DAILY' && (
        <Panel title="Bills">
          <DataTable source={source} rows={report.invoices} columns={invoiceColumns()} empty={{ title: 'No bills on this day' }} />
        </Panel>
      )}
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <Panel title="Best-selling parts by quantity">
          <DataTable source={source} rows={report.topByQuantity} rowKey={(p) => p.partId} columns={PART_COLUMNS} empty={noParts} />
        </Panel>
        <Panel title="Best-selling parts by profit">
          <DataTable source={source} rows={report.topByProfit} rowKey={(p) => p.partId} columns={PART_COLUMNS} empty={noParts} />
        </Panel>
      </div>
    </div>
  )
}

export function ReportsPage() {
  const [query, setQuery] = useSearchParams()
  const { settings } = useSettings()
  const print = usePrint()
  const period = query.get('period') in PERIODS ? query.get('period') : 'daily'
  const date = /^\d{4}-\d{2}-\d{2}$/.test(query.get('date')) ? query.get('date') : today()
  const source = useLoad(`report:${period}:${date}`, () => getRevenueReport({ period, date }))
  const report = source.data
  const open = (next) => setQuery({ period, date, ...next })

  return (
    <>
      <PageHeader title="Reports" description={report ? reportTitle(report) : 'Revenue and profit'}>
        <Button variant="outline" disabled={!report || source.loading} onClick={() => print(<ReportA4 report={report} settings={settings} printedAt={now()} />, 'A4')}>
          <Printer /> Print report
        </Button>
      </PageHeader>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Tabs value={period} onValueChange={(value) => open({ period: value })}>
          <TabsList>
            {Object.entries(PERIODS).map(([value, label]) => (
              <TabsTrigger key={value} value={value} className="px-4">
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Button variant="outline" size="icon" aria-label="Previous period" disabled={!report} onClick={() => open({ date: report.previousFrom })}>
          <ChevronLeft />
        </Button>
        <Input type="date" aria-label="Date" className="w-40 bg-card" value={date} max={today()} onChange={(event) => event.target.value && open({ date: event.target.value })} />
        <Button variant="outline" size="icon" aria-label="Next period" disabled={!report || report.to >= today()} onClick={() => open({ date: addDays(report.to, 1) })}>
          <ChevronRight />
        </Button>
        <Button variant="ghost" onClick={() => open({ date: today() })}>
          Today
        </Button>
      </div>
      {source.error ? (
        <ErrorState error={source.error} onRetry={source.reload} />
      ) : report ? (
        <Report source={source} report={report} onDay={(day) => setQuery({ period: 'daily', date: day })} />
      ) : (
        <PageLoader />
      )}
    </>
  )
}
