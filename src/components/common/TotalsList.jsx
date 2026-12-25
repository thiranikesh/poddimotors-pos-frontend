import { cn } from '@/lib/utils'

/** Rows are [label, value, isMain]. */
export function TotalsList({ title, rows, className }) {
  return (
    <div className={cn('w-72 text-sm', className)}>
      {title && <p className="mb-1 text-xs text-muted-foreground">{title}</p>}
      <dl className="grid gap-1">
        {rows.map(([label, value, isMain]) => (
          <div key={label} className={cn('flex items-baseline justify-between gap-4', isMain && 'my-1 border-y py-1.5')}>
            <dt className={cn(isMain ? 'text-base font-medium' : 'text-muted-foreground')}>{label}</dt>
            <dd className={cn(isMain && 'font-heading text-2xl font-bold')}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
