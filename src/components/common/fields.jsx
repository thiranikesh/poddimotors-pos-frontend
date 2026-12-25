import { useId } from 'react'
import { useController } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

/** Label, control, hint and error. `children` receives the accessibility props. */
export function Field({ label, required, hint, error, className, children }) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error ?? hint
  return (
    <div className={cn('grid content-start gap-1.5', className)}>
      <Label htmlFor={id}>
        {label}
        {!required && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': message ? messageId : undefined })}
      {message && (
        <p id={messageId} className={cn('text-xs', error ? 'text-destructive' : 'text-muted-foreground')}>
          {message}
        </p>
      )}
    </div>
  )
}

export function TextField({ form, name, label, required, hint, className, prefix, ...props }) {
  const { field, fieldState } = useController({ control: form.control, name })
  return (
    <Field label={label} required={required} hint={hint} error={fieldState.error?.message} className={className}>
      {(aria) =>
        prefix ? (
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-sm text-muted-foreground">{prefix}</span>
            <Input {...field} {...aria} {...props} className="pl-9" />
          </div>
        ) : (
          <Input {...field} {...aria} {...props} />
        )
      }
    </Field>
  )
}

/** Amounts use a text box, so the mouse wheel cannot change them by accident. */
export const MoneyField = (props) => <TextField prefix="Rs." inputMode="decimal" autoComplete="off" {...props} />

export function TextAreaField({ form, name, label, required, hint, className, ...props }) {
  const { field, fieldState } = useController({ control: form.control, name })
  return (
    <Field label={label} required={required} hint={hint} error={fieldState.error?.message} className={className}>
      {(aria) => <Textarea {...field} {...aria} {...props} />}
    </Field>
  )
}

/** Options are { value: label }. */
export function SelectField({ form, name, label, required, hint, className, options, placeholder = 'Choose' }) {
  const { field, fieldState } = useController({ control: form.control, name })
  return (
    <Field label={label} required={required} hint={hint} error={fieldState.error?.message} className={className}>
      {(aria) => (
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger ref={field.ref} onBlur={field.onBlur} className="w-full" {...aria}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(options).map(([value, text]) => (
              <SelectItem key={value} value={value}>
                {text}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}
