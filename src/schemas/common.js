import { z } from 'zod'

/** Form fields hold text. These rules check the text and return clean values. */
export const text = (max) => z.string().trim().max(max, `Use up to ${max} characters.`)

export const requiredText = (max, message) => z.string().trim().min(1, message).max(max, `Use up to ${max} characters.`)

export const optionalText = (max) => text(max).transform((value) => value || null)

const NUMBER = /^\d+(\.\d+)?$/

function numberRule(schema, { max = 9_999_999_999.99, decimals = 2, above, maxMessage }) {
  return schema
    .refine((v) => v === '' || NUMBER.test(v), 'Enter a number.')
    .refine((v) => v === '' || (v.split('.')[1] ?? '').length <= decimals, decimals ? `Use up to ${decimals} decimals.` : 'Use a whole number.')
    .refine((v) => v === '' || Number(v) <= max, maxMessage ?? 'This number is too large.')
    .refine((v) => v === '' || above === undefined || Number(v) > above, `Enter a number above ${above}.`)
}

/** Pieces and sets are counted in whole numbers. */
export const isWhole = (unit) => unit === 'PIECE' || unit === 'SET'

const clean = (value) => (typeof value === 'string' ? value.replaceAll(',', '').trim() : value)

export const requiredNumber = (message, options = {}) =>
  z.preprocess(clean, numberRule(z.string().min(1, message), options)).transform(Number)

export const optionalNumber = (options = {}) =>
  z.preprocess(clean, numberRule(z.string(), options)).transform((v) => (v === '' ? null : Number(v)))

export const reasonSchema = z.object({ reason: requiredText(255, 'Enter the reason.') })

/** Shows a saved value in a form field. */
export const toField = (value) => (value === null || value === undefined ? '' : String(value))

/** The Active or Not active choice, which only an Admin sees. */
export const activeField = z.enum(['true', 'false']).transform((value) => value === 'true')
