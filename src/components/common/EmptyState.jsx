import { Wrench } from 'lucide-react'

export function EmptyState({ icon: Icon = Wrench, title, children }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-2 p-6 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-ink text-brand">
        <Icon className="size-6" aria-hidden />
      </span>
      <p className="font-medium">{title}</p>
      {children && <div className="max-w-md text-sm text-muted-foreground">{children}</div>}
    </div>
  )
}
