import { useController } from 'react-hook-form'
import { cn } from '@/lib/utils'
import { LineInput } from './LineInput'

const TYPES = { AMOUNT: 'Rs.', PERCENT: '%' }

/** A discount in rupees or percent. `name` is the path of the line, or empty for a dialog. */
export function DiscountInput({ form, name = '', label }) {
  const path = (field) => (name ? `${name}.${field}` : field)
  const { field } = useController({ control: form.control, name: path('discountType') })
  return (
    <div className="flex items-start gap-1.5">
      <div role="group" aria-label={`${label} type`} className="flex h-9 shrink-0 rounded-lg border border-input p-0.5">
        {Object.entries(TYPES).map(([type, text]) => (
          <button
            key={type}
            type="button"
            aria-pressed={field.value === type}
            className={cn(
              'min-w-8 rounded-md px-1.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              field.value === type ? 'bg-ink font-medium text-white' : 'text-muted-foreground hover:bg-muted',
            )}
            onClick={() => {
              field.onChange(type)
              if (form.formState.isSubmitted) form.trigger(path('discountValue'))
            }}
          >
            {text}
          </button>
        ))}
      </div>
      <LineInput form={form} name={path('discountValue')} label={label} inputMode="decimal" placeholder="0" className="min-w-0 flex-1" />
    </div>
  )
}
