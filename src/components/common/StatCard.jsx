import { cn } from '@/lib/utils'

export function StatCard({ label, value, note, dark = false }) {
  return (
    <div className={cn('rounded-lg border bg-card px-4 py-3', dark && 'border-ink bg-ink text-white')}>
      <p className={cn('text-sm', dark ? 'text-zinc-300' : 'text-muted-foreground')}>{label}</p>
      <p className={cn('font-heading text-3xl leading-tight font-bold', dark && 'text-brand')}>{value}</p>
      {note && <p className={cn('text-xs', dark ? 'text-zinc-300' : 'text-muted-foreground')}>{note}</p>}
    </div>
  )
}
