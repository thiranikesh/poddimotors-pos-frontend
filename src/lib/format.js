const moneyFormat = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const quantityFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

/** Every amount in the system is shown this way: Rs. 1,250.00 */
export function money(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return '-'
  const value = Number(amount)
  return `${value < 0 ? '-' : ''}Rs. ${moneyFormat.format(Math.abs(value))}`
}

/** For narrow receipt columns that already have an Rs. heading. */
export const amount = (value) => moneyFormat.format(Number(value))

export const quantity = (value) => quantityFormat.format(Number(value))

export const percent = (value) => (value === null || value === undefined ? '-' : `${quantityFormat.format(value)}%`)

const UNITS = { PIECE: ['piece', 'pieces'], SET: ['set', 'sets'], LITRE: ['litre', 'litres'], METRE: ['metre', 'metres'] }

export const quantityWithUnit = (value, unit) =>
  `${quantity(value)} ${UNITS[unit]?.[Number(value) === 1 ? 0 : 1] ?? ''}`.trim()

/** The server sends shop time without a zone, so the text is used as it is. */
export const dateTime = (value) => (value ? value.slice(0, 16).replace('T', ' ') : '-')

export const phone = (value) => (/^0\d{9}$/.test(value ?? '') ? `${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6)}` : (value ?? ''))

/** The time now in the shop, in the same form as the server sends it. */
export const now = () => new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Colombo' })

/** Today in the shop, as YYYY-MM-DD. */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date())

export const longDate = (value) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
