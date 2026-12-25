import { z } from 'zod'
import { optionalText, requiredNumber, requiredText } from './common'

const isWhole = (unit) => unit === 'PIECE' || unit === 'SET'

const quantity = (unit) => requiredNumber('Enter the quantity.', { above: 0, max: 9_999_999, decimals: isWhole(unit) ? 0 : 2 })

export const openingSchema = (unit) =>
  z.object({ quantity: quantity(unit), unitCost: requiredNumber('Enter the buying price.', { max: 99_999_999 }) })

export const adjustmentSchema = (unit) =>
  z.object({ direction: z.enum(['IN', 'OUT']), quantity: quantity(unit), reason: requiredText(255, 'Enter the reason.') })

export const purchaseSchema = z.object({
  supplierId: z.string().min(1, 'Choose a supplier.'),
  purchaseDate: z.string().min(1, 'Enter the date.'),
  supplierBillNo: optionalText(50),
  items: z
    .array(
      z
        .object({
          partId: z.number(),
          unit: z.string(),
          quantity: requiredNumber('Enter the quantity.', { above: 0, max: 9_999_999 }),
          unitCost: requiredNumber('Enter the price.', { max: 99_999_999 }),
        })
        .refine((item) => !isWhole(item.unit) || Number.isInteger(item.quantity), { path: ['quantity'], message: 'Use a whole number.' }),
    )
    .min(1, 'Add at least one part.'),
})
