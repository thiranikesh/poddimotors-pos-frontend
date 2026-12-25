import { cn } from '@/lib/utils'

/** White box for a table or a group of details. */
export function Panel({ title, actions, children, className, padded = false }) {
  return (
    <section className={cn('overflow-hidden rounded-lg border bg-card', className)}>
      {(title || actions) && (
        <div className="flex min-h-13 flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
          <h2 className="font-heading text-xl font-semibold">{title}</h2>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={cn(padded && 'p-4')}>{children}</div>
    </section>
  )
}
