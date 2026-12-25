import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Enter the username.'),
  password: z.string().min(1, 'Enter the password.'),
})

export const newPassword = z.string().min(8, 'Use at least 8 characters.').max(64, 'Use up to 64 characters.')

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter the current password.'),
    newPassword,
    repeatPassword: z.string(),
  })
  .refine((v) => v.newPassword === v.repeatPassword, { path: ['repeatPassword'], message: 'The two new passwords are different.' })
