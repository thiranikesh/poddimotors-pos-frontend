import { useAuth } from '@/hooks/useAuth'
import { SelectField } from './fields'

/** Shown to an Admin when editing. Records are never deleted, so old bills stay correct. */
export function ActiveField({ form, record }) {
  const { isAdmin } = useAuth()
  if (!isAdmin || !record) return null
  return <SelectField form={form} name="active" label="Status" options={{ true: 'Active', false: 'Not active' }} hint="Use Not active instead of deleting." required />
}
