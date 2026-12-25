import { z } from 'zod'
import { activeField, optionalText, requiredText } from './common'

export const supplierSchema = z.object({
  name: requiredText(100, 'Enter the supplier name.'),
  phone: optionalText(30),
  address: optionalText(255),
  notes: optionalText(500),
  active: activeField,
})
