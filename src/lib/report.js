import { percent } from './format'

/** Adds days to a date such as 2026-12-26. */
export function addDays(date, days) {
  const result = new Date(`${date}T00:00:00Z`)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

const show = (date, options) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))

export const shortDay = (date) => show(date, { weekday: 'short', day: 'numeric', month: 'short' })

export function reportTitle({ period, from, to }) {
  if (period === 'MONTHLY') return show(from, { month: 'long', year: 'numeric' })
  const last = show(to, { day: 'numeric', month: 'long', year: 'numeric' })
  return period === 'WEEKLY' ? `${show(from, { day: 'numeric', month: 'long' })} to ${last}` : `${show(from, { weekday: 'long' })}, ${last}`
}

const PREVIOUS = { DAILY: 'the day before', WEEKLY: 'the week before', MONTHLY: 'the month before' }

export function changeText(change, period) {
  if (change === null || change === undefined) return `Nothing to compare in ${PREVIOUS[period]}`
  if (Number(change) === 0) return `Same as ${PREVIOUS[period]}`
  return `${percent(Math.abs(change))} ${change > 0 ? 'more' : 'less'} than ${PREVIOUS[period]}`
}

/** Round numbers for the scale of a chart: 0, 5000, 10000 and so on. */
export function scaleSteps(highest) {
  if (!(highest > 0)) return [0, 1]
  const rough = highest / 4
  const size = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 2.5, 5, 10].map((n) => n * size).find((n) => n >= rough)
  const steps = [0]
  while (steps.at(-1) < highest) steps.push(steps.length * step)
  return steps
}

/** The lines of the report, on screen and on paper: [label, key, isMain]. */
export const REPORT_LINES = [
  ['Service revenue', 'serviceRevenue'],
  ['Spare parts before discount', 'partsBeforeDiscount'],
  ['Discounts given', 'discounts'],
  ['Spare parts after discount', 'partsRevenue'],
  ['Total revenue', 'totalRevenue', true],
  ['Cost of parts', 'partsCost'],
  ['Profit from services', 'serviceProfit'],
  ['Profit from spare parts', 'partsProfit'],
  ['Gross profit', 'grossProfit', true],
]
