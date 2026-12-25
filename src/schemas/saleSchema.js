import { z } from 'zod'
import { discountAmount, lineTotal, subtractMoney } from '@/lib/bill'
import { isWhole, optionalNumber, requiredNumber } from './common'

export const partLineFields = {
  partId: z.number(),
  unit: z.string(),
  price: z.number(),
  quantity: requiredNumber('Enter the quantity.', { above: 0, max: 9_999_999 }),
  discountType: z.enum(['AMOUNT', 'PERCENT']),
  discountValue: optionalNumber(),
}

/**
 * Quantity and discount rules for a part on a sale or a job. `limit` is the highest discount
 * percentage of a Cashier, or null for an Admin.
 */
export function checkPartLine(line, context, limit) {
  const problem = (field, message) => context.addIssue({ code: 'custom', path: [field], message })
  if (isWhole(line.unit) && !Number.isInteger(line.quantity)) problem('quantity', 'Use a whole number.')
  if (!line.discountValue) return
  const total = lineTotal(line.quantity, line.price)
  const isPercent = line.discountType === 'PERCENT'
  if (isPercent ? line.discountValue > 100 : line.discountValue > total) {
    problem('discountValue', 'More than the line total.')
  } else if (limit !== null && (isPercent ? line.discountValue > limit : line.discountValue > discountAmount(total, 'PERCENT', limit))) {
    problem('discountValue', `The highest discount is ${limit}%.`)
  }
}

export const saleSchema = (limit) =>
  z.object({
    items: z
      .array(
        z.object({ ...partLineFields, stock: z.number() }).superRefine((line, context) => {
          checkPartLine(line, context, limit)
          if (line.quantity > line.stock) {
            context.addIssue({ code: 'custom', path: ['quantity'], message: line.stock > 0 ? `Only ${line.stock} in stock.` : 'Out of stock.' })
          }
        }),
      )
      .min(1, 'Add at least one part.'),
  })

export const paymentSchema = (total) =>
  z.object({
    cashReceived: requiredNumber('Enter the cash received.').refine((cash) => subtractMoney(cash, total) >= 0, 'This is less than the total.'),
  })
