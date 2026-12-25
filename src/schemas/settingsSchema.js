import { z } from 'zod'
import { requiredNumber, requiredText, text } from './common'

export const settingsSchema = z.object({
  shopName: requiredText(100, 'Enter the shop name.'),
  shopAddress: text(255),
  shopPhone: text(50),
  shopLogo: z.string(),
  billFooter: text(255),
  defaultPrintFormat: z.enum(['THERMAL_80MM', 'A4']),
  maxCashierDiscount: requiredNumber('Enter a percentage.', { max: 100, maxMessage: 'Use 0 to 100.' }),
})
