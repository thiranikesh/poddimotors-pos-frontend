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

export const addMoney = (values) => values.reduce((sum, value) => sum + hundredths(value), 0) / 100

export const subtractMoney = (a, b) => (hundredths(a) - hundredths(b)) / 100
