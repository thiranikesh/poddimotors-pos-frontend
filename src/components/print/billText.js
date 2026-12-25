import { money, percent } from '@/lib/format'

/** Words that both bill formats share. Bills never show a buying price or profit. */
export const customerName = (invoice) => invoice.customerName ?? 'Walk-in customer'

export const discountText = (item) => (item.discountType === 'PERCENT' ? `Discount ${percent(item.discountValue)}` : 'Discount')

export const hasDiscount = (item) => Number(item.discountAmount) > 0

export const minus = (amount) => (Number(amount) > 0 ? `-${money(amount)}` : money(0))

export const servicesOf = (invoice) => invoice.items.filter((item) => item.itemType === 'SERVICE')

export const partsOf = (invoice) => invoice.items.filter((item) => item.itemType === 'PART')
