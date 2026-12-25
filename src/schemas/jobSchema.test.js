import { expect, it } from 'vitest'
import { jobDetailsSchema, jobPartSchema } from './jobSchema'

const line = { partId: 1, unit: 'PIECE', price: 1500, quantity: '2', discountType: 'PERCENT', discountValue: '10' }

it('checks the stock only when it is known', () => {
  expect(jobPartSchema(10, 1).safeParse(line).success).toBe(false)
  expect(jobPartSchema(10, null).safeParse(line).success).toBe(true)
})

it('applies the Cashier discount limit on jobs', () => {
  expect(jobPartSchema(5, 10).safeParse(line).success).toBe(false)
})

it('needs the problem, and returns null for empty fields', () => {
  const empty = { problem: '', meterReading: '', mechanicName: '', notes: '' }
  expect(jobDetailsSchema.safeParse(empty).success).toBe(false)
  expect(jobDetailsSchema.parse({ ...empty, problem: ' Oil leak ' })).toEqual({ problem: 'Oil leak', meterReading: null, mechanicName: null, notes: null })
})
