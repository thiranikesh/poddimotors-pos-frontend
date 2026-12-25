import { toField } from '@/schemas/common'

/** Fills form fields from a saved record, or with the defaults for a new one. */
export const toValues = (defaults, record) =>
  Object.fromEntries(Object.keys(defaults).map((key) => [key, record ? toField(record[key]) : defaults[key]]))
