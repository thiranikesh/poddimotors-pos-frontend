import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toApiError } from '@/api/client'

/**
 * A form checked by a Zod schema. Backend field errors appear beside their fields, and other
 * errors at the top through `formError`.
 */
export function useSaveForm({ schema, values, onSave }) {
  const form = useForm({ resolver: zodResolver(schema), defaultValues: values })
  const submit = form.handleSubmit(async (data) => {
    try {
      await onSave(data)
    } catch (cause) {
      const error = toApiError(cause)
      const known = error.fieldErrors.filter(({ field }) => field in values)
      known.forEach(({ field, message }) => form.setError(field, { message }))
      if (known.length === 0) {
        const details = [...new Set(error.fieldErrors.map(({ message }) => message))].join(' ')
        form.setError('root', { message: details || error.message })
      }
    }
  })
  return { form, submit, saving: form.formState.isSubmitting, formError: form.formState.errors.root?.message }
}
