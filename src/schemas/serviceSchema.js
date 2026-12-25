import { z } from 'zod'
import { activeField, requiredNumber, requiredText } from './common'

export const serviceSchema = z.object({
  name: requiredText(100, 'Enter the service name.'),
  standardPrice: requiredNumber('Enter the price.'),
  active: activeField,
})
