import { money, percent } from './format'

/**
 * Previews only: the backend calculates the real totals. Whole cents are used, because
 * decimal fractions such as 0.1 are not exact in JavaScript.
 */
const hundredths = (value) => Math.round(Number(value) * 100)

export const isNumber = (value) => /^\d+(\.\d{1,2})?$/.test(String(value).replaceAll(',', '').trim())

export const toNumber = (value) => (isNumber(value) ? Number(String(value).replaceAll(',', '')) : 0)

export const lineTotal = (quantity, price) => Math.round((hundredths(quantity) * hundredths(price)) / 100) / 100

export function discountAmount(total, type, value) {
  if (!value) return 0
  return type === 'PERCENT' ? Math.round((hundredths(total) * hundredths(value)) / 10000) / 100 : Number(value)
}

/** Preview of one part line. An item has quantity, price, discountType, discountValue and, for Admin, cost. */
export function partLine({ quantity, price, discountType, discountValue, cost }) {
  const count = toNumber(quantity)
  const total = lineTotal(count, price)
  const discount = Math.min(discountAmount(total, discountType, toNumber(discountValue)), total)
  const net = subtractMoney(total, discount)
  const belowCost = cost !== undefined && cost !== null && count > 0 && net < count * Number(cost)
  return { total, discount, net, belowCost }
}

/** A saved discount, such as "Rs. 150.00 (5%)". */
export function discountLabel({ discountType, discountValue, discountAmount: saved }) {
  if (!Number(saved)) return '-'
  return discountType === 'PERCENT' ? `${money(saved)} (${percent(discountValue)})` : money(saved)
}

export const addMoney = (values) => values.reduce((sum, value) => sum + hundredths(value), 0) / 100

export const subtractMoney = (a, b) => (hundredths(a) - hundredths(b)) / 100
