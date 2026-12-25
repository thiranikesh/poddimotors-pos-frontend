import { describe, expect, it } from 'vitest'
import { addMoney, discountAmount, discountLabel, isNumber, lineTotal, partLine, subtractMoney, toNumber } from './bill'

describe('bill previews', () => {
  it('multiplies and rounds to 2 decimals', () => {
    expect(lineTotal(3, 1850)).toBe(5550)
    expect(lineTotal(1.5, 333.33)).toBe(500)
    expect(lineTotal(0.1, 0.7)).toBe(0.07)
  })

  it('adds and subtracts without decimal errors', () => {
    expect(addMoney([0.1, 0.2])).toBe(0.3)
    expect(subtractMoney(10000, 8399.9)).toBe(1600.1)
    expect(addMoney([])).toBe(0)
  })

  it('calculates both kinds of discount', () => {
    expect(discountAmount(3000, 'PERCENT', 5)).toBe(150)
    expect(discountAmount(99.99, 'PERCENT', 12.5)).toBe(12.5)
    expect(discountAmount(3000, 'AMOUNT', 200)).toBe(200)
    expect(discountAmount(3000, 'AMOUNT', 0)).toBe(0)
  })

  it('reads numbers as people type them', () => {
    expect(toNumber('1,250.50')).toBe(1250.5)
    expect(toNumber('abc')).toBe(0)
    expect(isNumber('')).toBe(false)
    expect(isNumber('1.234')).toBe(false)
  })
})

describe('part line', () => {
  const line = { quantity: '2', price: 1500, discountType: 'AMOUNT', discountValue: '150', cost: 1000 }

  it('takes the discount off the line total', () => {
    expect(partLine(line)).toEqual({ total: 3000, discount: 150, net: 2850, belowCost: false })
  })

  it('warns below cost, but not at cost', () => {
    expect(partLine({ ...line, discountValue: '1000' }).belowCost).toBe(false)
    expect(partLine({ ...line, discountValue: '1000.01' }).belowCost).toBe(true)
  })

  it('does not warn when the cost is unknown, as for a Cashier', () => {
    expect(partLine({ ...line, cost: undefined, discountValue: '2900' }).belowCost).toBe(false)
  })

  it('describes a saved discount', () => {
    expect(discountLabel({ discountType: 'PERCENT', discountValue: 5, discountAmount: 150 })).toBe('Rs. 150.00 (5%)')
    expect(discountLabel({ discountType: null, discountValue: null, discountAmount: 0 })).toBe('-')
  })
})
