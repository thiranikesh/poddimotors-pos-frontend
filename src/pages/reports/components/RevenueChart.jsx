import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { money } from '@/lib/format'
import { scaleSteps, shortDay } from '@/lib/report'

const SERIES = [
  ['Services', 'serviceRevenue', 'bg-chart-2'],
  ['Spare parts', 'partsRevenue', 'bg-chart-1'],
]

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })
const axisLabel = (value, highest) => (highest >= 10_000 ? compact.format(value) : value.toLocaleString('en-US'))

/** Revenue of each day, as services plus spare parts. The table below has the same numbers. */
export function RevenueChart({ days, onDay }) {
  const steps = scaleSteps(Math.max(...days.map((day) => Number(day.figures.totalRevenue))))
  const top = steps.at(-1)
  const isMonth = days.length > 7
  return (
    <figure className="p-4">
      <figcaption className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
        <span>Rs. for each day. Choose a day to open its report.</span>
        {SERIES.map(([label, , colour]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className={`size-3 rounded-sm ${colour}`} aria-hidden /> {label}
          </span>
        ))}
      </figcaption>
      <div className="flex gap-2">
        <div className="relative h-56 w-12 text-right text-xs text-muted-foreground" aria-hidden>
          {steps.map((step) => (
            <span key={step} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(step / top) * 100}%` }}>
              {top === 1 && step === 1 ? '' : axisLabel(step, top)}
            </span>
          ))}
        </div>
        <div className="flex-1">
          <div className="relative h-56">
            {steps.map((step) => (
              <span key={step} className="absolute inset-x-0 border-t" style={{ bottom: `${(step / top) * 100}%` }} aria-hidden />
            ))}
            <TooltipProvider>
              <div className="absolute inset-0 flex">
                {days.map(({ date, figures }) => {
                  const parts = SERIES.filter(([, key]) => Number(figures[key]) > 0)
                  return (
                    <Tooltip key={date}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          aria-label={`${shortDay(date)}: ${money(figures.totalRevenue)}`}
                          onClick={() => onDay(date)}
                          className="flex h-full min-w-0 flex-1 flex-col-reverse items-center gap-0.5 rounded-sm outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {parts.map(([label, key, colour], index) => (
                            <span
                              key={label}
                              className={`w-3/5 max-w-6 ${colour} ${index === parts.length - 1 ? 'rounded-t' : ''}`}
                              style={{ height: `${(Number(figures[key]) / top) * 100}%` }}
                            />
                          ))}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <div className="grid gap-0.5 text-left">
                          <span>{shortDay(date)}</span>
                          <span className="text-sm font-semibold">{money(figures.totalRevenue)}</span>
                          {SERIES.map(([label, key, colour]) => (
                            <span key={label} className="flex items-center gap-1.5">
                              <span className={`h-0.5 w-3 ${colour}`} aria-hidden />
                              <span className="font-medium">{money(figures[key])}</span> {label}
                            </span>
                          ))}
                          <span>Profit {money(figures.grossProfit)}</span>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  )
                })}
              </div>
            </TooltipProvider>
          </div>
          <div className="mt-1.5 flex text-center text-xs text-muted-foreground" aria-hidden>
            {days.map(({ date }) => (
              <span key={date} className="min-w-0 flex-1">
                {isMonth ? Number(date.slice(8)) : shortDay(date)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  )
}
