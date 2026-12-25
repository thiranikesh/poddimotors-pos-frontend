import { z } from 'zod'
import { activeField, optionalText, requiredText } from './common'

export const customerSchema = z.object({
  name: requiredText(100, 'Enter the name.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Enter the phone number.')
    .regex(/^(\+94|0)([\s()-]*\d){9}$/, 'Enter a valid number, such as 077 123 4567.'),
  address: optionalText(255),
  notes: optionalText(500),
  active: activeField,
})
