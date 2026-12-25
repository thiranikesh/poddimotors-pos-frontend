import { describe, expect, it } from 'vitest'
import { paymentSchema, saleSchema } from './saleSchema'

const line = { partId: 1, unit: 'PIECE', price: 1500, stock: 10, quantity: '2', discountType: 'AMOUNT', discountValue: '' }
const messages = (limit, change) => {
  const result = saleSchema(limit).safeParse({ items: [{ ...line, ...change }] })
  return result.success ? [] : result.error.issues.map((issue) => issue.message)
}

describe('sale rules', () => {
  it('accepts a normal line and returns numbers', () => {
    const { items } = saleSchema(10).parse({ items: [{ ...line, discountValue: '300' }] })
    expect(items[0]).toMatchObject({ quantity: 2, discountValue: 300 })
  })

  it('needs at least one part', () => {
    expect(saleSchema(null).safeParse({ items: [] }).success).toBe(false)
  })

  it('refuses more than the stock', () => {
    expect(messages(null, { quantity: '11' })).toEqual(['Only 10 in stock.'])
  })

  it('refuses half pieces, but allows half litres', () => {
    expect(messages(null, { quantity: '1.5' })).toEqual(['Use a whole number.'])
    expect(messages(null, { quantity: '1.5', unit: 'LITRE' })).toEqual([])
  })

  it('applies the Cashier limit to both kinds of discount', () => {
    expect(messages(10, { discountValue: '300.01' })).toEqual(['The highest discount is 10%.'])
    expect(messages(10, { discountType: 'PERCENT', discountValue: '10.5' })).toEqual(['The highest discount is 10%.'])
    expect(messages(10, { discountType: 'PERCENT', discountValue: '10' })).toEqual([])
    expect(messages(null, { discountValue: '2000' })).toEqual([])
  })

  it('never allows a discount above the line total', () => {
    expect(messages(null, { discountValue: '3000.01' })).toEqual(['More than the line total.'])
    expect(messages(null, { discountType: 'PERCENT', discountValue: '101' })).toEqual(['More than the line total.'])
  })
})

describe('payment', () => {
  it('needs at least the total in cash', () => {
    expect(paymentSchema(8400).safeParse({ cashReceived: '8399.99' }).success).toBe(false)
    expect(paymentSchema(8400).parse({ cashReceived: '8,400' })).toEqual({ cashReceived: 8400 })
  })
})
