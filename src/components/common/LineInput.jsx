import { useId } from 'react'
import { useController } from 'react-hook-form'
import { Input } from '@/components/ui/input'

/** A form input inside a table row, without a visible label. */
export function LineInput({ form, name, label, className, ...props }) {
  const { field, fieldState } = useController({ control: form.control, name })
  const id = useId()
  return (
    <div className={className}>
      <Input {...field} aria-label={label} aria-invalid={Boolean(fieldState.error)} aria-describedby={fieldState.error ? id : undefined} autoComplete="off" className="text-right" {...props} />
      {fieldState.error && (
        <p id={id} className="mt-1 text-xs text-destructive">
          {fieldState.error.message}
        </p>
      )}
    </div>
  )
}
