import { z } from 'zod'
import { newPassword } from './authSchema'
import { requiredText } from './common'

const details = {
  fullName: requiredText(100, 'Enter the full name.'),
  role: z.enum(['ADMIN', 'CASHIER'], 'Choose a role.'),
}

export const userCreateSchema = z.object({
  ...details,
  username: z.string().trim().regex(/^[A-Za-z0-9._-]{3,50}$/, 'Use 3 to 50 letters, numbers, dots, hyphens or underscores.'),
  password: newPassword,
})

export const userUpdateSchema = z.object({ ...details, active: z.enum(['true', 'false']).transform((v) => v === 'true') })

export const resetPasswordSchema = z.object({ newPassword })
