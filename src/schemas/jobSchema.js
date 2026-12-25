import { z } from 'zod'
import { optionalNumber, optionalText, requiredNumber, requiredText } from './common'
import { checkPartLine, partLineFields } from './saleSchema'

export const jobDetailsSchema = z.object({
  problem: requiredText(1000, 'Enter the reported problem.'),
  meterReading: optionalNumber({ decimals: 0, max: 9_999_999 }),
  mechanicName: optionalText(100),
  notes: optionalText(1000),
})

export const jobServiceSchema = z.object({
  serviceId: z.string().min(1, 'Choose a service.'),
  price: requiredNumber('Enter the price.'),
})

/** `available` is the most that can be used, or null while the stock is not known. */
export const jobPartSchema = (limit, available) =>
  z.object(partLineFields).superRefine((line, context) => {
    checkPartLine(line, context, limit)
    if (available !== null && line.quantity > available) {
      context.addIssue({ code: 'custom', path: ['quantity'], message: available > 0 ? `Only ${available} available.` : 'Out of stock.' })
    }
  })
