import { describe, expect, it } from 'vitest'
import { dateTime, money, percent, phone, quantityWithUnit } from './format'

describe('format', () => {
  it('shows amounts with Rs., separators and 2 decimals', () => {
    expect(money(1250)).toBe('Rs. 1,250.00')
    expect(money('0')).toBe('Rs. 0.00')
    expect(money(-150)).toBe('-Rs. 150.00')
    expect(money(-0)).toBe('Rs. 0.00')
    expect(money(null)).toBe('-')
  })

  it('shows units in singular and plural', () => {
    expect(quantityWithUnit(1, 'PIECE')).toBe('1 piece')
    expect(quantityWithUnit(2.5, 'LITRE')).toBe('2.5 litres')
  })

  it('shows dates, phones and percentages', () => {
    expect(dateTime('2026-12-26T09:05:33')).toBe('2026-12-26 09:05')
    expect(phone('0771234567')).toBe('077 123 4567')
    expect(percent(52.38)).toBe('52.38%')
    expect(percent(null)).toBe('-')
  })
})
