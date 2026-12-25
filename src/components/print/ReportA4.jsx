import { dateTime, money, percent, quantityWithUnit } from '@/lib/format'
import { changeText, REPORT_LINES, reportTitle, shortDay } from '@/lib/report'
import { ShopHeader } from './ShopHeader'

const TITLES = { DAILY: 'Daily report', WEEKLY: 'Weekly report', MONTHLY: 'Monthly report' }
const base = 'border-b border-neutral-400 py-1'

/** Columns are [header, cell(row), isText]. Numbers are on the right. */
function Table({ title, columns, rows }) {
  if (rows.length === 0) return null
  const cell = (isText) => `${base} ${isText ? 'pr-2 text-left' : 'pl-2 text-right'}`
  return (
    <section className="mt-6">
      <h2 className="mb-1 font-heading text-lg font-bold">{title}</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map(([header, , isText]) => (
              <th key={header} className={cell(isText)}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map(([header, value, isText]) => (
                <td key={header} className={cell(isText)}>
                  {value(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

const PARTS = [
  ['Part', (p) => p.name, true],
  ['Part number', (p) => p.partNo, true],
  ['Quantity', (p) => quantityWithUnit(p.quantity, p.unit)],
  ['Revenue', (p) => money(p.revenue)],
  ['Profit', (p) => money(p.profit)],
]

export function ReportA4({ report, settings, printedAt }) {
  const { current, previous, period } = report
  const figures = [
    { label: 'Number of bills', now: current.invoiceCount, before: previous.invoiceCount },
    ...REPORT_LINES.map(([label, key, isMain]) => ({ label, now: money(current[key]), before: money(previous[key]), isMain })),
    { label: 'Profit margin', now: percent(current.marginPercent), before: percent(previous.marginPercent), isMain: true },
  ]
  return (
    <div className="text-[11px]">
      <ShopHeader settings={settings}>
        <p className="font-heading text-2xl font-bold">{TITLES[period]}</p>
        <p className="text-sm font-bold">{reportTitle(report)}</p>
        <p>Printed {dateTime(printedAt)}</p>
      </ShopHeader>
      <Table
        title="Summary"
        rows={figures}
        columns={[
          ['Figure', (f) => (f.isMain ? <b>{f.label}</b> : f.label), true],
          ['This period', (f) => (f.isMain ? <b>{f.now}</b> : f.now)],
          ['Previous period', (f) => f.before],
        ]}
      />
      <p className="mt-2">Total revenue: {changeText(report.revenueChangePercent, period)}.</p>
      <p>Gross profit: {changeText(report.profitChangePercent, period)}.</p>
      <Table
        title="Each day"
        rows={report.days}
        columns={[
          ['Day', (d) => shortDay(d.date), true],
          ['Bills', (d) => d.figures.invoiceCount],
          ['Services', (d) => money(d.figures.serviceRevenue)],
          ['Spare parts', (d) => money(d.figures.partsRevenue)],
          ['Total revenue', (d) => money(d.figures.totalRevenue)],
          ['Gross profit', (d) => money(d.figures.grossProfit)],
          ['Margin', (d) => percent(d.figures.marginPercent)],
        ]}
      />
      <Table
        title="Bills"
        rows={report.invoices}
        columns={[
          ['Bill', (i) => i.invoiceNo, true],
          ['Time', (i) => i.paidAt.slice(11, 16), true],
          ['Customer', (i) => i.customerName ?? 'Walk-in customer', true],
          ['Three-wheeler', (i) => i.vehicleRegistrationNo ?? '-', true],
          ['Total', (i) => money(i.total)],
        ]}
      />
      <Table title="Best-selling parts by quantity" rows={report.topByQuantity} columns={PARTS} />
      <Table title="Best-selling parts by profit" rows={report.topByProfit} columns={PARTS} />
    </div>
  )
}
