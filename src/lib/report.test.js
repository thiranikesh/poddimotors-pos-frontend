import { expect, it } from 'vitest'
import { addDays, changeText, reportTitle, scaleSteps } from './report'

it('moves between days across months and years', () => {
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  expect(addDays('2028-03-01', -1)).toBe('2028-02-29')
})

it('names each period', () => {
  expect(reportTitle({ period: 'DAILY', from: '2026-12-26', to: '2026-12-26' })).toBe('Saturday, 26 December 2026')
  expect(reportTitle({ period: 'WEEKLY', from: '2026-12-28', to: '2027-01-03' })).toBe('28 December to 3 January 2027')
  expect(reportTitle({ period: 'MONTHLY', from: '2026-12-01', to: '2026-12-31' })).toBe('December 2026')
})

it('describes the change in words', () => {
  expect(changeText(12.5, 'WEEKLY')).toBe('12.5% more than the week before')
  expect(changeText(-8, 'DAILY')).toBe('8% less than the day before')
  expect(changeText(null, 'MONTHLY')).toBe('Nothing to compare in the month before')
})

it('uses round scale steps that cover the highest value', () => {
  expect(scaleSteps(8400)).toEqual([0, 2500, 5000, 7500, 10000])
  expect(scaleSteps(100)).toEqual([0, 25, 50, 75, 100])
  expect(scaleSteps(0)).toEqual([0, 1])
})
