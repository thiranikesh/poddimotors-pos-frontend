import { money, percent } from '@/lib/format'
import { REPORT_LINES } from '@/lib/report'
import { cn } from '@/lib/utils'

/** The calculation from revenue to profit, beside the previous period. */
export function ReportFigures({ report }) {
  const { current, previous } = report
  const row = (label, now, before, isMain) => (
    <tr key={label} className={cn('border-b last:border-0', isMain && 'bg-muted font-semibold')}>
      <th scope="row" className="px-4 py-2 text-left font-[inherit]">
        {label}
      </th>
      <td className="px-4 py-2 text-right">{now}</td>
      <td className="px-4 py-2 text-right text-muted-foreground">{before}</td>
    </tr>
  )
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b text-xs text-muted-foreground">
          <th className="px-4 py-2.5 text-left">
            <span className="sr-only">Figure</span>
          </th>
          <th className="px-4 py-2.5 text-right">This period</th>
          <th className="px-4 py-2.5 text-right">Previous period</th>
        </tr>
      </thead>
      <tbody>
        {row('Number of bills', current.invoiceCount, previous.invoiceCount)}
        {REPORT_LINES.map(([label, key, isMain]) => row(label, money(current[key]), money(previous[key]), isMain))}
        {row('Profit margin', percent(current.marginPercent), percent(previous.marginPercent), true)}
      </tbody>
    </table>
  )
}
