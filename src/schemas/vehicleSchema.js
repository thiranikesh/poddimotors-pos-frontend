import { z } from 'zod'
import { activeField, optionalNumber, optionalText } from './common'

export const vehicleSchema = z.object({
  registrationNo: z
    .string()
    .trim()
    .min(1, 'Enter the registration number.')
    .regex(/^[A-Za-z0-9 -]{2,20}$/, 'Use letters, numbers, spaces and hyphens only.'),
  make: optionalText(50),
  model: optionalText(50),
  year: optionalNumber({ decimals: 0, above: 1949, max: 2100, maxMessage: 'Enter a valid year.' }),
  colour: optionalText(30),
  engineNo: optionalText(50),
  chassisNo: optionalText(50),
  active: activeField,
})
